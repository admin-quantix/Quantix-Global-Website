import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide "business" icons used on cards across the site (Layers, Lock,
 * ChartLine, Activity, PiggyBank, TrendingUp, Target, Zap, Lightbulb, Handshake, Trophy). Identical to
 * Lucide at rest; animated in pure CSS (globals.css, "More card icons") while the card
 * ([data-spotlight]) is hovered. Hover-capable pointers only; reduced motion gets none. Paths Lucide
 * draws in an awkward direction are reversed so they draw sensibly; they look the same at rest.
 * Accent shapes (red runners, rays, coins, stars) are invisible at rest.
 */

type Vars = { k?: number; s?: number; cycle?: string; delay?: string; dash?: string };
const v = ({ k, s, cycle, delay, dash }: Vars) =>
  ({ "--qi-k": k, "--qi-s": s, "--qi-cycle": cycle, "--qi-delay": delay, "--qi-dash": dash }) as CSSProperties;

/** Layers: the layers draw, then float up in a wave, top first. */
export function LayersIcon(props: IconProps) {
  const layers = [
    "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
    "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
    "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
  ];
  return (
    <Svg {...props} className={cn("qi-layers", props.className)}>
      {layers.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-draw qi-layer" style={v({ k: n })} />
      ))}
    </Svg>
  );
}

/** Lock: the body and shackle draw, then the shackle lifts open and snaps shut. */
export function LockIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-lock", props.className)}>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" pathLength={1} className="qi-draw qi-lock-body" style={v({ k: 0 })} />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" pathLength={1} className="qi-draw qi-shackle" style={v({ k: 1 })} />
    </Svg>
  );
}

/** ChartLine: the axes and trend draw, then a pulse keeps running along the trend. */
export function ChartLineIcon(props: IconProps) {
  // Lucide: "m19 9-5 5-4-4-3 3", reversed to run left to right.
  const trend = "M7 13l3-3 4 4 5-5";
  return (
    <Svg {...props} className={cn("qi-chart-line", props.className)}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d={trend} pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      <path d={trend} pathLength={1} className="qi-runner" style={v({ dash: "0.3 3" })} />
    </Svg>
  );
}

/** Activity: the trace draws, then a pulse keeps running across it, like a heart monitor. */
export function ActivityIcon(props: IconProps) {
  // Lucide's trace runs right to left; reversed here so the pulse travels left to right.
  const trace =
    "M2 12h2.49a2 2 0 0 0 1.92-1.46l2.35-8.36a.25.25 0 0 1 .48 0l5.52 19.64a.25.25 0 0 0 .48 0l2.35-8.36a2 2 0 0 1 1.93-1.46H22";
  return (
    <Svg {...props} className={cn("qi-activity", props.className)}>
      <path d={trace} pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d={trace} pathLength={1} className="qi-runner" style={v({ dash: "0.12 3", cycle: "1.6s" })} />
    </Svg>
  );
}

/** PiggyBank: the pig draws, then a coin drops into it and it dips under the weight. */
export function PiggyBankIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-piggy", props.className)}>
      <circle cx="12.7" cy="2.3" r="1.3" className="qi-coin" />
      <g className="qi-pig">
        <path
          d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"
          pathLength={1}
          className="qi-draw qi-pig-body"
          style={v({ k: 0 })}
        />
        <path d="M16 10h.01" />
        <path d="M2 8v1a2 2 0 0 0 2 2h1" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      </g>
    </Svg>
  );
}

/** TrendingUp: the line climbs, the arrowhead draws, then a pulse runs up the line and the
 *  arrowhead nudges forward as it arrives. */
export function TrendingUpIcon(props: IconProps) {
  // Lucide: "m22 7-8.5 8.5-5-5L2 17", reversed to climb left to right.
  const line = "M2 17l6.5-6.5 5 5L22 7";
  return (
    <Svg {...props} className={cn("qi-trending", props.className)}>
      <path d={line} pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d="M16 7h6v6" pathLength={1} className="qi-draw qi-arrowhead" style={v({ k: 3 })} />
      <path d={line} pathLength={1} className="qi-runner" style={v({ dash: "0.22 3" })} />
    </Svg>
  );
}

/** Target: the rings draw, then light inward one after another and the bullseye pops. */
export function TargetIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-target", props.className)}>
      <circle cx="12" cy="12" r="10" pathLength={1} className="qi-draw qi-seq" style={v({ k: 0 })} />
      <circle cx="12" cy="12" r="6" pathLength={1} className="qi-draw qi-seq" style={v({ k: 1 })} />
      <circle cx="12" cy="12" r="2" pathLength={1} className="qi-draw qi-seq qi-bullseye" style={v({ k: 2 })} />
    </Svg>
  );
}

/** Zap: the bolt draws, then flickers while a charge circles its outline. */
export function ZapIcon(props: IconProps) {
  const bolt =
    "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z";
  return (
    <Svg {...props} className={cn("qi-zap", props.className)}>
      <path d={bolt} pathLength={1} className="qi-draw qi-bolt" style={v({ k: 0 })} />
      <path d={bolt} pathLength={1} className="qi-scan" />
    </Svg>
  );
}

/** Lightbulb: the bulb and base draw, then the bulb lights and rays pulse out from it. */
export function LightbulbIcon(props: IconProps) {
  const rays = ["M3.6 8H2", "M5.6 2.6 4.5 1.5", "M18.4 2.6l1.1-1.1", "M20.4 8H22"];
  return (
    <Svg {...props} className={cn("qi-lightbulb", props.className)}>
      <path
        d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
        pathLength={1}
        className="qi-draw qi-bulb"
        style={v({ k: 0 })}
      />
      <path d="M9 18h6" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      <path d="M10 22h4" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      {rays.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-ray" style={v({ s: n % 2 })} />
      ))}
    </Svg>
  );
}

/** Handshake: the hands draw, then shake. */
export function HandshakeIcon(props: IconProps) {
  const parts = [
    "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
    "M3 4h8",
    "m21 3 1 11h-2",
    "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    "m11 17 2 2a1 1 0 1 0 3-3",
  ];
  return (
    <Svg {...props} className={cn("qi-handshake", props.className)}>
      <g className="qi-shake">
        {parts.map((d, n) => (
          <path key={d} d={d} pathLength={1} className="qi-draw" style={v({ k: Math.min(n, 3) })} />
        ))}
      </g>
    </Svg>
  );
}

/** Trophy: the trophy builds up from its base, then a star shines in the cup and a glint runs
 *  round it. */
export function TrophyIcon(props: IconProps) {
  const cup = "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z";
  return (
    <Svg {...props} className={cn("qi-trophy", props.className)}>
      <path d="M4 22h16" pathLength={1} className="qi-draw" style={v({ k: 0 })} />
      <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      <path d={cup} pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" pathLength={1} className="qi-draw" style={v({ k: 3 })} />
      <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" pathLength={1} className="qi-draw" style={v({ k: 3 })} />
      <path d="M12 5.4v3.2M10.4 7h3.2" className="qi-star" />
      <path d={cup} pathLength={1} className="qi-runner" style={v({ dash: "0.14 3", cycle: "2.2s", delay: "900ms" })} />
    </Svg>
  );
}
