import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide icons on the Custom Software "Offerings" cards (Globe, Smartphone,
 * Monitor, Database, Workflow, Cable), drawn like the practice icons: identical to Lucide at rest,
 * animated in pure CSS (globals.css, "Offering icons") while the card ([data-spotlight]) is hovered.
 * Hover-capable pointers only; reduced motion gets none. Paths that Lucide draws in an awkward
 * direction are reversed or split so they draw sensibly; they look the same at rest. The extra
 * accent shapes (`qi-meridian`, `qi-badge`, `qi-type`…) are invisible at rest.
 */

const k = (n: number) => ({ "--qi-k": n }) as CSSProperties;

/** Web: the globe draws, then a meridian sweeps across it, so it reads as turning. */
export function GlobeIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-globe", props.className)}>
      <circle cx="12" cy="12" r="10" pathLength={1} className="qi-draw" style={k(0)} />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" pathLength={1} className="qi-draw" style={k(1)} />
      <path d="M2 12h20" pathLength={1} className="qi-draw" style={k(2)} />
      {/* Half a meridian, squeezed from one side of the globe to the other (scaleX ±2.4 stays inside the rim). */}
      <path d="M12 2a14.5 14.5 0 0 0 0 20" className="qi-meridian" vectorEffect="non-scaling-stroke" />
    </Svg>
  );
}

/** Mobile: the phone draws, then buzzes as a notification badge pops on its screen. */
export function SmartphoneIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-smartphone", props.className)}>
      <g className="qi-phone">
        <rect x="6" y="2" width="12" height="20" rx="2" ry="2" pathLength={1} className="qi-draw" style={k(0)} />
        <path d="M12 18h.01" />
        <circle cx="15" cy="5.2" r="1.1" className="qi-badge-ring" vectorEffect="non-scaling-stroke" />
        <circle cx="15" cy="5.2" r="1.1" className="qi-badge" />
      </g>
    </Svg>
  );
}

/** Desktop: the screen and stand draw, then lines of code type out on the screen. */
export function MonitorIcon(props: IconProps) {
  const code = ["M6 7.5h5", "M6 10.5h9", "M8.5 13.5h4"];
  return (
    <Svg {...props} className={cn("qi-monitor", props.className)}>
      <rect width="20" height="14" x="2" y="3" rx="2" pathLength={1} className="qi-draw" style={k(0)} />
      {/* Lucide: line 12,17 → 12,21 and line 8,21 → 16,21. The stand grows up from the middle of its foot. */}
      <path d="M12 21H8" pathLength={1} className="qi-draw" style={k(1)} />
      <path d="M12 21h4" pathLength={1} className="qi-draw" style={k(1)} />
      <path d="M12 21v-4" pathLength={1} className="qi-draw" style={k(2)} />
      {code.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-type" style={k(n)} />
      ))}
    </Svg>
  );
}

/** Database: the cylinder draws, then a scan line sweeps down through it. */
export function DatabaseIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-database", props.className)}>
      <ellipse cx="12" cy="5" rx="9" ry="3" pathLength={1} className="qi-draw" style={k(0)} />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" pathLength={1} className="qi-draw" style={k(1)} />
      <path d="M3 12A9 3 0 0 0 21 12" pathLength={1} className="qi-draw" style={k(2)} />
      <path d="M3 5A9 3 0 0 0 21 5" className="qi-scanline" />
    </Svg>
  );
}

/** DevOps: the two stages and their link draw, then on a loop the first stage lights (build), a
 *  packet runs down the link and the second stage lights with a check (deployed). */
export function WorkflowIcon(props: IconProps) {
  const link = "M7 11v4a2 2 0 0 0 2 2h4";
  return (
    <Svg {...props} className={cn("qi-workflow", props.className)}>
      <rect width="8" height="8" x="3" y="3" rx="2" pathLength={1} className="qi-draw qi-step-a" style={k(0)} />
      <path d={link} pathLength={1} className="qi-draw" style={k(1)} />
      <rect width="8" height="8" x="13" y="13" rx="2" pathLength={1} className="qi-draw qi-step-b" style={k(2)} />
      <path d={link} pathLength={1} className="qi-flow" />
      <path d="m15 17 1.5 1.5 3-3" pathLength={1} className="qi-ok" />
    </Svg>
  );
}

/** Integration: the left plug, the cable and the right plug draw in turn, then data keeps running
 *  along the cable and the right plug's pins light as it arrives. */
export function CableIcon(props: IconProps) {
  // Lucide's cable, "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10", reversed to run left plug → right plug.
  const cable = "M5 10v7.5a1 1 0 0 0 7 0v-11a1 1 0 0 1 7 0V14";
  return (
    <Svg {...props} className={cn("qi-cable", props.className)}>
      <path d="M3 5V3" pathLength={1} className="qi-draw qi-pin-in" style={k(0)} />
      <path d="M7 5V3" pathLength={1} className="qi-draw qi-pin-in" style={k(0)} />
      <path
        d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"
        pathLength={1}
        className="qi-draw"
        style={k(0)}
      />
      <path d={cable} pathLength={1} className="qi-draw qi-cable-line" />
      <path
        d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"
        pathLength={1}
        className="qi-draw qi-plug-out"
      />
      <path d="M17 21v-2" pathLength={1} className="qi-draw qi-plug-out qi-pin-out" />
      <path d="M21 21v-2" pathLength={1} className="qi-draw qi-plug-out qi-pin-out" />
      <path d={cable} pathLength={1} className="qi-wire" />
    </Svg>
  );
}
