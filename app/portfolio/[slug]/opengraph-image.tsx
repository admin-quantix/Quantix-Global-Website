import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

export const alt = "Quantix Global case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const lead = study?.results[0];
  return renderOg({
    eyebrow: `Case study · ${study?.category ?? ""}`,
    title: study ? `${study.title}: ${lead?.value} ${lead?.label.toLowerCase()}` : "Case study",
  });
}
