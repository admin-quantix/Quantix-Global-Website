import { company } from "@/content/company";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${company.name}: custom software, IT consulting and cloud services`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: company.tagline, title: "Custom software, engineered end to end." });
}
