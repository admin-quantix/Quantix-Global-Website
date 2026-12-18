import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { type IconProps, Svg } from "./practice-icons";

/**
 * Animated versions of the Lucide icons on the Contact page's detail cards (Mail, Phone, MapPin,
 * Clock). Identical to Lucide at rest; animated in pure CSS (globals.css, "More card icons") while the
 * card ([data-spotlight]) is hovered. Hover-capable pointers only; reduced motion gets none. Accent
 * shapes (signal waves, the ripple) are invisible at rest.
 */

const k = (n: number) => ({ "--qi-k": n }) as CSSProperties;

/** Mail: the envelope draws, then its flap opens and closes. */
export function MailIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-mail", props.className)}>
      <rect x="2" y="4" width="20" height="16" rx="2" pathLength={1} className="qi-draw" style={k(0)} />
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" pathLength={1} className="qi-draw qi-flap" style={k(2)} />
    </Svg>
  );
}

/** Phone: the handset draws, then rings: it shakes and signal waves pulse out beside it. */
export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-phone-ring", props.className)}>
      <g className="qi-handset">
        <path
          d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
          pathLength={1}
          className="qi-draw"
          style={k(0)}
        />
      </g>
      {/* The waves are Lucide PhoneCall's. */}
      <path d="M14.05 6A5 5 0 0 1 18 10" className="qi-wave" style={{ "--qi-s": 0 } as CSSProperties} />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" className="qi-wave" style={{ "--qi-s": 1 } as CSSProperties} />
    </Svg>
  );
}

/** MapPin: the pin draws, then drops onto the map with a ripple where it lands. */
export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-map-pin", props.className)}>
      <ellipse cx="12" cy="22.3" rx="4" ry="1" className="qi-ripple" vectorEffect="non-scaling-stroke" />
      <g className="qi-pin">
        <path
          d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
          pathLength={1}
          className="qi-draw"
          style={k(0)}
        />
        <circle cx="12" cy="10" r="3" pathLength={1} className="qi-draw" style={k(2)} />
      </g>
    </Svg>
  );
}

/** Clock: the face and hands draw, then the minute hand sweeps round as the hour hand creeps on. */
export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props} className={cn("qi-clock", props.className)}>
      <circle cx="12" cy="12" r="10" pathLength={1} className="qi-draw" style={k(0)} />
      {/* Lucide: "M12 6v6l4 2", split into the two hands, each drawn from the centre outward. */}
      <path d="M12 12V6" pathLength={1} className="qi-draw qi-minute" style={k(2)} />
      <path d="M12 12l4 2" pathLength={1} className="qi-draw qi-hour" style={k(3)} />
    </Svg>
  );
}
