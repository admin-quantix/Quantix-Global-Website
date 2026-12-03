"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (correct for SEO and no-JS). On the client it counts up
 * once, but only when the number starts off-screen, so nothing visible at load ever flickers.
 *
 * "Visible at load?" comes from an IntersectionObserver's first report rather than
 * getBoundingClientRect: reading layout during hydration forces a synchronous reflow (Lighthouse
 * "Forced reflow"), while the observer reports after the browser's own layout.
 */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let first = true;
    let stop: (() => void) | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.isIntersecting) return observer.disconnect(); // on screen at load: leave it be
          el.textContent = `0${suffix}`; // off screen: arm it
          return;
        }
        if (entry.intersectionRatio < 0.25) return;
        observer.disconnect();
        stop = animate(0, value, {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (latest) => {
            el.textContent = `${Math.round(latest)}${suffix}`;
          },
        }).stop;
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, [reduce, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
