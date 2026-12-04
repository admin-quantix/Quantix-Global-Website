import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServiceDiagram } from "@/components/blueprint/service-diagram";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { CtaBand, PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero, PageHeroFallback } from "@/components/site/page-hero";
import { PlatformGrid } from "@/components/site/platform-grid";
import { Section } from "@/components/site/section";
import {
  cloudBenefits,
  cloudFigures,
  consultingPrinciples,
  consultingWhy,
  getService,
  industries,
  services,
  softwareStack,
} from "@/content/services";
import { SITE_URL } from "@/content/company";
import { breadcrumbJsonLd, jsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Page not found", robots: { index: false } };
  return pageMetadata({ title: service.title, description: service.lead, path: `/services/${slug}` });
}

/**
 * params are read inside Suspense so client navigations between services are instant: the route shell
 * shows the hero placeholder while the prerendered page streams in. Direct visits get full static HTML.
 */
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageHeroFallback index="S" crumbs={[{ href: "/services", label: "Services" }]} />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const i = services.indexOf(service);
  const next = services[(i + 1) % services.length];
  const path = `/services/${service.slug}/`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.lead,
      url: `${SITE_URL}${path}`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.offeringsLabel,
        itemListElement: service.offerings.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o.title, description: o.body },
        })),
      },
    },
    breadcrumbJsonLd([
      { name: "Services", path: "/services/" },
      { name: service.title, path },
    ]),
  ];

  let n = 1;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <>
      <PageHero
        index={service.index}
        crumbs={[{ href: "/services", label: "Services" }, { label: service.shortTitle }]}
        title={service.headline}
        titleLightFrom={service.headlineLightFrom}
        lead={service.lead}
        actions={
          <>
            <PrimaryCta href="/contact">{service.cta.label}</PrimaryCta>
            <SecondaryCta href="/portfolio">See the work</SecondaryCta>
          </>
        }
        aside={
          <div className="rounded-xl border border-line bg-bg p-3 md:p-4">
            <ServiceDiagram slug={service.slug} className="h-auto w-full" />
          </div>
        }
      />

      <Section
        id="offerings"
        index="01"
        label={service.offeringsLabel}
        title={service.title}
        lead={service.summary}
      >
        <FeatureGrid items={service.offerings} numbered />
      </Section>

      <Section id="process" index={idx()} label="Process" title="How we deliver." surface>
        <ProcessTimeline initial={service.process} />
      </Section>

      {service.slug === "custom-software" && (
        <Section
          id="stack"
          index={idx()}
          label="Technology stack"
          title="The tools we build with."
          lead="The technologies we use to build modern applications."
        >
          <dl className="cells overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-4">
            {softwareStack.map((g, idx) => (
              <div key={g.group} data-spotlight className="flex">
                <Reveal className="w-full p-6 md:p-8" delay={idx * 0.075}>
                  <dt className="text-label text-fg-subtle">{g.group}</dt>
                  <dd className="mt-5">
                    <ul className="grid gap-2.5">
                      {g.items.map((item) => (
                        <li key={item} className="text-meta text-fg">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </Reveal>
              </div>
            ))}
          </dl>
          <Link href="/tech-stack" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-underline">Full tech stack</span>
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-brand-hi transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Section>
      )}

      {service.slug === "it-consulting" && (
        <>
          <Section
            id="why"
            index={idx()}
            label="Why us"
            title="Why choose our consulting."
            lead="Experienced consultants with deep technical expertise and business acumen."
          >
            <FeatureGrid items={consultingWhy} />
            <h3 className="text-label mt-16 text-fg-subtle">Core principles</h3>
            <FeatureGrid items={consultingPrinciples} className="mt-6" />
          </Section>
          <Section id="industries" index={idx()} label="Industries" title="Industry expertise." lead="Deep domain knowledge across various industries and business sectors." surface>
            <FeatureGrid items={industries} />
          </Section>
        </>
      )}

      {service.slug === "cloud-services" && (
        <>
          <Section
            id="platforms"
            index={idx()}
            label="Multi-cloud"
            title="Multi-cloud expertise."
            lead="We work with the leading cloud platforms to provide the best fit for your needs."
          >
            <PlatformGrid />
          </Section>
          <Section
            id="benefits"
            index={idx()}
            label="Benefits"
            title="What moving to the cloud changes."
            lead="Lower cost, elastic scale and enterprise-grade security."
            surface
          >
            <dl className="cells overflow-hidden rounded-xl md:grid-cols-2">
              {cloudFigures.map((f, idx) => (
                <div key={f.label} data-spotlight className="flex">
                  <Reveal className="flex w-full flex-col-reverse gap-3 p-6 md:p-8" delay={idx * 0.09}>
                    <dt className="text-body-sm text-fg-muted">{f.label}</dt>
                    <dd className="text-metric text-fg">
                      <CountUp value={f.num} suffix={f.suffix} />
                    </dd>
                  </Reveal>
                </div>
              ))}
            </dl>
            <FeatureGrid items={cloudBenefits} className="mt-6" />
          </Section>
        </>
      )}

      <section aria-label="Next service" className="border-t border-line">
        <Link
          href={`/services/${next.slug}`}
          className="group shell flex items-center justify-between gap-6 py-10 md:py-14"
        >
          <span>
            <span className="text-label text-fg-subtle">
              Next service <span className="text-brand-hi">{next.index}</span>
            </span>
            <span className="mt-2 block text-h2 transition-colors group-hover:text-brand-hi">{next.title}</span>
          </span>
          <ArrowRight
            aria-hidden
            strokeWidth={1.5}
            className="size-8 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-brand-hi"
          />
        </Link>
      </section>

      <CtaBand title={service.cta.title} body={service.cta.body} label={service.cta.label} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </>
  );
}
