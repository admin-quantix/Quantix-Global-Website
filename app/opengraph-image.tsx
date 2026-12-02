import { company } from "@/content/company";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

/** Generated once at build time: the site is a static export (next.config.ts). */
export const dynamic = "force-static";

export const alt = `${company.name}: custom software, IT consulting and cloud services`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: company.tagline, title: "Custom software, engineered end to end." });
}
