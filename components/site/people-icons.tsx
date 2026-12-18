import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide "people" icons on the About and Careers cards (BookOpen, Scale,
 * Users, Coins, HeartPulse, GraduationCap, HouseWifi). Identical to Lucide at rest; animated in pure
 * CSS (globals.css, "More card icons") while the card ([data-spotlight]) is hovered. Hover-capable
 * pointers only; reduced motion gets none. Accent shapes are invisible at rest.
 */

type Vars = { k?: number; s?: number; cycle?: string; delay?: string; dash?: string };
const v = ({ k, s, cycle, delay, dash }: Vars) =>
  ({ "--qi-k": k, "--qi-s": s, "--qi-cycle": cycle, "--qi-delay": delay, "--qi-dash": dash }) as CSSProperties;

/** BookOpen: the book opens (cover, then spine), then lines of text appear on its pages. */
export function BookOpenIcon(props: IconProps) {
  const text = ["M5 8h4", "M15 8h4", "M5 11h4", "M15 11h3"];
  return (
    <Svg {...props} className={cn("qi-book", props.className)}>
      <path
        d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"
        pathLength={1}
        className="qi-draw"
        style={v({ k: 0 })}
      />
      <path d="M12 5v16" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      {text.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-type" style={v({ k: n })} />
      ))}
    </Svg>
  );
}

/** Scale: the post, beam and pans draw, then the beam tips, the pans see-saw, and it settles level. */
export function ScaleIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-scales", props.className)}>
      <path d="M12 3v18" pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d="M7 21h10" pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" pathLength={1} className="qi-draw qi-beam" style={v({ k: 1 })} />
      <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" pathLength={1} className="qi-draw qi-pan-l" style={v({ k: 2 })} />
      <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" pathLength={1} className="qi-draw qi-pan-r" style={v({ k: 2 })} />
    </Svg>
  );
}

/** Users: the two people draw, then nod in turn. */
export function UsersIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-users", props.className)}>
      <g className="qi-person" style={v({ s: 0 })}>
        <circle cx="9" cy="7" r="4" pathLength={1} className="qi-draw" style={v({ k: 0 })} />
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      </g>
      <g className="qi-person" style={v({ s: 1 })}>
        <path d="M16 3.128a4 4 0 0 1 0 7.744" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" pathLength={1} className="qi-draw" style={v({ k: 3 })} />
      </g>
    </Svg>
  );
}

/** Coins: the coins draw, then the front coin flips. */
export function CoinsIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-coins", props.className)}>
      <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      <path d="m6.134 14.768.866-.5 2 3.464" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      <g className="qi-coin-flip">
        <circle cx="16" cy="8" r="6" pathLength={1} className="qi-draw" style={v({ k: 0 })} vectorEffect="non-scaling-stroke" />
        <path d="M15 6h1v4" pathLength={1} className="qi-draw" style={v({ k: 1 })} vectorEffect="non-scaling-stroke" />
      </g>
    </Svg>
  );
}

/** HeartPulse: the heart and its trace draw, then the heart beats twice as a pulse runs through. */
export function HeartPulseIcon(props: IconProps) {
  const pulse = "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27";
  return (
    <Svg {...props} className={cn("qi-heart", props.className)}>
      <g className="qi-beat">
        <path
          d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
          pathLength={1}
          className="qi-draw"
          style={v({ k: 0 })}
        />
        <path d={pulse} pathLength={1} className="qi-draw" style={v({ k: 2 })} />
        <path d={pulse} pathLength={1} className="qi-runner" style={v({ dash: "0.2 3", cycle: "1.6s" })} />
      </g>
    </Svg>
  );
}

/** GraduationCap: the cap draws, then is tossed and lands. */
export function GraduationCapIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-grad", props.className)}>
      <g className="qi-toss">
        <path
          d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
          pathLength={1}
          className="qi-draw"
          style={v({ k: 0 })}
        />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
        <path d="M22 10v6" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      </g>
    </Svg>
  );
}

/** HouseWifi: the house and signal draw, then the signal pulses outward from the dot. */
export function HouseWifiIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-house-wifi", props.className)}>
      <path
        d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        pathLength={1}
        className="qi-draw"
        style={v({ k: 0 })}
      />
      <path d="M12 17h.01" className="qi-seq" style={v({ s: 0, cycle: "1.6s" })} />
      <path d="M9.5 13.866a4 4 0 0 1 5 .01" pathLength={1} className="qi-draw qi-seq" style={v({ k: 2, s: 1, cycle: "1.6s" })} />
      <path d="M7 10.754a8 8 0 0 1 10 0" pathLength={1} className="qi-draw qi-seq" style={v({ k: 3, s: 2, cycle: "1.6s" })} />
    </Svg>
  );
}
