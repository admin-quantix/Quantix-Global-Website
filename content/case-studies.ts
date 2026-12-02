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
    title: "E-Commerce Revolution",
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
      { value: "300%", label: "Increase in online sales" },
      { value: "50%", label: "Reduction in cart abandonment" },
      { value: "Real-time", label: "Inventory management" },
    ],
  },
  {
    slug: "fintech-security-platform",
    category: "Blockchain & Security",
    title: "FinTech Security Platform",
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
      { value: "99.9%", label: "Uptime achieved" },
      { value: "Zero", label: "Security breaches" },
      { value: "40%", label: "Faster transaction processing" },
    ],
  },
  {
    slug: "fnb-analytics-suite",
    category: "Data Science & AI",
    title: "F&B Analytics Suite",
    summary:
      "An AI-powered analytics platform that helps restaurant and F&B chains optimize operations and improve the customer experience.",
    stack: [
      { name: "Python", layer: "service" },
      { name: "TensorFlow", layer: "service" },
      { name: "MongoDB", layer: "data" },
      { name: "Docker", layer: "infrastructure" },
      { name: "Kubernetes", layer: "infrastructure" },
    ],
    results: [
      { value: "25%", label: "Reduction in customer wait times" },
      { value: "94%", label: "Demand-forecast accuracy" },
      { value: "30%", label: "Operational cost savings" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const featuredCaseSlugs = [
  "e-commerce-revolution",
  "fintech-security-platform",
  "fnb-analytics-suite",
];
