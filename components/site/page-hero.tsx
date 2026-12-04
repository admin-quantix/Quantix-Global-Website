import Link from "next/link";
import { BlueprintGround } from "@/components/blueprint/blueprint-ground";
import { cn } from "@/lib/utils";
import { EngineeredTitle } from "./engineered-title";

type Crumb = { href?: string; label: string };

function Breadcrumb({ index, crumbs }: { index: string; crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="text-label flex flex-wrap items-center gap-x-2 gap-y-1">
        <li className="text-brand-hi">{index}</li>
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2 text-fg-subtle">
            <span aria-hidden>{"//"}</span>
            {c.href && i < crumbs.length - 1 ? (
              <Link href={c.href} className="hover:text-fg">
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Inner-page hero: blueprint ground, mono index / breadcrumb, H1, lead, actions, optional drawing. */
export function PageHero({
  index,
  crumbs,
  title,
  titleLightFrom,
  lead,
  actions,
  aside,
  className,
}: {
  index: string;
  crumbs: Crumb[];
  title: React.ReactNode;
  /** Where the title turns from bold to light, when its comma doesn't say (see EngineeredTitle). */
  titleLightFrom?: string;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <BlueprintGround />
      <div className="shell relative grid gap-12 pt-28 pb-16 md:pt-36 md:pb-24 lg:grid-cols-12 lg:gap-6">
        <div className={cn("min-w-0", aside ? "lg:col-span-6 xl:col-span-6" : "lg:col-span-10 xl:col-span-9")}>
          <Breadcrumb index={index} crumbs={crumbs} />
          <h1 className="headline-engineered text-h1-engineered mt-6">
            <EngineeredTitle lightFrom={titleLightFrom}>{title}</EngineeredTitle>
          </h1>
          {lead && <p className="mt-6 max-w-[60ch] text-body-lg text-fg-muted">{lead}</p>}
          {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="min-w-0 lg:col-span-6 lg:self-end">{aside}</div>}
      </div>
    </section>
  );
}

/**
 * The hero's footprint without its copy: shown for a moment on client navigation into a [slug] page,
 * while the prerendered page streams in. Static bars (no shimmer) keep it quiet.
 */
export function PageHeroFallback({ index, crumbs }: { index: string; crumbs: Crumb[] }) {
  return (
    <section aria-busy="true" className="relative min-h-[80vh] overflow-hidden">
      <BlueprintGround />
      <div className="shell relative pt-28 pb-16 md:pt-36 md:pb-24">
        <Breadcrumb index={index} crumbs={crumbs} />
        <div aria-hidden className="mt-6 grid max-w-3xl gap-3">
          <div className="h-11 w-4/5 rounded-md bg-surface-2 md:h-16" />
          <div className="h-11 w-3/5 rounded-md bg-surface-2 md:h-16" />
          <div className="mt-6 h-5 w-full max-w-xl rounded bg-surface-1" />
          <div className="h-5 w-2/3 max-w-md rounded bg-surface-1" />
        </div>
        <p className="sr-only">Loading</p>
      </div>
    </section>
  );
}
