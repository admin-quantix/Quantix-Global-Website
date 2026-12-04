"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { PlotTrigger } from "./plot-trigger";
import { ServiceDiagram } from "./service-diagram";

/**
 * Capability Blueprint (DESIGN.md §6.1). WAI-ARIA tabs: arrow keys / Home / End move between
 * services, mouse hover previews after a short intent delay, click or focus selects.
 */
export function CapabilityBlueprint() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const baseId = useId();
  const service = services[active];

  const select = (i: number, focus = false) => {
    const next = (i + services.length) % services.length;
    if (next !== active) {
      setDirection(next > active ? 1 : -1);
      setSwitched(true);
      setActive(next);
    }
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1, true),
      ArrowRight: () => select(active + 1, true),
      ArrowUp: () => select(active - 1, true),
      ArrowLeft: () => select(active - 1, true),
      Home: () => select(0, true),
      End: () => select(services.length - 1, true),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className="cells overflow-hidden rounded-xl lg:grid-cols-12">
      <LayoutGroup id={baseId}>
        <div
          role="tablist"
          aria-label="Services"
          aria-orientation="vertical"
          className="flex flex-col lg:col-span-4"
          onKeyDown={onKeyDown}
        >
          {services.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.slug}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`${baseId}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => select(i), 140);
                }}
                onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                className={cn(
                  "group relative flex flex-col items-start gap-2 border-b border-line px-6 py-6 text-left transition-colors focus-visible:-outline-offset-2 md:px-8 md:py-8",
                  selected ? "bg-surface-1" : "hover:bg-surface-1/60"
                )}
              >
                {selected && (
                  <m.span
                    layoutId={`${baseId}-marker`}
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-0.5 bg-brand"
                  />
                )}
                <span className={cn("text-label", selected ? "text-brand-hi" : "text-fg-subtle")}>
                  {s.index} / {String(services.length).padStart(2, "0")}
                </span>
                <span className={cn("text-h3 transition-colors", selected ? "text-fg" : "text-fg-muted group-hover:text-fg")}>
                  {s.title}
                </span>
                <span className="hidden text-body-sm text-fg-muted lg:block">{s.summary}</span>
              </button>
            );
          })}
          <p aria-hidden className="text-meta mt-auto hidden px-8 py-6 text-fg-subtle lg:block">
            Select a service to explore it.
          </p>
        </div>
      </LayoutGroup>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="min-w-0 focus-visible:-outline-offset-2 lg:col-span-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={service.slug}
            initial={{ opacity: 0, y: direction * 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction * -4 }}
            transition={{ duration: 0.22, ease: easeQuint }}
            className="flex h-full flex-col"
          >
            <div className="border-b border-line bg-bg p-4 md:p-6">
              <PlotTrigger immediate={switched}>
                <ServiceDiagram slug={service.slug} className="h-auto w-full" />
              </PlotTrigger>
            </div>
            <div className="grid flex-1 gap-8 p-6 sm:grid-cols-2 md:p-8">
              <div>
                <h3 className="text-label text-fg-subtle">Deliverables</h3>
                <ul className="mt-4 grid gap-2.5">
                  {service.offerings.map((o, idx) => (
                    <m.li
                      key={o.title}
                      initial={switched ? { opacity: 0, x: -4 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.24, delay: idx * 0.025, ease: easeQuint }}
                      className="flex items-center gap-3 text-body-sm text-fg"
                    >
                      <o.icon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-fg-subtle" />
                      {o.title}
                    </m.li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <h3 className="text-label text-fg-subtle">{service.facet.label}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.facet.items.map((item, idx) => (
                      <m.li
                        key={item}
                        initial={switched ? { opacity: 0, y: 4 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, delay: 0.04 + idx * 0.025, ease: easeQuint }}
                        className="text-meta rounded-md border border-line-strong bg-surface-1 px-2.5 py-1 text-fg-muted"
                      >
                        {item}
                      </m.li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-2 self-start text-sm font-medium text-fg"
                >
                  <span className="link-underline">Explore {service.shortTitle}</span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-brand-hi transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
