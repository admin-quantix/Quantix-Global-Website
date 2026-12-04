import type { CSSProperties } from "react";

/**
 * Primitive SVG parts for blueprint drawings. Server-safe (no hooks). Drawing animation is pure CSS
 * (`.bp-draw` / `.bp-node-rect` + pathLength=1) so diagrams cost no JavaScript; reduced motion disables it.
 */

type Delay = { delay?: number };

const delayStyle = (delay = 0) => ({ animationDelay: `${delay}ms` });

export function Node({
  x,
  y,
  w,
  h,
  label,
  sub,
  active = false,
  delay = 0,
  align = "start",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  sub?: string;
  active?: boolean;
  align?: "start" | "middle";
} & Delay) {
  const tx = align === "middle" ? x + w / 2 : x + 12;
  const hasSub = Boolean(sub);
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={3}
        pathLength={1}
        className="bp-node-rect"
        style={{ "--bp-d": `${delay}ms` } as CSSProperties}
        fill={active ? "var(--q-navy)" : "var(--q-surface-1)"}
        stroke={active ? "var(--q-brand-hi)" : "var(--q-blueprint)"}
        strokeOpacity={active ? 1 : 0.6}
        strokeWidth={1.25}
      />
      {label && (
        <text
          x={tx}
          y={hasSub ? y + h / 2 - 3 : y + h / 2 + 4}
          textAnchor={align}
          className="bp-fade font-mono"
          style={delayStyle(delay + 200)}
          fontSize={11}
          fontWeight={500}
          letterSpacing="0.06em"
          fill={active ? "var(--q-fg)" : "var(--q-fg-muted)"}
        >
          {label}
        </text>
      )}
      {sub && (
        <text
          x={tx}
          y={y + h / 2 + 12}
          textAnchor={align}
          className="bp-fade font-mono"
          style={delayStyle(delay + 260)}
          fontSize={9.5}
          fill="var(--q-fg-subtle)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function Wire({
  d,
  active = false,
  dashed = false,
  delay = 0,
  marker,
}: { d: string; active?: boolean; dashed?: boolean; marker?: string } & Delay) {
  return (
    <path
      d={d}
      fill="none"
      pathLength={dashed ? undefined : 1}
      className={dashed ? "bp-fade" : "bp-draw"}
      style={delayStyle(delay)}
      stroke={active ? "var(--q-brand-hi)" : "var(--q-blueprint)"}
      strokeOpacity={active ? 1 : 0.55}
      strokeWidth={active ? 1.5 : 1.25}
      strokeDasharray={dashed ? "3 4" : undefined}
      markerEnd={marker ? `url(#${marker})` : undefined}
    />
  );
}

export function Dot({
  cx,
  cy,
  active = false,
  delay = 0,
}: { cx: number; cy: number; active?: boolean } & Delay) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={active ? 3 : 2.25}
      className={active ? "bp-pulse" : "bp-fade"}
      style={delayStyle(delay)}
      fill={active ? "var(--q-brand-hi)" : "var(--q-blueprint)"}
    />
  );
}

export function Label({
  x,
  y,
  children,
  anchor = "start",
  tone = "subtle",
  size = 10,
  delay = 0,
  rotate,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  tone?: "subtle" | "muted" | "brand";
  size?: number;
  rotate?: number;
} & Delay) {
  const fill = tone === "brand" ? "var(--q-brand-hi)" : tone === "muted" ? "var(--q-fg-muted)" : "var(--q-fg-subtle)";
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className="bp-fade font-mono"
      style={delayStyle(delay)}
      fontSize={size}
      letterSpacing="0.08em"
      fill={fill}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

/** Corner registration marks, like a drawing sheet. */
export function Crosshairs({ w, h, inset = 10 }: { w: number; h: number; inset?: number }) {
  const pts = [
    [inset, inset],
    [w - inset, inset],
    [inset, h - inset],
    [w - inset, h - inset],
  ];
  return (
    <g stroke="var(--q-line-strong)" strokeWidth={1}>
      {pts.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
          <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
        </g>
      ))}
    </g>
  );
}

export function ArrowMarker({ id, active = false }: { id: string; active?: boolean }) {
  return (
    <marker id={id} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
      <path d="M0 0 L8 4 L0 8 z" fill={active ? "var(--q-brand-hi)" : "var(--q-blueprint)"} />
    </marker>
  );
}
