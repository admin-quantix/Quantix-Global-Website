import { ArrowRight } from "lucide-react";
import { HandshakeIcon, LightbulbIcon, TargetIcon, TrophyIcon } from "@/components/site/business-icons";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { StatsStrip } from "@/components/site/stats-strip";
import { about, company } from "@/content/company";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

/** Bolds the company motto (company.tagline) wherever it appears in a sentence. */
function withMotto(text: string) {
  const parts = text.split(company.tagline);
  return parts.flatMap((part, i) =>
    i === 0 ? [part] : [<strong key={i} className="font-semibold">{company.tagline}</strong>, part]
  );
}

export const metadata = pageMetadata({
  title: "About",
  description: `${about.eyebrow}. ${about.headline} ${about.mission}`,
  path: "/about",
});

const valueIcons = [LightbulbIcon, HandshakeIcon, TrophyIcon, TargetIcon];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="A"
        crumbs={[{ label: "About" }, { label: about.eyebrow }]}
        title={about.headline}
        lead={about.lead}
        actions={
          <>
            <PrimaryCta href="/contact">Start a project</PrimaryCta>
            <SecondaryCta href="/services">View services</SecondaryCta>
          </>
        }
      />

      <Section id="purpose" index="01" label="Vision & mission">
        <div className="cells overflow-hidden rounded-xl md:grid-cols-2">
          {[
            { label: "Our vision", body: about.vision },
            { label: "Our mission", body: about.mission },
          ].map((block, i) => (
            <div key={block.label} data-spotlight className="flex">
              <Reveal className="w-full p-6 md:p-10" delay={i * 0.09}>
                <h2 className="text-label text-brand-hi">{block.label}</h2>
                <p className="mt-6 text-h3 font-normal text-fg">{withMotto(block.body)}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      <Section id="numbers" index="02" label="By the numbers" surface>
        <StatsStrip className="rounded-xl" />
      </Section>

      <Section id="process" index="03" label="Process" title="A systematic approach." lead="Discovery, development and delivery, then ongoing support.">
        <ProcessTimeline initial="company" />
      </Section>

      <Section id="values" index="04" label="Core values" title="What we hold to." surface>
        <FeatureGrid
          columns={4}
          items={about.values.map((v, i) => ({ ...v, icon: valueIcons[i] }))}
        />
      </Section>

      <Section id="capabilities" index="05" label="What we do" title="Our services.">
        <ul className="cells overflow-hidden rounded-xl">
          {services.map((s, i) => (
            <li key={s.slug} data-spotlight>
              <Reveal delay={i * 0.075}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid gap-2 px-6 py-6 transition-colors hover:bg-surface-1 md:grid-cols-12 md:items-center md:gap-6 md:px-8"
                >
                  <span className="text-label text-brand-hi md:col-span-1">{s.index}</span>
                  <span className="text-h3 md:col-span-4">{s.title}</span>
                  <span className="text-body-sm text-fg-muted md:col-span-6">{s.summary}</span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="hidden size-5 justify-self-end text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand-hi md:col-span-1 md:block"
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand index="06" title="Ready to start your journey?" body={about.closing} />
    </>
  );
}
