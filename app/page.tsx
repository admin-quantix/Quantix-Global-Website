import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BlueprintGround } from "@/components/blueprint/blueprint-ground";
import { CapabilityBlueprint } from "@/components/blueprint/capability-blueprint";
import { HeroDiagram } from "@/components/blueprint/hero-diagram";
import { HeroStage } from "@/components/blueprint/hero-stage";
import { HeroIntroSeen } from "@/components/motion/hero-intro";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { Section } from "@/components/site/section";
import { StatsStrip } from "@/components/site/stats-strip";
import { CaseCard } from "@/components/work/case-card";
import { caseStudies, featuredCaseSlugs } from "@/content/case-studies";
import { company } from "@/content/company";
import { industries, practices } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ description: company.description, path: "/" });

export default function HomePage() {
  const featured = featuredCaseSlugs.map((slug) => caseStudies.findIndex((c) => c.slug === slug));

  return (
    <>
      {/* 00 // Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <BlueprintGround flashes hover />
        <HeroIntroSeen />
        <div className="shell relative grid gap-12 pt-28 pb-12 md:pt-36 lg:grid-cols-12 lg:gap-6 lg:pb-16 xl:pt-40">
          <div className="@container flex flex-col justify-center lg:col-span-6 xl:col-span-6">
            <p className="text-label hero-in [--i:0]">
              <span className="text-brand-hi">00</span>
              <span className="text-fg-subtle">{" // "}{company.name} · {company.tagline}</span>
            </p>
            <h1 id="hero-title" className="headline-engineered hero-headline hero-in mt-6 [--i:1]">
              <span className="block font-bold">Custom software</span>{" "}
              <span className="block font-light">engineered</span>{" "}
              <span className="block font-light">
                end to end<span className="headline-accent">.</span>
              </span>
            </h1>
            <p className="hero-in mt-8 max-w-[52ch] text-body-lg text-fg-muted [--i:2]">
              {company.description.startsWith(company.heroLeadHighlight) ? (
                <>
                  <span className="text-fg">{company.heroLeadHighlight}</span>
                  {company.description.slice(company.heroLeadHighlight.length)}
                </>
              ) : (
                company.description
              )}
            </p>
            <div className="hero-in mt-10 flex flex-wrap gap-3 [--i:4]">
              <PrimaryCta href="/contact">Start a project</PrimaryCta>
              <SecondaryCta href="/portfolio">See selected work</SecondaryCta>
            </div>
            <p className="text-meta hero-in mt-10 text-fg-subtle [--i:5]">
              HQ {company.address.city} · {company.coordinates}
            </p>
          </div>
          <div className="hero-in lg:col-span-6 xl:col-span-6 [--i:3]">
            <HeroStage>
              <HeroDiagram className="h-auto w-full" />
            </HeroStage>
            <p className="text-meta mt-3 text-fg-subtle">Illustrative only</p>
          </div>
        </div>
        <div className="shell relative pb-16 md:pb-24">
          <StatsStrip className="hero-in rounded-xl [--i:6]" />
        </div>
      </section>

      <Section
        id="capabilities"
        index="01"
        label="Capabilities"
        title="Three services, one blueprint."
        lead="Select a service to see how it's structured, what we deliver and the technology behind it."
      >
        <CapabilityBlueprint />
      </Section>

      <Section
        id="practices"
        index="02"
        label="Practices"
        title="Technology excellence."
        lead="The practices behind our solutions: AI and machine learning, cloud architecture and cybersecurity."
        surface
      >
        <FeatureGrid items={practices} />
      </Section>

      <Section
        id="process"
        index="03"
        label="Process"
        title="From discovery to production."
        lead="One company process, and a specific one for each service. Scroll to follow the work through."
      >
        <ProcessTimeline initial="company" />
      </Section>

      <Section
        id="work"
        index="04"
        label="Selected work"
        title="Results we can point to."
        lead="Projects across retail, F&B and enterprise infrastructure. Open one for the stack and outcome."
      >
        <div className="cells overflow-hidden rounded-xl md:grid-cols-3">
          {featured.map((i) => (
            <CaseCard key={caseStudies[i].slug} study={caseStudies[i]} index={i} />
          ))}
        </div>
        <Link href="/portfolio" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium">
          <span className="link-underline">View all case studies</span>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-brand-hi transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <Section
        id="industries"
        index="05"
        label="Industries"
        title="Industry expertise."
        lead="Deep domain knowledge across F&B systems, finance and e-commerce."
        surface
      >
        <FeatureGrid items={industries} />
      </Section>

      <CtaBand index="06" />
    </>
  );
}
