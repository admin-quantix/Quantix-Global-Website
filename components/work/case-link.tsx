"use client";

import { openCase } from "./case-drawer";

/**
 * A case card's link. A plain click opens the case study in the drawer over the current page; a
 * modified click (new tab or window), crawlers and no-JS visitors follow the href to the full page.
 */
export function CaseLink({ slug, className, children }: { slug: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={`/portfolio/${slug}/`}
      data-no-transition // opens the drawer, not a new page
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openCase(slug);
      }}
    >
      {children}
    </a>
  );
}
