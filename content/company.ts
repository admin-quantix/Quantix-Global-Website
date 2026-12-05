/**
 * Company facts. Every value here comes from the live quantix.global site (audit: DESIGN.md §1).
 * Change a fact here and it changes everywhere.
 */

export const SITE_URL = "https://quantix.global";

export const company = {
  name: "Quantix Global",
  shortName: "Quantix",
  tagline: "Driving Innovation",
  summary: "Custom software, IT consulting and cloud services.",
  /** SEO/social description, llms.txt summary and the home hero paragraph (app/page.tsx). */
  description:
    "Driving innovation from our base in Ho Chi Minh City, Quantix partners with businesses worldwide. We build custom software, guide IT strategy, and manage cloud infrastructure.",
  /** Opening words of the description, shown in white in the home hero paragraph. */
  heroLeadHighlight: "Driving innovation",
  email: "admin+enquiries@quantix.global",
  // International form: the local number 03777 40419 without its leading 0
  phone: "+84 377 740 419",
  phoneHref: "tel:+84377740419",
  address: {
    street: "87A Ham Nghi",
    locality: "Saigon Ward",
    city: "Ho Chi Minh City",
    country: "Vietnam",
    countryCode: "VN",
  },
  /** Approximate city-level coordinates, shown as a drawing annotation. */
  coordinates: "10.77° N · 106.70° E",
  youtubeUrl: "https://www.youtube.com/@QuantixGlobal",
  linkedinUrl: "https://www.linkedin.com/company/quantix-global-01/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=87A%20Ham%20Nghi%2C%20Saigon%20Ward%2C%20Ho%20Chi%20Minh%20City%2C%20Vietnam",
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday & Sunday", time: "Closed" },
  ],
  responsePromise: "We respond within 24 hours on business days.",
  whyUs: [
    "24/7 monitoring for managed cloud",
    "Free initial consultation",
    "Expert team of developers",
    "Proven track record",
  ],
} as const;

export const fullAddress = `${company.address.street}, ${company.address.locality}, ${company.address.city}, ${company.address.country}`;

/**
 * Headline stats. DESIGN.md D3: the live site shows two different sets; the approved default is the
 * Portfolio-page set below, except experience, which the owner set to 10+ years (2026-12). (Home page
 * set was 500+ / 99% / 24/7 / 10+.) The 24/7 is the managed
 * cloud monitoring: people answer on business days (`hours`, `responsePromise`).
 */
export const stats = [
  { value: 50, suffix: "+", label: "Projects completed" },
  { value: 95, suffix: "%+", label: "Client satisfaction" },
  { display: "24/7", label: "Managed cloud monitoring" },
  { value: 10, suffix: "+", label: "Years of experience" },
] as const satisfies ReadonlyArray<
  { value: number; suffix: string; label: string } | { display: string; label: string }
>;

export const about = {
  eyebrow: "Software & Digital Solutions",
  headline: "We believe in good ideas, flexibility and precision.",
  lead: "A software and IT consulting team in Ho Chi Minh City. We design, build and run systems for clients in Vietnam and abroad, and stay with them after launch.",
  vision:
    "We help businesses grow and succeed in the digital world through custom software and smart strategy; Driving Innovation every step of the way.",
  mission:
    "We build custom software and provide practical IT guidance to help businesses grow, work smarter, and get lasting value from their technology.",
  closing:
    "We're on a mission to enhance the growth of your business with high-quality digital solutions and development.",
  values: [
    { title: "Innovation", body: "Adopting new technologies where they solve a real problem." },
    { title: "Partnership", body: "Building lasting relationships through trust and collaboration." },
    { title: "Excellence", body: "Holding every project to the same high standard." },
    { title: "Results", body: "Focusing on measurable outcomes that drive business success." },
  ],
} as const;

export const careers = {
  lead: "Build real products with a team that values creativity, growth and work-life balance.",
  culture: [
    { title: "Innovation first", body: "We encourage experimentation and breakthrough thinking." },
    { title: "Continuous learning", body: "Invest in your growth with mentorship and skill development." },
    { title: "Work-life balance", body: "Healthy boundaries and sustainable work practices." },
    { title: "Diverse & inclusive", body: "Building a team that represents the world we serve." },
  ],
  benefits: [
    { title: "Competitive salary", body: "Above-market compensation with equity participation." },
    { title: "Health & wellness", body: "Comprehensive health insurance and wellness programs." },
    { title: "Learning budget", body: "Annual budget for courses, conferences and certifications." },
    { title: "Remote Fridays", body: "Work from home every Friday." },
  ],
  openApplication:
    "Don't see a perfect match? We're always looking for exceptional talent. Send us your resume and let's explore how you can contribute to our mission.",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/tech-stack", label: "Tech Stack" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/innovation", label: "Innovation Lab" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
] as const;
