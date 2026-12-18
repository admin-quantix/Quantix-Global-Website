import { Reveal } from "@/components/motion/reveal";
import { ScrollHeading } from "@/components/motion/scroll-heading";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { TechLogo } from "@/components/site/tech-logo";
import { alsoUsed, techGroups } from "@/content/tech";
import { pageMetadata } from "@/lib/seo";

const description =
  "Frontend, backend, cloud, DevOps and data: the tools behind our services and case studies.";

export const metadata = pageMetadata({ title: "Tech Stack", description, path: "/tech-stack" });

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="text-meta rounded-md border border-line-strong bg-surface-1 px-3 py-1.5 text-fg-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function TechStackPage() {
  return (
    <>
      <PageHero
        index="T"
        crumbs={[{ label: "Tech Stack" }]}
        title="The stack we build on."
        lead={description}
        actions={
          <>
            <PrimaryCta href="/contact">Start a project</PrimaryCta>
            <SecondaryCta href="/portfolio">View portfolio</SecondaryCta>
          </>
        }
      />

      {techGroups.map((group, gi) => (
        <Section key={group.key} id={group.key} index={String(gi + 1).padStart(2, "0")} label={group.title} surface={gi % 2 === 1}>
          <div className="grid gap-8 lg:grid-cols-10 lg:gap-6">
            <ScrollHeading className="text-h2 lg:col-span-3">{group.title}</ScrollHeading>
            <ul className="cells overflow-hidden rounded-xl sm:grid-cols-2 lg:col-span-7 lg:grid-cols-4">
              {group.items.map((item, i) => (
                <li key={item.name} data-spotlight className="flex">
                  {/* Top-aligned, so names line up across a row even when one role wraps to two lines. */}
                  <Reveal className="flex min-h-40 w-full flex-col gap-6 p-6" delay={(i % 4) * 0.075}>
                    <span className="text-meta flex size-11 items-center justify-center rounded-md border border-line-strong bg-surface-1 font-medium text-fg">
                      <TechLogo name={item.name} className="size-6" />
                    </span>
                    <span>
                      <span className="block text-h4">{item.name}</span>
                      <span className="mt-1 block text-body-sm text-fg-muted">{item.role}</span>
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section id="also" index="05" label="Also in use" title="Across our services and projects.">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-6">
          <div>
            <h3 className="text-label text-fg-subtle">Named in our service offerings</h3>
            <div className="mt-5">
              <Chips items={alsoUsed.services} />
            </div>
          </div>
          <div>
            <h3 className="text-label text-fg-subtle">Used in our case studies</h3>
            <div className="mt-5">
              <Chips items={alsoUsed.caseStudies} />
            </div>
          </div>
        </div>
      </Section>

      <CtaBand index="06" title="Let's put this stack to work." body="Tell us what you're building and we'll recommend the right tools for it." />
    </>
  );
}
