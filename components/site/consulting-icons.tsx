import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide icons on the IT Consulting "Consulting areas" cards (Compass,
 * Server, CloudUpload, ChartColumn, ScanSearch; Cybersecurity reuses ShieldCheckIcon from
 * practice-icons.tsx). Drawn like the practice icons: identical to Lucide at rest, animated in pure
 * CSS (globals.css, "Consulting icons") while the card ([data-spotlight]) is hovered. Hover-capable
 * pointers only; reduced motion gets none. Accent shapes (`qi-led-run`) are invisible at rest.
 */

const k = (n: number) => ({ "--qi-k": n }) as CSSProperties;

/** Digital Strategy: the compass draws, then its needle swings to find a heading and settles. */
export function CompassIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-compass", props.className)}>
      <circle cx="12" cy="12" r="10" pathLength={1} className="qi-draw" style={k(0)} />
      <path
        d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
        pathLength={1}
        className="qi-draw qi-needle"
        style={k(2)}
      />
    </Svg>
  );
}

/** IT Infrastructure: the two racks draw, then their status lights blink in turn and activity runs
 *  across each rack. */
export function ServerIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-server", props.className)}>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" pathLength={1} className="qi-draw" style={k(0)} />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" pathLength={1} className="qi-draw" style={k(1)} />
      <path d="M6 6h.01" className="qi-led" style={k(0)} />
      <path d="M6 18h.01" className="qi-led" style={k(1)} />
      <path d="M10 6h8" pathLength={1} className="qi-led-run" style={k(0)} />
      <path d="M10 18h8" pathLength={1} className="qi-led-run" style={k(1)} />
    </Svg>
  );
}

/** Cloud Migration: the cloud and arrow draw, then the arrow keeps lifting up into the cloud. */
export function CloudUploadIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-cloud-upload", props.className)}>
      <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" pathLength={1} className="qi-draw" style={k(0)} />
      <g className="qi-arrow">
        {/* Lucide: "M12 13v8", reversed so the shaft grows upward. */}
        <path d="M12 21v-8" pathLength={1} className="qi-draw" style={k(1)} />
        <path d="m9 16 3-3 3 3" pathLength={1} className="qi-draw" style={k(3)} />
      </g>
    </Svg>
  );
}

/** Data Analytics: the axes draw and the bars grow, then the bars dip and rebound in turn, like live
 *  data updating. */
export function ChartColumnIcon(props: IconProps) {
  const bars = ["M8 17v-3", "M13 17V5", "M18 17V9"];
  return (
    <Svg {...props} className={cn("qi-chart", props.className)}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" pathLength={1} className="qi-draw" style={k(0)} />
      {bars.map((d, n) => (
        <g key={d} className="qi-bar" style={k(n)}>
          <path d={d} pathLength={1} className="qi-draw" style={k(n + 1)} vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </Svg>
  );
}

/** Technology Assessment: the frame and magnifier draw, then the magnifier roams the frame, and the
 *  frame's corners light when the scan is done. */
export function ScanSearchIcon(props: IconProps) {
  const corners = [
    "M3 7V5a2 2 0 0 1 2-2h2",
    "M17 3h2a2 2 0 0 1 2 2v2",
    "M21 17v2a2 2 0 0 1-2 2h-2",
    "M7 21H5a2 2 0 0 1-2-2v-2",
  ];
  return (
    <Svg {...props} className={cn("qi-scan-search", props.className)}>
      {corners.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-draw qi-corner" style={k(n)} />
      ))}
      <g className="qi-lens">
        <circle cx="12" cy="12" r="3" pathLength={1} className="qi-draw" style={k(2)} />
        <path d="m16 16-1.9-1.9" pathLength={1} className="qi-draw" style={k(3)} />
      </g>
    </Svg>
  );
}
