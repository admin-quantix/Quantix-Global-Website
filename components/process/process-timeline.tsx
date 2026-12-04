"use client";

import { AnimatePresence, LayoutGroup, m, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { processes, type ProcessKey } from "@/content/processes";
import { cn } from "@/lib/utils";

/**
 * Engineering Process Timeline (DESIGN.md §6.2). Tabs switch between the four published processes.
 * Scrolling the section fills a red track and lights each station in sync with the smoothed beam.
 * Visitors can also hover or click any station to inspect it directly.
 */
export function ProcessTimeline({ initial = "company" }: { initial?: ProcessKey }) {
  const [key, setKey] = useState<ProcessKey>(initial);
  const [lit, setLit] = useState(-1);
  const [hovered, setHovered] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const process = processes.find((p) => p.key === key) ?? processes[0];
  const count = process.steps.length;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 85%", "end 52%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });

  const stepFor = (v: number, total: number) => (v <= 0.02 ? -1 : Math.min(total - 1, Math.floor(v * total + 0.12)));

  // Drive station lighting from the spring-smoothed beam so nodes illuminate exactly as the line arrives.
  useMotionValueEvent(progress, "change", (v) => {
    const next = stepFor(v, count);
    if (next !== lit) setLit(next);
  });

  // Re-sync lit stations immediately when switching between 3-step and 4-step tabs.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setLit(stepFor(progress.get(), count));
      setHovered(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [count, key, progress]);

  const tabs = processes;
  const onKeyDown = (event: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.key === key);
    let next = -1;
    if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    setKey(tabs[next].key);
    document.getElementById(`${baseId}-tab-${tabs[next].key}`)?.focus();
  };

  return (
    <div>
      <LayoutGroup id={baseId}>
        <div
          role="tablist"
          aria-label="Delivery process"
          onKeyDown={onKeyDown}
          className="-mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 [scrollbar-width:none] md:mx-0 md:px-0"
        >
          {tabs.map((t) => {
            const selected = t.key === key;
            return (
              <button
                key={t.key}
                id={`${baseId}-tab-${t.key}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setKey(t.key)}
                className={cn(
                  "relative shrink-0 px-3 pt-2 pb-3.5 text-sm whitespace-nowrap transition-colors focus-visible:-outline-offset-2",
                  selected ? "text-fg" : "text-fg-muted hover:text-fg"
                )}
              >
                {t.label}
                {selected && (
                  <m.span
                    layoutId={`${baseId}-tab-bar`}
                    aria-hidden
                    className="absolute inset-x-3 -bottom-px h-px bg-brand-hi"
                  />
                )}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${key}`}
        ref={trackRef}
        className="relative mt-12 md:mt-16"
      >
        {/* Track: horizontal at md+, vertical below */}
        <div aria-hidden className="absolute top-[15px] right-0 left-0 hidden h-px bg-line-strong md:block">
          <m.div className="h-full origin-left bg-brand-hi" style={{ scaleX: progress }} />
        </div>
        <div aria-hidden className="absolute top-0 bottom-0 left-[15px] w-px bg-line-strong md:hidden">
          <m.div className="h-full w-full origin-top bg-brand-hi" style={{ scaleY: progress }} />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.ol
            key={key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: easeQuint }}
            className={cn("relative grid gap-10 md:gap-6", count === 3 ? "md:grid-cols-3" : "md:grid-cols-4")}
          >
            {process.steps.map((step, i) => {
              const on = i <= lit || (hovered !== null && i <= hovered);
              const active = hovered === i;
              return (
                <m.li
                  key={step.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: i * 0.04, ease: easeQuint }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setHovered((prev) => (prev === i ? null : i))}
                  className="group relative grid cursor-default grid-cols-[32px_1fr] gap-x-5 md:grid-cols-1 md:gap-y-6"
                >
                  <m.span
                    aria-hidden
                    animate={on ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={{ duration: 0.32, ease: easeQuint }}
                    className={cn(
                      "text-meta relative z-10 flex size-8 items-center justify-center rounded-full border bg-bg transition-[border-color,color,background-color] duration-300",
                      on
                        ? active
                          ? "border-brand-hi bg-brand/15 text-brand-hi"
                          : "border-brand-hi text-brand-hi"
                        : "border-line-input text-fg-subtle"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </m.span>
                  <div className="md:pr-6">
                    <h3 className={cn("text-h4 transition-colors duration-300", on ? "text-fg" : "text-fg-muted")}>
                      {step.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-body-sm transition-colors duration-300",
                        active ? "text-fg" : "text-fg-muted"
                      )}
                    >
                      {step.body}
                    </p>
                  </div>
                </m.li>
              );
            })}
          </m.ol>
        </AnimatePresence>
      </div>
    </div>
  );
}
