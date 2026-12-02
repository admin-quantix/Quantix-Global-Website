/** The four delivery processes published on the live site (About + each service page). */

export type ProcessKey = "company" | "software" | "consulting" | "cloud";

export type Process = {
  key: ProcessKey;
  label: string;
  steps: { title: string; body: string }[];
};

export const processes: Process[] = [
  {
    key: "company",
    label: "Company",
    steps: [
      { title: "Discovery", body: "We analyze your business needs and objectives and define the solution strategy." },
      { title: "Development", body: "Our team builds your solution with proven technologies and engineering best practices." },
      { title: "Delivery", body: "We deploy your solution and provide ongoing support to ensure continued success." },
    ],
  },
  {
    key: "software",
    label: "Software",
    steps: [
      { title: "Analysis", body: "Understanding requirements and defining project scope." },
      { title: "Design", body: "Creating user-friendly interfaces and system architecture." },
      { title: "Development", body: "Building robust solutions with clean, maintainable code." },
      { title: "Testing", body: "Comprehensive testing and quality assurance." },
    ],
  },
  {
    key: "consulting",
    label: "Consulting",
    steps: [
      { title: "Assessment", body: "Analysis of your current IT infrastructure, processes and business goals." },
      { title: "Strategy", body: "A customized technology roadmap with strategic recommendations." },
      { title: "Implementation", body: "Guided execution of strategic initiatives with ongoing support and monitoring." },
      { title: "Optimization", body: "Continuous improvement and optimization to maximize ROI and performance." },
    ],
  },
  {
    key: "cloud",
    label: "Cloud",
    steps: [
      { title: "Assessment", body: "Comprehensive analysis of your current infrastructure and migration readiness." },
      { title: "Planning", body: "Detailed migration strategy with timeline, dependencies and risk mitigation." },
      { title: "Migration", body: "Phased migration execution with continuous monitoring and validation." },
      { title: "Optimization", body: "Post-migration optimization for performance, cost and security." },
    ],
  },
];
