import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { StatsStrip } from "@/components/site/stats-strip";
import { CaseCard } from "@/components/work/case-card";
import { caseStudies } from "@/content/case-studies";
import { pageMetadata } from "@/lib/seo";

const description =
  "Three projects across retail, finance and F&B: the challenge, the stack and the measured outcome.";

export const metadata = pageMetadata({ title: "Portfolio", description, path: "/portfolio" });

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        index="W"
        crumbs={[{ label: "Portfolio" }]}
        title="Selected work."
        lead={description}
        actions={
          <>
            <PrimaryCta href="/contact">Start your project</PrimaryCta>
            <SecondaryCta href="/contact">Request case studies</SecondaryCta>
          </>
        }
      />

      <Section id="case-studies" index="01" label="Case studies">
        <div className="cells overflow-hidden rounded-xl md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <CaseCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      </Section>

      <Section id="numbers" index="02" label="By the numbers" surface>
        <StatsStrip className="rounded-xl" />
      </Section>

      <CtaBand index="03" title="Ready to start your success story?" />
    </>
  );
}
