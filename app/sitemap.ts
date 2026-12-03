import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/company";
import { casePages, servicePages, topLevelPages } from "@/lib/routes";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

/** Static sitemap. No lastModified: a per-request timestamp would tell crawlers every page changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Trailing slashes match the exported URLs (trailingSlash in next.config.ts), so crawlers skip a redirect.
  return [
    ...topLevelPages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...servicePages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...casePages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
