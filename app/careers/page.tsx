import { LightbulbIcon } from "@/components/site/business-icons";
import {
  BookOpenIcon,
  CoinsIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  HouseWifiIcon,
  ScaleIcon,
  UsersIcon,
} from "@/components/site/people-icons";
import Link from "next/link";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { careers } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Careers", description: careers.lead, path: "/careers" });

const cultureIcons = [LightbulbIcon, BookOpenIcon, ScaleIcon, UsersIcon];
const benefitIcons = [CoinsIcon, HeartPulseIcon, GraduationCapIcon, HouseWifiIcon];

export default function CareersPage() {
  return (
    <>
      <PageHero
        index="C"
        crumbs={[{ label: "Careers" }]}
        title="Join the team."
        lead={careers.lead}
        actions={
          <>
            <PrimaryCta href="/contact">Send your resume</PrimaryCta>
            <SecondaryCta href="/contact">Contact us about a referral</SecondaryCta>
          </>
        }
      />

      <Section id="culture" index="01" label="Culture & values" title="How we work.">
        <FeatureGrid columns={4} items={careers.culture.map((c, i) => ({ ...c, icon: cultureIcons[i] }))} />
      </Section>

      <Section id="benefits" index="02" label="Benefits" title="Why work with us." surface>
        <FeatureGrid
          columns={4}
          items={careers.benefits.map((b, i) => ({
            title: b.title,
            body: b.body,
            icon: benefitIcons[i],
          }))}
        />
      </Section>

      <CtaBand
        index="03"
        title="Ready to shape what's next?"
        body={careers.openApplication}
        label="Send your resume"
      />
      <div className="border-t border-line">
        <div className="shell flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-body-sm text-fg-muted">
          <span className="text-label text-fg-subtle">Questions?</span>
          <Link href="/contact" className="link-underline hover:text-fg">
            Ask about our company culture
          </Link>
          <Link href="/contact" className="link-underline hover:text-fg">
            Refer someone through our contact page
          </Link>
        </div>
      </div>
    </>
  );
}
