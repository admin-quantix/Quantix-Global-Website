"use client";

import { m } from "motion/react";
import { easeQuint } from "./motion-provider";

/** Fade + 8px rise, once, when 30% visible. Use only below the fold (DESIGN.md §6.4). */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? m.li : m.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: easeQuint, delay }}
    >
      {children}
    </Comp>
  );
}
