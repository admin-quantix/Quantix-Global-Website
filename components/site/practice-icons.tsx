import type { CSSProperties, SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Animated versions of the three Lucide icons on the "Practices" cards (BrainCircuit, Network,
 * ShieldCheck). The "Industries" cards have their own set in industry-icons.tsx. At rest each one draws exactly like its Lucide original: same 24px grid, same paths.
 * The paths carry `qi-*` classes and `pathLength={1}`, and the animation itself is pure CSS in
 * globals.css ("Practice icons"), run while the card ([data-spotlight]) is hovered. No JS, so they
 * stay Server Components. Hover-capable pointers only; reduced motion gets none.
 *
 * Some Lucide paths are split or reversed so they can draw in a sensible direction (Network's
 * branches grow out from the trunk); the result is pixel-identical at rest.
 */

export type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number | string };

/** The Lucide 24px icon frame. Shared with industry-icons.tsx. */
export function Svg({ className, strokeWidth = 2, children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("qi", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

/** AI & Machine Learning: the circuit traces draw out of the brain, their end points pop, then
 *  signals keep running out along the traces to the end points. */
export function BrainCircuitIcon(props: IconProps) {
  // Each trace runs from the brain's spine (x = 12) out to its end point.
  const traces = [
    { d: "M12 8h8", dot: [20, 8] },
    { d: "M12 8h4V5a2 2 0 0 1 2-2", dot: [18, 3] },
    { d: "M12 13h4", dot: [16, 13] },
    { d: "M12 18h6a2 2 0 0 1 2 2v1", dot: [20, 21] },
  ];
  return (
    <Svg {...props} className={cn("qi-brain", props.className)}>
      <path d="M12 9a4.17 4.17 0 0 1-3 4" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
      {/* Lucide draws "M16 8V5a2 2 0 0 1 2-2" on its own; here it starts at the spine, over the
          "M12 8h8" line it shares, so it can grow out of the brain like the others. */}
      {traces.map((t, k) => (
        <path key={t.d} d={t.d} pathLength={1} className="qi-draw" style={{ "--qi-k": k } as CSSProperties} />
      ))}
      {traces.map((t, k) => (
        <path
          key={`s${t.d}`}
          d={t.d}
          pathLength={1}
          className="qi-signal"
          style={{ "--qi-k": k } as CSSProperties}
        />
      ))}
      {traces.map((t, k) => (
        <circle
          key={`c${t.d}`}
          cx={t.dot[0]}
          cy={t.dot[1]}
          r={0.5}
          fill="currentColor"
          className="qi-dot"
          style={{ "--qi-k": k } as CSSProperties}
        />
      ))}
    </Svg>
  );
}

/** Cloud Architecture: the links draw down from the top node and out to the two lower nodes, then
 *  data packets keep flowing down, and each lower node flashes as a packet arrives. */
export function NetworkIcon(props: IconProps) {
  // Lucide: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" + "M12 12V8", split at the junction.
  const left = "M12 12H6a1 1 0 0 0-1 1v3";
  const right = "M12 12h6a1 1 0 0 1 1 1v3";
  return (
    <Svg {...props} className={cn("qi-network", props.className)}>
      <rect x="9" y="2" width="6" height="6" rx="1" className="qi-node qi-node-top" />
      <rect x="2" y="16" width="6" height="6" rx="1" className="qi-node qi-node-low" />
      <rect x="16" y="16" width="6" height="6" rx="1" className="qi-node qi-node-low" />
      <path d="M12 8v4" pathLength={1} className="qi-draw qi-trunk" />
      <path d={left} pathLength={1} className="qi-draw qi-branch" />
      <path d={right} pathLength={1} className="qi-draw qi-branch" />
      <path d={`M12 8v4${left.slice(6)}`} pathLength={1} className="qi-packet" />
      <path d={`M12 8v4${right.slice(6)}`} pathLength={1} className="qi-packet" />
    </Svg>
  );
}

/** Cybersecurity: the shield outline redraws, the check mark draws in, then a scan keeps circling
 *  the shield. */
export function ShieldCheckIcon(props: IconProps) {
  const shield =
    "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z";
  return (
    <Svg {...props} className={cn("qi-shield", props.className)}>
      <path d={shield} pathLength={1} className="qi-draw qi-shield-outline" />
      <path d="m9 12 2 2 4-4" pathLength={1} className="qi-draw qi-check" />
      <path d={shield} pathLength={1} className="qi-scan" />
    </Svg>
  );
}
