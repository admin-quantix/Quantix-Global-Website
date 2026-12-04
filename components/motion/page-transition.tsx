"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Smooth blur between pages. The page content (main + footer) blurs and fades out, the route changes
 * behind it, then the new page sharpens and fades in. The look lives in globals.css under
 * `:root[data-page-transition]`; this component only sets that attribute at the right moments.
 *
 * - Internal link clicks are caught in the capture phase and preventDefault'd, which makes Next's
 *   <Link> skip its own navigation (it checks defaultPrevented) while the link's other handlers still
 *   run. Once the page has blurred out we call router.push.
 * - Back/forward can't be delayed, so the page hides at once and sharpens in.
 * - Skipped for: modified clicks, new-tab/download links, other origins, same-page links (hashes,
 *   ?case= drawers), elements marked data-no-transition, and prefers-reduced-motion.
 */

const OUT_MS = 160; // keep in step with globals.css
const IN_MS = 340;
const MAX_WAIT_MS = 5000; // show the page anyway if the route never commits

type Phase = "idle" | "out" | "hidden" | "in";

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const phase = useRef<Phase>("idle");
  const current = useRef(normalize(pathname));
  const timers = useRef<number[]>([]);

  const set = (next: Phase) => {
    phase.current = next;
    const root = document.documentElement;
    if (next === "idle") delete root.dataset.pageTransition;
    else root.dataset.pageTransition = next;
  };
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const fadeIn = () => {
    clearTimers();
    set("in");
    later(() => set("idle"), IN_MS + 40);
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.closest("[data-no-transition]") || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      if (normalize(url.pathname) === current.current) return; // same page: hash, query, drawer
      if (reduced.matches) return;

      event.preventDefault(); // Next's <Link> now skips its own navigation
      if (phase.current === "out" || phase.current === "hidden") return;
      clearTimers();
      set("out");
      later(() => {
        set("hidden");
        router.push(url.pathname + url.search + url.hash);
        later(fadeIn, MAX_WAIT_MS);
      }, OUT_MS);
    };

    const onPopState = () => {
      if (reduced.matches || normalize(location.pathname) === current.current) return;
      clearTimers();
      set("hidden");
      later(fadeIn, MAX_WAIT_MS);
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
      delete document.documentElement.dataset.pageTransition;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handlers read refs; router is stable
  }, [router]);

  // The route committed: sharpen in once the new page has had two frames to paint.
  useEffect(() => {
    current.current = normalize(pathname);
    if (phase.current !== "hidden") return;
    requestAnimationFrame(() => requestAnimationFrame(() => phase.current === "hidden" && fadeIn()));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fadeIn only reads refs
  }, [pathname]);

  return (
    <div
      aria-hidden
      data-page-progress
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-brand-hi opacity-0"
    />
  );
}
