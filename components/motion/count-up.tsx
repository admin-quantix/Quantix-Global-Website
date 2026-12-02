"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (correct for SEO and no-JS). On the client it counts up
 * once, but only when the number starts off-screen, so nothing visible at load ever flickers.
 */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const armed = useRef<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || armed.current !== null) return;
    const rect = el.getBoundingClientRect();
    const visibleAtMount = rect.top < window.innerHeight && rect.bottom > 0;
    armed.current = !visibleAtMount && !reduce;
    if (armed.current) el.textContent = `0${suffix}`;
  }, [reduce, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || !armed.current) return;
    armed.current = false;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        el.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
