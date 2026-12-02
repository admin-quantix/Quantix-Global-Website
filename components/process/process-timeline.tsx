"use client";

import { LayoutGroup, m, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useId, useRef, useState } from "react";
import { processes, type ProcessKey } from "@/content/processes";
import { cn } from "@/lib/utils";

/**
 * Engineering Process Timeline (DESIGN.md §6.2). Tabs switch between the four published processes.
 * Scrolling the section fills a red track and lights each station. The content is a plain <ol>, so it
 * reads fully without motion or JavaScript.
 */
export function ProcessTimeline({ initial = "company" }: { initial?: ProcessKey }) {
  const [key, setKey] = useState<ProcessKey>(initial);
  const [lit, setLit] = useState(-1);
  const trackRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const process = processes.find((p) => p.key === key) ?? processes[0];
  const count = process.steps.length;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(count - 1, Math.floor(v * count + 0.15));
    if (next !== lit) setLit(next);
  });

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

        <m.ol
          key={key}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn("relative grid gap-10 md:gap-6", count === 3 ? "md:grid-cols-3" : "md:grid-cols-4")}
        >
          {process.steps.map((step, i) => {
            const on = i <= lit;
            return (
              <li key={step.title} className="relative grid grid-cols-[32px_1fr] gap-x-5 md:grid-cols-1 md:gap-y-6">
                <span
                  aria-hidden
                  className={cn(
                    "text-meta relative z-10 flex size-8 items-center justify-center rounded-full border bg-bg transition-colors duration-300",
                    on ? "border-brand-hi text-brand-hi" : "border-line-input text-fg-subtle"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="md:pr-6">
                  <h3 className={cn("text-h4 transition-colors duration-300", on ? "text-fg" : "text-fg-muted")}>
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-fg-muted">{step.body}</p>
                </div>
              </li>
            );
          })}
        </m.ol>
      </div>
    </div>
  );
}
