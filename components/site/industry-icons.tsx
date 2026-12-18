import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the three Lucide icons on the "Industries" cards (UtensilsCrossed, Landmark,
 * ShoppingCart), drawn like the practice icons: identical to Lucide at rest, animated in pure CSS
 * (globals.css, "Industry icons") while the card ([data-spotlight]) is hovered. Hover-capable
 * pointers only; reduced motion gets none.
 */

const k = (n: number) => ({ "--qi-k": n }) as CSSProperties;

/** F&B: the fork and knife draw in, then clink together twice, flashing red as they touch. */
export function UtensilsCrossedIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-utensils", props.className)}>
      <g className="qi-fork">
        <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" pathLength={1} className="qi-draw" style={k(0)} />
        <path d="m19 5-7 7" pathLength={1} className="qi-draw" style={k(1)} />
        <path d="m2.1 21.8 6.4-6.3" pathLength={1} className="qi-draw" style={k(2)} />
      </g>
      <g className="qi-knife">
        <path
          d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"
          pathLength={1}
          className="qi-draw"
          style={k(1)}
        />
      </g>
    </Svg>
  );
}

/** Finance: the base, roof and columns draw (columns grow upward), then value rises up each column
 *  in turn and the roof lights as it reaches the top. */
export function LandmarkIcon(props: IconProps) {
  const columns = ["M6 18v-7", "M10 18v-7", "M14 18v-7", "M18 18v-7"];
  return (
    <Svg {...props} className={cn("qi-landmark", props.className)}>
      <path d="M3 22h18" pathLength={1} className="qi-draw" style={k(0)} />
      {columns.map((d, n) => (
        <path key={d} d={d} pathLength={1} className="qi-draw" style={k(n + 1)} />
      ))}
      <path
        d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"
        pathLength={1}
        className="qi-draw qi-roof"
        style={k(3)}
      />
      {columns.map((d, n) => (
        <path key={`s${d}`} d={d} pathLength={1} className="qi-rise" style={k(n)} />
      ))}
    </Svg>
  );
}

/** E-commerce: the cart draws in, then an item drops into the basket, the cart dips under it and
 *  the wheels flash. Repeats while hovered. */
export function ShoppingCartIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-cart", props.className)}>
      <rect x="11.2" y="9.9" width="3.2" height="3.2" rx="0.6" className="qi-item" />
      <g className="qi-cart-body">
        <path
          d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"
          pathLength={1}
          className="qi-draw"
          style={k(0)}
        />
        <path
          d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"
          pathLength={1}
          className="qi-draw"
          style={k(1)}
        />
        <circle cx="18" cy="20" r="2" pathLength={1} className="qi-draw qi-wheel" style={k(3)} />
        <circle cx="8" cy="20" r="2" pathLength={1} className="qi-draw qi-wheel" style={k(2)} />
      </g>
    </Svg>
  );
}
