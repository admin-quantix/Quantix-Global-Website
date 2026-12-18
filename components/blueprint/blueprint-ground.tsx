import { ElectronField } from "@/components/blueprint/electron-field";
import { cn } from "@/lib/utils";

/**
 * The blueprint grid ground (64px module) with electrons travelling its lines. Decorative only: hidden
 * from assistive tech and never interactive. Position it with `className` (defaults to `inset-0`).
 */
export function BlueprintGround({
  className,
  fade = true,
  density,
  flashes,
  hover,
}: {
  className?: string;
  /** Fade the ground out towards the bottom edge. */
  fade?: boolean;
  /** Electrons relative to the default, which is about one per 110,000 px² of ground. */
  density?: number;
  /** Random grid cells briefly light up and fade (home hero only). */
  flashes?: boolean;
  /** The grid cell under the mouse lights up and fades as the pointer moves on (home hero only). */
  hover?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("blueprint-grid pointer-events-none absolute", fade && "mask-fade-b", className ?? "inset-0")}
    >
      <ElectronField density={density} flashes={flashes} hover={hover} />
    </div>
  );
}
