"use client";

import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Display <h2> with a subtle white-to-light-grey sheen that sweeps horizontally across the letters
 * in sync with page scrolling. Falls back to solid foreground text under prefers-reduced-motion.
 */
export function ScrollHeading({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 18%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });
  const backgroundPosition = useTransform(smooth, [0, 1], ["100% 0%", "0% 0%"]);

  return (
    <m.h2
      ref={ref}
      id={id}
      style={reduce ? undefined : { backgroundPosition }}
      className={cn(!reduce && "h2-scroll-sheen w-fit max-w-full", className)}
    >
      {children}
    </m.h2>
  );
}
