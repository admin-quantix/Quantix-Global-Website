import { FlaskConicalIcon } from "@/components/site/innovation-icons";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { innovationFocus, innovationProjects } from "@/content/innovation";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const description =
  "Our research and prototype projects. Partner with us to explore emerging technologies and turn ideas into working systems.";

export const metadata = pageMetadata({ title: "Innovation Lab", description, path: "/innovation" });

export default function InnovationPage() {
  return (
    <>
      <PageHero
        index="L"
        crumbs={[{ label: "Innovation Lab" }]}
        title="Innovation Lab."
        lead={description}
        actions={
          <>
            <PrimaryCta href="/contact">Research partnership</PrimaryCta>
            <SecondaryCta href="/contact">Innovation consulting</SecondaryCta>
          </>
        }
      />

      <Section
        id="projects"
        index="01"
        label="Current projects"
        title="Current innovation projects."
        lead="Where each project stands today."
      >
        <ul className="cells overflow-hidden rounded-xl lg:grid-cols-3">
          {innovationProjects.map((p, i) => (
            <li key={p.code} data-spotlight className="flex">
              <Reveal className="flex w-full flex-col p-6 md:p-8" delay={i * 0.09}>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-label text-fg-subtle">{p.code}</span>
                  <span className="text-label inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-fg-muted">
                    {/* Green for projects in production, red while still in development or testing. */}
                    <span
                      aria-hidden
                      className={cn(
                        "bp-pulse size-1.5 rounded-full",
                        p.status === "Production" ? "bg-emerald-400" : "bg-brand-hi",
                      )}
                    />
                    {p.status}
                  </span>
                </div>
                <FlaskConicalIcon aria-hidden strokeWidth={1.5} className="mt-10 size-7 text-fg-muted" />
                <h3 className="mt-6 text-h3">{p.title}</h3>
                <p className="mt-3 max-w-[48ch] flex-1 text-body text-fg-muted">{p.body}</p>
                <dl className="mt-10 border-t border-line pt-6">
                  <dt className="text-label text-fg-subtle">{p.impactLabel}</dt>
                  <dd className="mt-2 text-h4 text-fg">{p.impact}</dd>
                </dl>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="trends"
        index="02"
        label="Emerging technology"
        title="The trends we track."
        surface
      >
        <FeatureGrid items={[...innovationFocus]} />
      </Section>

      <CtaBand
        index="03"
        title="Join our innovation journey."
        body="Partner with us to explore emerging technologies and turn new ideas into working systems."
        label="Request research papers"
      />
    </>
  );
}
