"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { Sheet, SheetContent, SheetDescription } from "@/components/ui/sheet";
import type { CaseStudy } from "@/content/case-studies";

/**
 * Drawer shell for the intercepted /portfolio/[slug] route (DESIGN.md §6.3). Radix Dialog gives the
 * focus trap and Esc to close. Open state follows the URL, so back/forward and a stale parallel-route
 * slot can never leave it out of sync; closing goes back in history and returns focus to the card.
 */
export function CaseDrawer({
  study,
  index,
  total,
  prev,
  next,
  children,
}: {
  study: CaseStudy;
  index: number;
  total: number;
  prev: CaseStudy;
  next: CaseStudy;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const href = `/portfolio/${study.slug}`;
  const open = pathname === href;

  return (
    <Sheet open={open} onOpenChange={(next) => !next && router.back()}>
      <SheetContent
        side="right"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.querySelector<HTMLAnchorElement>(`main a[href="${href}"]`)?.focus();
        }}
        className="w-full gap-0 overflow-y-auto border-line bg-surface-1 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl"
      >
        <div className="sticky top-0 z-10 flex h-16 items-center border-b border-line bg-surface-1/90 px-6 backdrop-blur-md md:px-10">
          <p className="text-label text-fg-subtle">
            <span className="text-brand-hi">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}{" // Case study"}
          </p>
        </div>

        <div className="px-6 pt-10 pb-12 md:px-10">
          <p className="text-label text-fg-subtle">{study.category}</p>
          <Dialog.Title className="mt-3 text-h1 text-fg">{study.title}</Dialog.Title>
          <SheetDescription className="sr-only">{study.summary}</SheetDescription>
          <div className="mt-12">{children}</div>
        </div>

        <nav aria-label="More case studies" className="mt-auto grid grid-cols-2 border-t border-line">
          <Link
            href={`/portfolio/${prev.slug}`}
            replace
            scroll={false}
            prefetch
            className="group flex flex-col gap-1 border-r border-line px-6 py-5 transition-colors hover:bg-surface-2 md:px-10"
          >
            <span className="text-label flex items-center gap-1.5 text-fg-subtle">
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="text-body-sm text-fg">{prev.title}</span>
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            replace
            scroll={false}
            prefetch
            className="group flex flex-col items-end gap-1 px-6 py-5 text-right transition-colors hover:bg-surface-2 md:px-10"
          >
            <span className="text-label flex items-center gap-1.5 text-fg-subtle">
              Next
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-body-sm text-fg">{next.title}</span>
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
