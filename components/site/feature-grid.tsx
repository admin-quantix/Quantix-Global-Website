import type { LucideIcon } from "lucide-react";
import type { BrainCircuitIcon } from "@/components/site/practice-icons";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** A Lucide icon, or one of the animated practice / industry icons (same props, same 24px drawing). */
type Icon = LucideIcon | typeof BrainCircuitIcon;
type Item = { title: string; body: string; icon?: Icon; bullets?: string[]; meta?: string };

/** Hairline-cell grid of features with spotlight hover. Used for offerings, practices, values… */
export function FeatureGrid({
  items,
  columns = 3,
  numbered = false,
  className,
}: {
  items: Item[];
  columns?: 2 | 3 | 4;
  numbered?: boolean;
  className?: string;
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={cn("cells overflow-hidden rounded-xl", cols, className)}>
      {items.map((item, i) => (
        <li key={item.title} data-spotlight className="flex">
          <Reveal className="flex w-full flex-col p-6 md:p-8" delay={(i % columns) * 0.085}>
            <div className="flex items-center justify-between gap-4">
              {item.icon ? (
                <item.icon aria-hidden strokeWidth={1.5} className="size-6 text-fg-muted" />
              ) : (
                <span aria-hidden className="size-1.5 rounded-full bg-brand-hi" />
              )}
              {numbered && <span className="text-label text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>}
              {item.meta && <span className="text-label text-brand-hi">{item.meta}</span>}
            </div>
            <h3 className="mt-8 text-h4">{item.title}</h3>
            <p className="mt-2 flex-1 text-body-sm text-fg-muted">{item.body}</p>
            {item.bullets && (
              <ul className="list-chevron mt-6 grid gap-2 border-t border-line pt-5">
                {item.bullets.map((b) => (
                  <li key={b} className="text-meta text-fg-muted">
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
