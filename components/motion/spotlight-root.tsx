"use client";

import { useEffect } from "react";

/**
 * One delegated pointer listener drives the cursor spotlight on every `[data-spotlight]` element by
 * writing --mx / --my. Inside a `.cells` hairline grid, coordinates are updated on all sibling
 * spotlight cells so the 1px border illumination glides continuously across shared intersections.
 */
export function SpotlightRoot() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last || reduced.matches) return;
      const origin = last.target as Element | null;
      const grid = origin?.closest<HTMLElement>(".cells");
      if (grid) {
        const cells = grid.querySelectorAll<HTMLElement>(":scope > [data-spotlight]");
        if (cells.length) {
          for (const cell of cells) {
            const rect = cell.getBoundingClientRect();
            cell.style.setProperty("--mx", `${last.clientX - rect.left}px`);
            cell.style.setProperty("--my", `${last.clientY - rect.top}px`);
          }
          return;
        }
      }
      const target = origin?.closest<HTMLElement>("[data-spotlight]");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      target.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
