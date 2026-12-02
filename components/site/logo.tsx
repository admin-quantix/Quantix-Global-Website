import { cn } from "@/lib/utils";
import { LOGO_VIEWBOX, Q_SWOOSH, Q_TAIL, SUBMARK, WORDMARK } from "./logo-paths";

/**
 * Reversed Quantix logo for dark grounds (DESIGN.md D7). Geometry is the official logo.svg; only fills
 * change: the navy wordmark and Q tail become light, the red Q stays brand red, "GLOBAL" becomes muted.
 */
export function Logo({ className, title = "Quantix Global" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={cn("h-8 w-auto", className)}
      role="img"
      aria-label={title}
      fillRule="evenodd"
      clipRule="evenodd"
    >
      <path d={Q_SWOOSH} fill="var(--q-brand)" />
      <polygon points={Q_TAIL} fill="var(--q-fg)" />
      <path d={WORDMARK} fill="var(--q-fg)" fillRule="nonzero" />
      <path d={SUBMARK} fill="var(--q-fg-muted)" fillRule="nonzero" />
    </svg>
  );
}
