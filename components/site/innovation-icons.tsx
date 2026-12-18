import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide icons on the Innovation Lab cards (FlaskConical, Sparkles, Blocks,
 * Atom). Identical to Lucide at rest; animated in pure CSS (globals.css, "More card icons") while the
 * card ([data-spotlight]) is hovered. Hover-capable pointers only; reduced motion gets none. Accent
 * shapes (bubbles, electrons) are invisible at rest.
 */

type Vars = { k?: number; s?: number; cycle?: string; delay?: string; dash?: string };
const v = ({ k, s, cycle, delay, dash }: Vars) =>
  ({ "--qi-k": k, "--qi-s": s, "--qi-cycle": cycle, "--qi-delay": delay, "--qi-dash": dash }) as CSSProperties;

/** FlaskConical: the flask draws and its liquid lights, then bubbles keep rising up the neck. */
export function FlaskConicalIcon(props: IconProps) {
  const bubbles: [number, number][] = [
    [11, 18],
    [13.2, 18.6],
    [12, 17.2],
  ];
  return (
    <Svg {...props} className={cn("qi-flask", props.className)}>
      <path
        d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"
        pathLength={1}
        className="qi-draw"
        style={v({ k: 0 })}
      />
      <path d="M6.453 15h11.094" pathLength={1} className="qi-draw qi-liquid" style={v({ k: 2 })} />
      <path d="M8.5 2h7" pathLength={1} className="qi-draw" style={v({ k: 1 })} />
      {bubbles.map(([cx, cy], n) => (
        <circle key={n} cx={cx} cy={cy} r="0.8" className="qi-bubble" style={v({ s: n })} />
      ))}
    </Svg>
  );
}

/** Sparkles: the stars draw, then twinkle one after another. */
export function SparklesIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-sparkles", props.className)}>
      <path
        d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
        pathLength={1}
        className="qi-draw qi-twinkle"
        style={v({ k: 0, s: 0 })}
      />
      <g className="qi-twinkle" style={v({ s: 1 })}>
        <path d="M20 2v4" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
        <path d="M22 4h-4" pathLength={1} className="qi-draw" style={v({ k: 2 })} />
      </g>
      <circle cx="4" cy="20" r="2" pathLength={1} className="qi-draw qi-twinkle" style={v({ k: 3, s: 2 })} />
    </Svg>
  );
}

/** Blocks: the stack and the loose block draw, then the loose block lifts away and settles back,
 *  and the stack lights as it lands. */
export function BlocksIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-blocks", props.className)}>
      <path
        d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"
        pathLength={1}
        className="qi-draw qi-stack"
        style={v({ k: 0 })}
      />
      <rect x="14" y="2" width="8" height="8" rx="1" pathLength={1} className="qi-draw qi-loose" style={v({ k: 2 })} />
    </Svg>
  );
}

/** Atom: the nucleus and orbits draw, then electrons keep circling both orbits. */
export function AtomIcon(props: IconProps) {
  const orbits = [
    "M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",
    "M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",
  ];
  return (
    <Svg {...props} className={cn("qi-atom", props.className)}>
      <circle cx="12" cy="12" r="1" className="qi-nucleus" />
      {orbits.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-draw" style={v({ k: n + 1 })} />
      ))}
      {orbits.map((d, n) => (
        <path key={`e${d}`} d={d} pathLength={1} className="qi-electron" style={v({ cycle: n ? "2.2s" : "1.6s" })} />
      ))}
    </Svg>
  );
}
