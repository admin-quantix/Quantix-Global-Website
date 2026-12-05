import { caseStudies } from "@/content/case-studies";
import { about, careers, company, fullAddress, SITE_URL } from "@/content/company";
import { innovationFocus, innovationProjects } from "@/content/innovation";
import { services } from "@/content/services";
import { techGroups } from "@/content/tech";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown summary of the site for AI agents and LLM tools.
 * Built from content/*.ts, so it always matches what the pages say.
 */
function buildLlmsTxt() {
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.description}`,
    "",
    `Motto: ${company.tagline}.`,
    "",
    about.lead,
    "",
    `- Vision: ${about.vision}`,
    `- Mission: ${about.mission}`,
    `- Values: ${about.values.map((v) => `${v.title}: ${v.body}`).join(" ")}`,
    "",
    `- Email: ${company.email}`,
    `- Phone: ${company.phone}`,
    `- Address: ${fullAddress}`,
    `- Hours: ${company.hours.map((h) => `${h.days}: ${h.time}`).join("; ")}`,
    `- ${company.responsePromise}`,
    `- ${company.whyUs.join(". ")}.`,
    "",
    "## Services",
    "",
    ...services.map(
      (s) =>
        `- [${s.title}](${url(`/services/${s.slug}/`)}): ${s.summary} Includes ${s.offerings.map((o) => o.title).join(", ")}.`
    ),
    "",
    "## Case studies",
    "",
    ...caseStudies.map(
      (c) =>
        `- [${c.title}](${url(`/portfolio/${c.slug}/`)}) (${c.category}): ${c.summary} Stack: ${c.stack.map((t) => t.name).join(", ")}.${c.results.length ? ` Results: ${c.results.map((r) => `${r.value} ${r.label.toLowerCase()}`).join(", ")}.` : ""}`
    ),
    "",
    "## Tech stack",
    "",
    ...techGroups.map((g) => `- ${g.title}: ${g.items.map((t) => `${t.name} (${t.role})`).join(", ")}`),
    "",
    "## Innovation Lab",
    "",
    ...innovationProjects.map((p) => `- ${p.title} (${p.status}): ${p.body}`),
    "",
    "Trends we track:",
    "",
    ...innovationFocus.map((f) => `- ${f.title}: ${f.body}`),
    "",
    "## Careers",
    "",
    careers.lead,
    "",
    ...careers.benefits.map((b) => `- ${b.title}: ${b.body}`),
    "",
    "## Pages",
    "",
    `- [Services](${url("/services/")}): all services, delivery process and cloud platforms`,
    `- [Tech Stack](${url("/tech-stack/")}): languages, frameworks and platforms we work with`,
    `- [Portfolio](${url("/portfolio/")}): selected client work`,
    `- [Innovation Lab](${url("/innovation/")}): research projects and focus areas`,
    `- [About](${url("/about/")}): vision, mission and values`,
    `- [Careers](${url("/careers/")}): ${careers.lead}`,
    `- [Contact](${url("/contact/")}): start a project or ask a question; free initial consultation`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${url("/sitemap.xml")})`,
    `- [LinkedIn](${company.linkedinUrl})`,
    `- [YouTube](${company.youtubeUrl})`,
    "",
  ];
  // Plain ASCII punctuation: a .txt file opened without a charset would show "–" as "â€“".
  return lines
    .join("\n")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"');
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
