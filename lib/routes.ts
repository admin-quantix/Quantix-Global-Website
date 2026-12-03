import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";

/**
 * Every page of the site, as exported URLs (trailing slashes, see next.config.ts). The one list
 * shared by the sitemap and the route preloader, so a new page shows up in both.
 */
export const topLevelPages = [
  "/",
  "/services/",
  "/tech-stack/",
  "/portfolio/",
  "/innovation/",
  "/about/",
  "/careers/",
  "/contact/",
];

export const servicePages = services.map((s) => `/services/${s.slug}/`);
export const casePages = caseStudies.map((c) => `/portfolio/${c.slug}/`);

/** Top-level pages first: they're the likeliest next click, so they're preloaded first. */
export const allPages = [...topLevelPages, ...servicePages, ...casePages];
