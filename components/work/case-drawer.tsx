"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { usePathname, useSearchParams } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { Sheet, SheetContent, SheetDescription } from "@/components/ui/sheet";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { company } from "@/content/company";
import { CaseView } from "./case-view";
import { EngineeredTitle } from "@/components/site/engineered-title";

/**
 * Case-study drawer (DESIGN.md §6.3). The site is a static export, which can't use an intercepting
 * route, so the drawer lives here on the client and follows a `?case=<slug>` search param instead:
 * a case card click pushes the param (openCase), back/forward and shared links open or close it, and
 * the card's href still points at the full /portfolio/<slug>/ page for new tabs, crawlers and no-JS.
 */

let openedInPlace = false; // true when this tab pushed the ?case= entry, so closing can go back

/** Open a case study in the drawer on top of the current page. */
export function openCase(slug: string) {
  openedInPlace = true;
  window.history.pushState(null, "", `?case=${encodeURIComponent(slug)}`);
}

function closeCase(pathname: string) {
  if (openedInPlace) {
    openedInPlace = false;
    window.history.back();
  } else {
    // Arrived on a ?case= link: drop the param instead of leaving the site.
    window.history.replaceState(null, "", pathname);
  }
}

const caseHref = (slug: string) => `/portfolio/${slug}/`;

/** Mounted once in the root layout, inside Suspense (it reads search params). */
export function CaseDrawerHost() {
  const pathname = usePathname();
  const slug = useSearchParams().get("case");
  const study = slug ? getCaseStudy(slug) : undefined;

  // Tab title follows the open case study, as the full page's would.
  useEffect(() => {
    if (!study) return;
    const previous = document.title;
    document.title = `${study.title} · ${company.name}`;
    return () => {
      document.title = previous;
    };
  }, [study]);

  if (!study) return null;
  const i = caseStudies.indexOf(study);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <CaseDrawer
      study={study}
      index={i}
      total={caseStudies.length}
      prev={prev}
      next={next}
      onClose={() => closeCase(pathname)}
    />
  );
}

function CaseDrawer({
  study,
  index,
  total,
  prev,
  next,
  onClose,
}: {
  study: CaseStudy;
  index: number;
  total: number;
  prev: CaseStudy;
  next: CaseStudy;
  onClose: () => void;
}) {
  const [dir, setDir] = useState<1 | -1>(1);
  const href = caseHref(study.slug);
  /** Prev/next swap the drawer's case in place (replace, so Back still closes the drawer). */
  const swap = (event: React.MouseEvent<HTMLAnchorElement>, slug: string, nextDir: 1 | -1) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setDir(nextDir);
    window.history.replaceState(null, "", `?case=${encodeURIComponent(slug)}`);
    event.currentTarget.closest("[data-slot=sheet-content]")?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.querySelector<HTMLAnchorElement>(`main a[href="${href}"]`)?.focus();
        }}
        className="w-full gap-0 overflow-y-auto border-line bg-surface-1 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl"
      >
        <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center border-b border-line bg-surface-1/90 px-6 backdrop-blur-md md:px-10">
          <p className="text-label text-fg-subtle">
            <span className="text-brand-hi">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}{" // Case study"}
          </p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={study.slug}
            initial={{ opacity: 0, x: dir * 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -12 }}
            transition={{ duration: 0.22, ease: easeQuint }}
            className="px-6 pt-10 pb-12 md:px-10"
          >
            <p className="text-label text-fg-subtle">{study.category}</p>
            <Dialog.Title className="headline-engineered text-h1-engineered mt-3">
              <EngineeredTitle>{study.title}</EngineeredTitle>
            </Dialog.Title>
            <SheetDescription className="sr-only">{study.summary}</SheetDescription>
            <div className="mt-12">
              <CaseView study={study} compact />
            </div>
          </m.div>
        </AnimatePresence>

        <nav aria-label="More case studies" className="mt-auto grid grid-cols-2 border-t border-line">
          <a
            href={caseHref(prev.slug)}
            onClick={(e) => swap(e, prev.slug, -1)}
            data-no-transition
            className="group flex flex-col gap-1 border-r border-line px-6 py-5 transition-colors hover:bg-surface-2 md:px-10"
          >
            <span className="text-label flex items-center gap-1.5 text-fg-subtle">
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="text-body-sm text-fg">{prev.title}</span>
          </a>
          <a
            href={caseHref(next.slug)}
            onClick={(e) => swap(e, next.slug, 1)}
            data-no-transition
            className="group flex flex-col items-end gap-1 px-6 py-5 text-right transition-colors hover:bg-surface-2 md:px-10"
          >
            <span className="text-label flex items-center gap-1.5 text-fg-subtle">
              Next
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-body-sm text-fg">{next.title}</span>
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
