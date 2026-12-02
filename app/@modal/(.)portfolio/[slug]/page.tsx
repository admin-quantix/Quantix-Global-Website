import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseDrawer } from "@/components/work/case-drawer";
import { CaseView } from "@/components/work/case-view";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

/** Same title, description and canonical URL as the full page, so the tab and share data match. */
export { generateMetadata } from "@/app/portfolio/[slug]/page";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

/**
 * Intercepted /portfolio/[slug]: soft navigation opens the case study in a drawer (DESIGN.md §6.3).
 * params are read inside Suspense so the navigation never blocks; case links prefetch the full payload,
 * so in production the drawer opens with its content and the empty fallback is rarely seen.
 */
export default function CaseStudyModal({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <Suspense fallback={null}>
      <CaseStudyDrawer params={params} />
    </Suspense>
  );
}

async function CaseStudyDrawer({ params }: { params: PageProps<"/portfolio/[slug]">["params"] }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const i = caseStudies.indexOf(study);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <CaseDrawer study={study} index={i} total={caseStudies.length} prev={prev} next={next}>
      <CaseView study={study} compact />
    </CaseDrawer>
  );
}
