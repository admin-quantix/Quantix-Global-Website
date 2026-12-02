"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/** Shared spring from DESIGN.md §6. `reducedMotion="user"` honours prefers-reduced-motion everywhere. */
export const spring = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;
export const easeQuint = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
