import { CapabilityBlueprint } from "@/components/blueprint/capability-blueprint";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero } from "@/components/site/page-hero";
import { PlatformGrid } from "@/components/site/platform-grid";
import { Section } from "@/components/site/section";
import { industries, practices } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software development, IT consulting and cloud services, from first assessment to production support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="S"
        crumbs={[{ label: "Services" }]}
        title="Services."
        lead="Custom software development, IT consulting and cloud services, from first assessment to production support."
        actions={
          <>
            <PrimaryCta href="/contact">Get a consultation</PrimaryCta>
            <SecondaryCta href="/portfolio">See the work</SecondaryCta>
          </>
        }
      />

      <Section id="capabilities" index="01" label="Capabilities" title="Pick a service to see the blueprint.">
        <CapabilityBlueprint />
      </Section>

      <Section
        id="practices"
        index="02"
        label="Practices"
        title="Technology excellence."
        lead="The practices behind our solutions."
        surface
      >
        <FeatureGrid items={practices} />
      </Section>

      <Section
        id="process"
        index="03"
        label="Process"
        title="How the work moves."
        lead="Switch between our company process and the process for each service."
      >
        <ProcessTimeline initial="company" />
      </Section>

      <Section
        id="platforms"
        index="04"
        label="Multi-cloud"
        title="AWS, Azure and Google Cloud."
        lead="We work with the leading cloud platforms to fit the solution to your needs."
        surface
      >
        <PlatformGrid />
      </Section>

      <Section id="industries" index="05" label="Industries" title="Industry expertise.">
        <FeatureGrid items={industries} />
      </Section>

      <CtaBand index="06" />
    </>
  );
}
