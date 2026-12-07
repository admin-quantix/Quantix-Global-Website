import { CountUp } from "@/components/motion/count-up";
import { stats } from "@/content/company";
import { cn } from "@/lib/utils";

/** Headline proof points (DESIGN.md D3: one set, everywhere). */
export function StatsStrip({ className }: { className?: string }) {
  return (
    <dl className={cn("cells grid-cols-2 md:grid-cols-4", className)}>
      {stats.map((s) => (
        // Reversed column (label first in the DOM, number shown first): justify-end pins the number to
        // the top, so a label that wraps to two lines doesn't push its row neighbour's number down.
        <div key={s.label} className="flex flex-col-reverse justify-end gap-3 px-5 py-6 md:px-8 md:py-8">
          <dt className="text-body-sm text-fg-muted">{s.label}</dt>
          <dd className="text-metric text-fg">
            {"display" in s ? s.display : <CountUp value={s.value} suffix={s.suffix} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
