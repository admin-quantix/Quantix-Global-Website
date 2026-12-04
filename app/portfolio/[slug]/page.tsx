import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaBand } from "@/components/site/cta";
import { PageHero, PageHeroFallback } from "@/components/site/page-hero";
import { CaseView } from "@/components/work/case-view";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { company, SITE_URL } from "@/content/company";
import { breadcrumbJsonLd, jsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Page not found", robots: { index: false } };
  return pageMetadata({ title: `${study.title} · Case study`, description: study.summary, path: `/portfolio/${slug}` });
}

/** params are read inside Suspense (see app/services/[slug]/page.tsx). */
export default function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <Suspense fallback={<PageHeroFallback index="W" crumbs={[{ href: "/portfolio", label: "Portfolio" }]} />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: PageProps<"/portfolio/[slug]">["params"] }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const i = caseStudies.indexOf(study);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: study.title,
      about: study.category,
      description: study.summary,
      url: `${SITE_URL}/portfolio/${study.slug}`,
      creator: { "@id": `${SITE_URL}/#organization`, name: company.name },
      keywords: study.stack.map((t) => t.name).join(", "),
    },
    breadcrumbJsonLd([
      { name: "Portfolio", path: "/portfolio/" },
      { name: study.title, path: `/portfolio/${study.slug}/` },
    ]),
  ];

  return (
    <>
      <PageHero
        index={String(i + 1).padStart(2, "0")}
        crumbs={[{ href: "/portfolio", label: "Portfolio" }, { label: study.category }]}
        title={study.title}
      />
      <div className="border-t border-line">
        <div className="shell grid py-16 md:py-24 xl:grid-cols-12 xl:gap-6">
          <div className="xl:col-span-9 xl:col-start-3">
            <CaseView study={study} />
          </div>
        </div>
      </div>

      <nav aria-label="More case studies" className="grid border-t border-line sm:grid-cols-2">
        <Link href={`/portfolio/${prev.slug}`} className="group flex flex-col gap-2 border-b border-line px-4 py-8 transition-colors hover:bg-surface-1 sm:border-r sm:border-b-0 md:px-8">
          <span className="text-label flex items-center gap-1.5 text-fg-subtle">
            <ArrowLeft aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
          </span>
          <span className="text-h3">{prev.title}</span>
        </Link>
        <Link href={`/portfolio/${next.slug}`} className="group flex flex-col items-end gap-2 px-4 py-8 text-right transition-colors hover:bg-surface-1 md:px-8">
          <span className="text-label flex items-center gap-1.5 text-fg-subtle">
            Next <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="text-h3">{next.title}</span>
        </Link>
      </nav>

      <CtaBand title="Ready to start your project?" />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </>
  );
}
