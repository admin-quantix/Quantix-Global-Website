import type { Metadata } from "next";
import { company, SITE_URL } from "@/content/company";

/**
 * Per-page metadata with canonical URL and a complete OpenGraph block (child openGraph objects
 * replace the parent's, so every page re-states site name, locale and type).
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} · ${company.name}` : `${company.name} · ${company.tagline}`;
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: company.name,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  alternateName: company.shortName,
  slogan: company.tagline,
  description: company.description,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  email: company.email,
  telephone: company.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.street}, ${company.address.locality}`,
    addressLocality: company.address.city,
    addressCountry: company.address.countryCode,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: company.email,
      telephone: company.phoneHref.replace("tel:", ""),
      areaServed: "Worldwide",
      availableLanguage: ["English", "Vietnamese"],
    },
  ],
  sameAs: [company.linkedinUrl, company.youtubeUrl],
  knowsAbout: ["Custom software development", "IT consulting", "Cloud services", "Cloud migration", "DevOps", "Cybersecurity"],
};

/** BreadcrumbList for a page; `trail` excludes Home, which is added first. Paths use the exported trailing slash. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** Serialize JSON-LD safely for a <script> tag. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
