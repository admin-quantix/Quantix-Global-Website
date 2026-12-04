"use client";

import { useEffect, useRef, useState } from "react";

const START_DELAY = 400; // ms after the load event; then wait for an idle period
let initialBootComplete = false;

/**
 * An SVG group for looping CSS animation that stays out of the page's way. Its children are not
 * rendered at all until the page has loaded and gone idle (so they cost nothing in the HTML or in
 * hydration), and they pause while the drawing is off-screen (`data-paused`, which the loop's CSS in
 * blueprint-loop.tsx acts on). Once initial boot is done, interactive remounts (e.g. capability tab
 * switches) arm immediately so the signal loop starts seamlessly after the ~900ms CAD stroke plot.
 */
export function LoopGroup({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<SVGGElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const group = ref.current;
    if (!group) return;

    let timer: number | undefined;
    let idle: number | undefined;
    let frame: number | undefined;
    const begin = () => {
      initialBootComplete = true;
      setRunning(true);
    };
    const afterLoad = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(begin, { timeout: 2000 });
        else begin();
      }, START_DELAY);
    };
    if (initialBootComplete) frame = requestAnimationFrame(begin);
    else if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    const observer =
      typeof IntersectionObserver === "undefined"
        ? undefined
        : new IntersectionObserver(([entry]) => group.toggleAttribute("data-paused", !entry.isIntersecting));
    observer?.observe(group.ownerSVGElement ?? group);

    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return (
    <g ref={ref} className={className} data-run={running ? "" : undefined}>
      {running && children}
    </g>
  );
}
