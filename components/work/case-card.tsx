import { ArrowUpRight } from "lucide-react";
import { CountUpText } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/utils";
import { CaseLink } from "./case-link";

/**
 * Portfolio cell. A click opens the case study in the drawer (case-drawer.tsx); the href is the full
 * /portfolio/[slug]/ page.
 * Each card spans five rows of a subgrid, so labels, titles, summaries and stacks line up across a row
 * even when one card's copy wraps further than its neighbours'.
 */
export function CaseCard({ study, index, className }: { study: CaseStudy; index: number; className?: string }) {
  const lead = study.results[0];
  return (
    <Reveal
      as="article"
      spotlight
      delay={(index % 3) * 0.09}
      className={cn("group relative row-span-5 grid grid-rows-subgrid gap-y-0 p-6 md:p-8", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-label text-fg-subtle">
          <span className="text-brand-hi">{`CS-${String(index + 1).padStart(2, "0")}`}</span>{" // "}{study.category}
        </p>
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.5}
          className="size-5 shrink-0 text-fg-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-hi"
        />
      </div>
      <div className="pt-10">
        <p className="text-metric text-fg">
          <CountUpText value={lead.value} delay={(index % 3) * 90} />
        </p>
        <p className="mt-2 text-body-sm text-fg-muted">{lead.label}</p>
      </div>
      <h3 className="pt-10 text-h3">
        <CaseLink
          slug={study.slug}
          className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:-outline-offset-2 after:focus-visible:outline-brand-hi"
        >
          {study.title}
        </CaseLink>
      </h3>
      <p className="pt-3 text-body-sm text-fg-muted">{study.summary}</p>
      <ul className="flex flex-wrap content-start gap-1.5 pt-6" aria-label="Technologies">
        {study.stack.map((t) => (
          <li key={t.name} className="text-meta rounded-md border border-line px-2 py-0.5 text-fg-subtle">
            {t.name}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
