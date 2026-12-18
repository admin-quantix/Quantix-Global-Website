import type { LucideIcon } from "lucide-react";
import {
  ActivityIcon,
  ChartLineIcon,
  HandshakeIcon,
  LayersIcon,
  LightbulbIcon,
  LockIcon,
  PiggyBankIcon,
  TargetIcon,
  TrendingUpIcon,
  ZapIcon,
} from "@/components/site/business-icons";
import {
  ChartColumnIcon,
  CloudUploadIcon,
  CompassIcon,
  ScanSearchIcon,
  ServerIcon,
} from "@/components/site/consulting-icons";
import { LandmarkIcon, ShoppingCartIcon, UtensilsCrossedIcon } from "@/components/site/industry-icons";
import {
  CableIcon,
  DatabaseIcon,
  GlobeIcon,
  MonitorIcon,
  SmartphoneIcon,
  WorkflowIcon,
} from "@/components/site/offering-icons";
import { BrainCircuitIcon, NetworkIcon, ShieldCheckIcon } from "@/components/site/practice-icons";
import type { ProcessKey } from "./processes";

/** All copy below is taken from the live service pages and tightened (DESIGN.md §1.3, §1.5). */

export type Offering = { title: string; body: string; bullets: string[]; icon: LucideIcon | AnimatedIcon };
export type Feature = { title: string; body: string; icon: LucideIcon | AnimatedIcon };
/** An animated icon (components/site/*-icons.tsx). */
type AnimatedIcon = typeof BrainCircuitIcon;

export type ServiceSlug = "custom-software" | "it-consulting" | "cloud-services";

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  headline: string;
  /** Where the page title turns from bold to light, for headlines with no comma (EngineeredTitle). */
  headlineLightFrom?: string;
  summary: string;
  lead: string;
  process: ProcessKey;
  offeringsLabel: string;
  offerings: Offering[];
  /** Secondary facet shown in the Capability Blueprint (stack, industries or platforms). */
  facet: { label: string; items: string[] };
  cta: { title: string; body: string; label: string };
};

export const services: Service[] = [
  {
    slug: "custom-software",
    index: "01",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    headline: "Web, mobile, desktop, and the systems that connect them.",
    summary: "Software built around your business goals and requirements.",
    lead: "Web applications, mobile apps, desktop software, databases and integrations, designed for your requirements and delivered with automated pipelines.",
    process: "software",
    offeringsLabel: "Offerings",
    offerings: [
      {
        title: "Web Development",
        body: "Modern, responsive web applications.",
        bullets: ["React & Next.js", "Progressive Web Apps", "E-commerce solutions", "API development"],
        icon: GlobeIcon,
      },
      {
        title: "Mobile Development",
        body: "Native and cross-platform applications for iOS and Android.",
        bullets: ["React Native", "Flutter development", "Native iOS & Android", "App Store optimization"],
        icon: SmartphoneIcon,
      },
      {
        title: "Desktop Applications",
        body: "Desktop software for Windows, macOS and Linux.",
        bullets: ["Electron applications", "Cross-platform solutions", "Enterprise software", "Legacy system migration"],
        icon: MonitorIcon,
      },
      {
        title: "Database Solutions",
        body: "Database design, optimization and management.",
        bullets: ["Database design", "Performance optimization", "Data migration", "Analytics & reporting"],
        icon: DatabaseIcon,
      },
      {
        title: "DevOps & Automation",
        body: "Streamlined development workflows and automated deployment.",
        bullets: ["CI/CD pipelines", "Infrastructure as Code", "Monitoring & logging", "Security integration"],
        icon: WorkflowIcon,
      },
      {
        title: "Integration Services",
        body: "Integration with existing systems and third-party services.",
        bullets: ["API integration", "System architecture", "Microservices", "Legacy modernization"],
        icon: CableIcon,
      },
    ],
    facet: {
      label: "Stack",
      items: ["React / Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker / Kubernetes"],
    },
    cta: {
      title: "Have a system to build? Let's scope it.",
      body: "Tell us your project requirements and we'll plan the build together.",
      label: "Start a project",
    },
  },
  {
    slug: "it-consulting",
    index: "02",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    headline: "Technology decisions, backed by analysis.",
    summary: "Strategic technology guidance to optimize operations across your organization.",
    lead: "Our consultants bring deep technical expertise and business acumen to complex technology decisions, from digital strategy and infrastructure to security and data.",
    process: "consulting",
    offeringsLabel: "Consulting areas",
    offerings: [
      {
        title: "Digital Strategy",
        body: "Digital transformation roadmaps aligned with your business objectives.",
        bullets: ["Digital transformation planning", "Technology roadmap development", "Business process optimization", "ROI analysis & planning"],
        icon: CompassIcon,
      },
      {
        title: "IT Infrastructure",
        body: "Robust, scalable infrastructure for modern businesses.",
        bullets: ["Network architecture design", "Server & storage solutions", "Virtualization & containerization", "Disaster recovery planning"],
        icon: ServerIcon,
      },
      {
        title: "Cybersecurity",
        body: "Security assessments and protection strategies.",
        bullets: ["Security audits & assessments", "Compliance & risk management", "Incident response planning", "Security training programs"],
        icon: ShieldCheckIcon,
      },
      {
        title: "Cloud Migration",
        body: "Strategic cloud adoption and migration for scalable growth.",
        bullets: ["Cloud readiness assessment", "Migration strategy & planning", "Multi-cloud architecture", "Cost optimization"],
        icon: CloudUploadIcon,
      },
      {
        title: "Data Analytics",
        body: "Turn your data into actionable insights for better decisions.",
        bullets: ["Data strategy & governance", "Business intelligence solutions", "Advanced analytics & AI", "Real-time reporting"],
        icon: ChartColumnIcon,
      },
      {
        title: "Technology Assessment",
        body: "Evaluation of your current technology landscape.",
        bullets: ["IT infrastructure audit", "Performance optimization", "Technology stack review", "Modernization recommendations"],
        icon: ScanSearchIcon,
      },
    ],
    facet: { label: "Industries", items: ["F&B", "Finance", "E-commerce"] },
    cta: {
      title: "Plan your IT strategy with us.",
      body: "Let's discuss your technology challenges and build a roadmap.",
      label: "Schedule a consultation",
    },
  },
  {
    slug: "cloud-services",
    index: "03",
    title: "Cloud Services",
    shortTitle: "Cloud Services",
    headline: "Move to the cloud with minimal downtime.",
    headlineLightFrom: "minimal downtime.",
    summary: "Scalable cloud infrastructure and migration services for performance and reliability.",
    lead: "Migration, infrastructure, security, DevOps, analytics and 24/7 managed services across AWS, Microsoft Azure and Google Cloud.",
    process: "cloud",
    offeringsLabel: "Cloud solutions",
    offerings: [
      {
        title: "Cloud Migration",
        body: "Migration of your existing infrastructure to the cloud with minimal downtime.",
        bullets: ["Assessment & planning", "Data migration", "Application modernization", "Post-migration support"],
        icon: CloudUploadIcon,
      },
      {
        title: "Cloud Infrastructure",
        body: "Robust, scalable cloud infrastructure designed for high availability.",
        bullets: ["Auto-scaling solutions", "Load balancing", "High availability setup", "Disaster recovery"],
        icon: LayersIcon,
      },
      {
        title: "Cloud Security",
        body: "Security measures to protect your cloud assets and data.",
        bullets: ["Identity & access management", "Data encryption", "Security monitoring", "Compliance management"],
        icon: LockIcon,
      },
      {
        title: "DevOps & Automation",
        body: "Streamlined development and deployment with CI/CD pipelines.",
        bullets: ["Continuous integration", "Automated deployment", "Infrastructure as Code", "Monitoring & logging"],
        icon: WorkflowIcon,
      },
      {
        title: "Cloud Analytics",
        body: "Data analytics and business intelligence in the cloud.",
        bullets: ["Real-time analytics", "Data warehousing", "Machine learning", "Business intelligence"],
        icon: ChartLineIcon,
      },
      {
        title: "Managed Services",
        body: "24/7 monitoring and management of your cloud infrastructure.",
        bullets: ["24/7 monitoring", "Performance optimization", "Cost management", "Technical support"],
        icon: ActivityIcon,
      },
    ],
    facet: { label: "Platforms", items: ["Amazon Web Services", "Microsoft Azure", "Google Cloud Platform"] },
    cta: {
      title: "Ready to move to the cloud?",
      body: "Start with a free assessment and consultation.",
      label: "Get a free assessment",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Home "Technology Excellence" practices. Their icons animate on hover (components/site/practice-icons.tsx). */
export const practices: (Omit<Feature, "icon"> & { icon: AnimatedIcon; bullets: string[] })[] = [
  {
    title: "AI & Machine Learning",
    body: "Automate processes, gain insights and build intelligent applications.",
    bullets: ["Predictive analytics", "Natural language processing", "Computer vision", "Automated decision making"],
    icon: BrainCircuitIcon,
  },
  {
    title: "Cloud Architecture",
    body: "Scalable, secure and cost-effective cloud solutions that grow with your business.",
    bullets: ["Multi-cloud strategies", "Microservices architecture", "DevOps integration", "Container orchestration"],
    icon: NetworkIcon,
  },
  {
    title: "Cybersecurity",
    body: "Enterprise-grade security solutions and compliance frameworks for your digital assets.",
    bullets: ["Zero trust architecture", "Threat detection & response", "Data encryption", "Compliance management"],
    icon: ShieldCheckIcon,
  },
];

/** "Industry Expertise". Their icons animate on hover (components/site/industry-icons.tsx). */
export const industries: (Omit<Feature, "icon"> & { icon: AnimatedIcon })[] = [
  {
    title: "F&B",
    body: "Point-of-sale and online ordering platforms, kitchen display systems, inventory and supply chain management, and F&B analytics.",
    icon: UtensilsCrossedIcon,
  },
  {
    title: "Finance",
    body: "Fintech solutions, payment processing, regulatory compliance and financial analytics platforms.",
    icon: LandmarkIcon,
  },
  {
    title: "E-commerce",
    body: "Online marketplaces, inventory management, customer analytics and omnichannel experiences.",
    icon: ShoppingCartIcon,
  },
];

export const consultingWhy: Feature[] = [
  { title: "Strategic focus", body: "Technology solutions aligned with your business objectives and growth plans.", icon: TargetIcon },
  { title: "Rapid implementation", body: "Fast-track your digital transformation with proven methodologies.", icon: ZapIcon },
  { title: "Innovation leadership", body: "Stay current with emerging technologies and industry best practices.", icon: LightbulbIcon },
];

export const consultingPrinciples: Feature[] = [
  { title: "Partnership approach", body: "We work as your trusted technology partner, not just a consultant.", icon: HandshakeIcon },
  { title: "Data-driven decisions", body: "Every recommendation backed by thorough analysis and metrics.", icon: ChartLineIcon },
  { title: "Future-ready solutions", body: "Scalable strategies that grow with your business.", icon: TrendingUpIcon },
];

export const cloudPlatforms = [
  {
    code: "AWS",
    title: "Amazon Web Services",
    body: "AWS solutions including EC2, S3, RDS, Lambda and more.",
    bullets: ["AWS Certified Solutions Architect", "Well-Architected Framework", "Cost optimization strategies"],
  },
  {
    code: "AZ",
    title: "Microsoft Azure",
    body: "Enterprise-grade Azure solutions with seamless Microsoft integration.",
    bullets: ["Azure Certified Professionals", "Hybrid cloud solutions", "Enterprise integration"],
  },
  {
    code: "GCP",
    title: "Google Cloud Platform",
    body: "GCP solutions with AI/ML capabilities and data analytics.",
    bullets: ["GCP Certified Engineers", "AI/ML integration", "BigQuery analytics"],
  },
];

export const cloudBenefits: Feature[] = [
  { title: "Cost reduction", body: "Reduce infrastructure costs by up to 40% with optimized cloud solutions.", icon: PiggyBankIcon },
  { title: "Scalability", body: "Scale resources up or down instantly based on demand.", icon: TrendingUpIcon },
  { title: "Enhanced security", body: "Enterprise-grade security with compliance certifications.", icon: ShieldCheckIcon },
];

export const cloudFigures = [
  { value: "40%", num: 40, suffix: "%", label: "Average cost reduction in the first year" },
  { value: "3x", num: 3, suffix: "x", label: "Faster deployment speed" },
];

/** Technology stack grouped as on the Custom Software page. */
export const softwareStack = [
  { group: "Frontend", items: ["React / Next.js", "Vue.js / Nuxt.js", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js / Express", "Python / Django", "Java / Spring", "C# / .NET"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL"] },
  { group: "DevOps", items: ["Docker / Kubernetes", "AWS / Azure / GCP", "CI/CD pipelines", "Monitoring tools"] },
];
