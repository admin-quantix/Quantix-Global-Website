import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { SITE_URL } from "@/content/company";
import { services } from "@/content/services";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

/** Static sitemap. No lastModified: a per-request timestamp would tell crawlers every page changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Trailing slashes match the exported URLs (trailingSlash in next.config.ts), so crawlers skip a redirect.
  const pages = ["/", "/services/", "/tech-stack/", "/portfolio/", "/innovation/", "/about/", "/careers/", "/contact/"];
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/portfolio/${c.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
