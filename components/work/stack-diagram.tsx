import { layerLabels, type CaseStudy, type Layer } from "@/content/case-studies";

const order: Layer[] = ["client", "service", "data", "infrastructure"];

/**
 * "Stack used" drawing for a case study (DESIGN.md D8): the listed technologies arranged by
 * conventional layer. HTML rather than SVG so it reflows cleanly at every width.
 */
export function StackDiagram({ study }: { study: CaseStudy }) {
  const rows = order
    .map((layer) => ({ layer, items: study.stack.filter((t) => t.layer === layer) }))
    .filter((r) => r.items.length > 0);

  return (
    <figure>
      <ol className="relative grid gap-5">
        <span aria-hidden className="absolute top-4 bottom-4 left-[7px] w-px bg-line-strong sm:left-[143px]" />
        {rows.map((row) => (
          <li key={row.layer} className="relative grid gap-3 pl-7 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-6 sm:pl-0">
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
          </li>
        ))}
      </ol>
      <figcaption className="text-meta mt-6 text-fg-subtle">
        Technologies used on the project, grouped by layer.
      </figcaption>
    </figure>
  );
}
