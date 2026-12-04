"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (correct for SEO and no-JS). On the client it counts up
 * smoothly from 0 with a soft focus-in motion blur that sharpens as the counter settles: after a
 * brief 180ms beat when already visible at load (e.g. Home hero stats), or once scrolled into view
 * when below the fold.
 *
 * Visibility comes from an IntersectionObserver rather than getBoundingClientRect so hydration never
 * forces a synchronous reflow.
 */
export function CountUp({
  value,
  suffix = "",
  decimals,
  delay = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  /** Extra stagger delay in ms before the count-up starts. */
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const precision = decimals ?? (String(value).split(".")[1]?.length ?? 0);
  const format = (n: number) => (precision > 0 ? n.toFixed(precision) : String(Math.round(n)));

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let first = true;
    let stopCount: (() => void) | undefined;
    let stopBlur: (() => void) | undefined;
    let timer: number | undefined;

    const arm = () => {
      el.textContent = `${format(0)}${suffix}`;
      el.style.filter = "blur(6.5px)";
      el.style.opacity = "0.55";
    };

    const clearStyles = () => {
      el.style.filter = "";
      el.style.opacity = "";
    };

    const run = (delayMs: number) => {
      arm();
      timer = window.setTimeout(() => {
        stopCount = animate(0, value, {
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (latest) => {
            el.textContent = `${format(latest)}${suffix}`;
          },
        }).stop;
        stopBlur = animate(1, 0, {
          duration: 1.15,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (k) => {
            el.style.filter = k > 0.01 ? `blur(${(k * 6.5).toFixed(2)}px)` : "";
            el.style.opacity = String(1 - k * 0.45);
          },
          onComplete: clearStyles,
        }).stop;
      }, delayMs + delay);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.isIntersecting) {
            observer.disconnect();
            run(180);
            return;
          }
          arm(); // off screen: arm it
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run(60);
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      stopCount?.();
      stopBlur?.();
      clearStyles();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format depends only on precision
  }, [reduce, value, suffix, precision, delay]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {format(value)}
      {suffix}
    </span>
  );
}

const NUMERIC_METRIC = /^(\d+(?:\.\d+)?)(.*)$/;

/** Parses strings like "300%", "99.9%", or "3x" into a blurred CountUp; leaves non-numeric labels as-is. */
export function CountUpText({ value, delay = 0 }: { value: string; delay?: number }) {
  const match = NUMERIC_METRIC.exec(value.trim());
  if (!match) return <>{value}</>;
  const [, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return <CountUp value={Number(digits)} suffix={suffix} decimals={decimals} delay={delay} />;
}
