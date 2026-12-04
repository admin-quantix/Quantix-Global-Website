/**
 * Three case studies from quantix.global/portfolio (the other three were removed 2026-12 at the
 * owner's request). Results are verbatim; descriptions are lightly
 * tightened. Clients are anonymous on the live site and stay anonymous.
 *
 * DESIGN.md D8: "Stack used" places each listed technology in a conventional layer. It shows the
 * technologies used, not a documented architecture.
 */

export type Layer = "client" | "service" | "data" | "infrastructure";

export const layerLabels: Record<Layer, string> = {
  client: "Client",
  service: "Services & logic",
  data: "Data",
  infrastructure: "Infrastructure",
};

export type CaseStudy = {
  slug: string;
  /** Earlier slugs: ?case= links with them still open this study, and their old pages forward here. */
  previousSlugs?: string[];
  category: string;
  title: string;
  summary: string;
  stack: { name: string; layer: Layer }[];
  results: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "e-commerce-revolution",
    category: "Full-Stack Development",
    title: "E-commerce Modernization",
    summary:
      "Took a traditional retail business online with a modern e-commerce platform, AI-powered recommendations and real-time analytics.",
    stack: [
      { name: "Next.js", layer: "client" },
      { name: "Python", layer: "service" },
      { name: "TensorFlow", layer: "service" },
      { name: "PostgreSQL", layer: "data" },
      { name: "AWS", layer: "infrastructure" },
    ],
    results: [
      { value: "Real-time", label: "Inventory management" },
    ],
  },
  {
    slug: "accounts-fintech-platform",
    previousSlugs: ["fintech-security-platform"],
    category: "Finance & Blockchain",
    title: "Accounts and Fintech Platform",
    summary:
      "A secure, scalable financial platform with advanced encryption, fraud detection and blockchain integration.",
    stack: [
      { name: "React", layer: "client" },
      { name: "Node.js", layer: "service" },
      { name: "Machine Learning", layer: "service" },
      { name: "Blockchain", layer: "data" },
      { name: "Redis", layer: "data" },
    ],
    results: [
      { value: "40%", label: "Faster transaction processing" },
    ],
  },
  {
    slug: "fnb-analytics-suite",
    category: "Data Science & AI",
    title: "F&B Analytics Suite",
    summary:
      "An AI-powered analytics platform that helps F&B chains optimize operations and improve the customer experience.",
    stack: [
      { name: "Python", layer: "service" },
      { name: "TensorFlow", layer: "service" },
      { name: "MongoDB", layer: "data" },
      { name: "Docker", layer: "infrastructure" },
      { name: "Kubernetes", layer: "infrastructure" },
    ],
    results: [
      { value: "30%", label: "Operational cost savings" },
    ],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug || c.previousSlugs?.includes(slug));

/** Current and previous slugs, for generateStaticParams (old URLs still get a page that forwards). */
export const allCaseSlugs = caseStudies.flatMap((c) => [c.slug, ...(c.previousSlugs ?? [])]);

export const featuredCaseSlugs = [
  "e-commerce-revolution",
  "accounts-fintech-platform",
  "fnb-analytics-suite",
];
