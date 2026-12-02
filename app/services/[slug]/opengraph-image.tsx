import { getService, services } from "@/content/services";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

export const alt = "Quantix Global service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOg({ eyebrow: service?.title ?? "Services", title: service?.headline ?? "Services" });
}
