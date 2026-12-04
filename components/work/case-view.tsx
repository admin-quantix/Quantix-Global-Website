import { CountUpText } from "@/components/motion/count-up";
import { SectionIndex } from "@/components/site/section";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/utils";
import { StackDiagram } from "./stack-diagram";

/** Challenge → Stack used → Outcome (DESIGN.md §6.3, D8). Shared by the drawer and the full page. */
export function CaseView({ study, compact = false }: { study: CaseStudy; compact?: boolean }) {
  return (
    <div className={cn("grid", compact ? "gap-12" : "gap-16 md:gap-24")}>
      <section aria-labelledby={`${study.slug}-challenge`}>
        <SectionIndex index="01" label="Challenge" />
        <h2 id={`${study.slug}-challenge`} className="sr-only">
          Challenge
        </h2>
        <p className={cn("mt-5 max-w-[60ch] text-fg", compact ? "text-body-lg" : "text-h3 font-normal")}>
          {study.summary}
        </p>
      </section>

      <section aria-labelledby={`${study.slug}-stack`}>
        <SectionIndex index="02" label="Stack used" />
        <h2 id={`${study.slug}-stack`} className="sr-only">
          Stack used
        </h2>
        <div className="mt-6">
          <StackDiagram study={study} />
        </div>
      </section>

      <section aria-labelledby={`${study.slug}-outcome`}>
        <SectionIndex index="03" label="Outcome" />
        <h2 id={`${study.slug}-outcome`} className="sr-only">
          Outcome
        </h2>
        {/* One column per result (up to three), so a single result spans the full width. */}
        <dl
          className={cn(
            "cells mt-6 overflow-hidden rounded-xl",
            study.results.length === 2 && (compact ? "sm:grid-cols-2" : "md:grid-cols-2"),
            study.results.length >= 3 && (compact ? "sm:grid-cols-3" : "md:grid-cols-3"),
          )}
        >
          {study.results.map((r, i) => (
            <div key={r.label} className="flex flex-col-reverse gap-3 p-6">
              <dt className="text-body-sm text-fg-muted">{r.label}</dt>
              <dd className={cn("text-fg", r.value.length > 6 ? "text-h3" : "text-metric")}>
                <CountUpText value={r.value} delay={i * 90} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
