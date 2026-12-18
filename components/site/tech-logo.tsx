import type { CSSProperties } from "react";
import { techLogos } from "@/content/tech-logos";
import { cn } from "@/lib/utils";

/**
 * A technology's logo (content/tech-logos.ts) for the Tech Stack cards: in the text colour at rest,
 * in its brand colour while the card ([data-spotlight]) is hovered (globals.css, "Tech logos").
 * Decorative: the card names the technology in text. Falls back to a two-letter monogram.
 */
export function TechLogo({ name, className }: { name: string; className?: string }) {
  const logo = techLogos[name];
  if (!logo) return <span className={className}>{name.slice(0, 2).toUpperCase()}</span>;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={logo.viewBox}
      fill="currentColor"
      aria-hidden
      className={cn("tech-logo", className)}
      style={logo.brand ? ({ "--tech-brand": logo.brand } as CSSProperties) : undefined}
    >
      {logo.paths.map((p) => (
        <path
          key={p.d.slice(0, 24)}
          d={p.d}
          className={p.accent ? "tech-logo-accent" : undefined}
          style={p.accent ? ({ "--tech-accent": p.accent } as CSSProperties) : undefined}
        />
      ))}
    </svg>
  );
}
