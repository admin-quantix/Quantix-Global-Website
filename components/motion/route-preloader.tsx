"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * After the first page has fully loaded, quietly prefetch every other page (its RSC payload and
 * JS) so later clicks render from cache. It waits for the load event and then idle time, fetches
 * a couple of pages per idle slot so it never competes with the visitor, and stays off on
 * Save-Data or 2G connections. Mounted once in the root layout, so it runs once per full load.
 */

const PER_IDLE_SLOT = 2;

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

// Safari has no requestIdleCallback: fall back to a short timeout there.
const whenIdle = (fn: () => void) =>
  typeof window.requestIdleCallback === "function"
    ? window.requestIdleCallback(fn, { timeout: 2000 })
    : setTimeout(fn, 200);

export function RoutePreloader({ routes }: { routes: string[] }) {
  const router = useRouter();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;

    let cancelled = false;
    const here = location.pathname.replace(/\/?$/, "/");
    const queue = routes.filter((r) => r !== here);

    const pump = () => {
      if (cancelled) return;
      queue.splice(0, PER_IDLE_SLOT).forEach((href) => router.prefetch(href));
      if (queue.length) whenIdle(pump);
    };
    const start = () => whenIdle(pump);

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
    // Once per full load: routes is static and router is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
