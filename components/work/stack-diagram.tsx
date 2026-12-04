"use client";

import { m } from "motion/react";
import { easeQuint } from "@/components/motion/motion-provider";
import { layerLabels, type CaseStudy, type Layer } from "@/content/case-studies";

const order: Layer[] = ["client", "service", "data", "infrastructure"];

/**
 * "Stack used" drawing for a case study (DESIGN.md D8): the listed technologies arranged by
 * conventional layer. Plots its vertical rail and staggers rows in on reveal.
 */
export function StackDiagram({ study }: { study: CaseStudy }) {
  const rows = order
    .map((layer) => ({ layer, items: study.stack.filter((t) => t.layer === layer) }))
    .filter((r) => r.items.length > 0);

  return (
    <figure>
      <ol className="relative grid gap-5">
        <m.span
          aria-hidden
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: easeQuint }}
          className="absolute top-4 bottom-4 left-[7px] w-px origin-top bg-line-strong sm:left-[143px]"
        />
        {rows.map((row, rowIdx) => (
          <m.li
            key={row.layer}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.06 + rowIdx * 0.055, ease: easeQuint }}
            className="relative grid gap-3 pl-7 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-6 sm:pl-0"
          >
            <span aria-hidden className="absolute top-1.5 left-[3px] size-[9px] rounded-full border border-blueprint bg-bg sm:top-1/2 sm:left-[139px] sm:-translate-y-1/2" />
            <span className="text-label text-fg-subtle">{layerLabels[row.layer]}</span>
            <ul className="flex flex-wrap gap-2 sm:pl-6">
              {row.items.map((t) => (
                <li
                  key={t.name}
                  className="text-meta rounded-[3px] border border-blueprint/60 bg-surface-1 px-3 py-2 text-fg"
                >
                  {t.name}
                </li>
              ))}
            </ul>
          </m.li>
        ))}
      </ol>
      <figcaption className="text-meta mt-6 text-fg-subtle">
        Technologies used on the project, grouped by layer.
      </figcaption>
    </figure>
  );
}
