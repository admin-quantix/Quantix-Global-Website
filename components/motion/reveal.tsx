"use client";

import { m } from "motion/react";
import { easeQuint } from "./motion-provider";

const tags = {
  div: m.div,
  li: m.li,
  header: m.header,
  article: m.article,
} as const;

/**
 * Fade + 24px rise + subtle scale settle, once, when scrolled inside the viewport.
 * Uses a -64px bottom margin so cards reveal where the visitor is actually looking rather than
 * finishing off at the bottom edge of the screen.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  spotlight = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof tags;
  spotlight?: boolean;
}) {
  const Comp = tags[as];
  return (
    <Comp
      data-spotlight={spotlight ? "" : undefined}
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -64px 0px" }}
      transition={{ duration: 0.65, ease: easeQuint, delay: Math.min(delay, 0.36) }}
    >
      {children}
    </Comp>
  );
}
