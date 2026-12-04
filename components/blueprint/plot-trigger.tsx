"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Holds pure-CSS blueprint SVG plotting (`data-bp-plot="pending"`) until a below-the-fold diagram
 * enters the viewport, then releases the animation in lockstep. Pass `immediate` when the diagram
 * is already visible (e.g. after an interactive tab switch or above the fold).
 */
export function PlotTrigger({
  children,
  immediate = false,
  className,
}: {
  children: React.ReactNode;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(immediate);

  useEffect(() => {
    if (ready) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setReady(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div ref={ref} data-bp-plot={ready ? "ready" : "pending"} className={className}>
      {children}
    </div>
  );
}
