import type { CSSProperties, SVGProps } from "react";
import { LoopGroup } from "./loop-group";

/**
 * A looping "system at work" overlay for a blueprint drawing (home hero, capability drawings).
 * Every element runs the same cycle, placed in it by `--at` (its animation-delay): a scan sweeps the
 * sheet and lights each tap as it passes; then each route's first node sends a packet hop by hop
 * along its wires, every node lighting as the packet arrives, and (by default) the reply hops back.
 * A light beside the sheet title blinks as each route sends and as its reply arrives. The rest of
 * the cycle is quiet. All the loop's CSS is generated from the spec, so timings can't drift.
 *
 * Nothing renders until the page has loaded and gone idle, and it pauses off-screen (LoopGroup);
 * reduced motion removes it. Pure CSS animation otherwise; render it last inside the drawing's <svg>.
 */

export type Box = { x: number; y: number; w: number; h: number };
type Pt = readonly [number, number];
/** A wire a packet can travel, both ways. */
export type Trace = { d: string; back: string; length: number };

const toPath = (pts: readonly Pt[]) => `M${pts.map(([x, y]) => `${x} ${y}`).join(" L")}`;

/** A straight-segment wire through the given points. */
export function trace(...pts: Pt[]): Trace {
  const length = pts.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - pts[i][0], y - pts[i][1]), 0);
  return { d: toPath(pts), back: toPath([...pts].reverse()), length };
}

/** A cubic Bézier wire. */
export function curve(p0: Pt, p1: Pt, p2: Pt, p3: Pt): Trace {
  const point = (t: number): Pt => {
    const u = 1 - t;
    const [a, b, c, e] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]];
  };
  let length = 0;
  let prev = p0;
  for (let i = 1; i <= 48; i++) {
    const p = point(i / 48);
    length += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    prev = p;
  }
  const d = (a: Pt, b: Pt, c: Pt, e: Pt) => `M${a.join(" ")} C${b.join(" ")} ${c.join(" ")} ${e.join(" ")}`;
  return { d: d(p0, p1, p2, p3), back: d(p3, p2, p1, p0), length };
}

export type Route = {
  /** ms into the cycle when the first stop sends. */
  at: number;
  /** Nodes the packet visits, in order. */
  stops: Box[];
  /** The wire between each pair of consecutive stops. */
  traces: Trace[];
  /** Hop the reply back to the first stop (default true). */
  reply?: boolean;
  /** When the packet reaches `stop` (0 = when it sends), a reply-coloured packet runs `trace` to `to`. */
  side?: { stop: number; trace: Trace; to: Box }[];
};

export type LoopSpec = {
  /** Unique per drawing: prefixes the loop's classes, keyframes and ids. */
  id: string;
  /** Cycle length, ms. */
  period: number;
  /** Drawing width, for the scan line. */
  width: number;
  scan: { from: number; to: number };
  /** Dashed connectors that light as the scan passes `y`. */
  taps?: { d: string; y: number }[];
  /** Centre of the light beside the sheet title. */
  light: { x: number; y: number };
  routes: Route[];
  /** Request hop duration for a wire of this length (ms). */
  hop?: (length: number) => number;
};

const LOOP_START = 1000; // after the loop is released; the sheet has long finished plotting by then
const SCAN_DURATION = 1400;
const DWELL = 190; // time a request spends in each node
const TAIL = 18; // packet tail, in drawing units (at most 60% of a short wire)
const PING = { rise: 160, fade: 1120 };
const RIPPLE = 960;
const requestHop = (length: number) => 300 + 4 * length;
const replyHop = (length: number) => 180 + 2.5 * length;

type Tone = "request" | "response";
type Hop = { d: string; length: number; at: number; duration: number; tone: Tone };
type Ping = {
  box: Box;
  at: number;
  tone: Tone;
  ripple: boolean;
  /** Also blink the light beside the sheet title. */
  light: boolean;
};

const tailOf = (length: number) => Math.min(TAIL, length * 0.6) / length;
/** A packet's head reaches the end of its wire after duration ÷ (1 + tail), its tail as a share of the wire. */
const arrival = (start: number, duration: number, length: number) => start + duration / (1 + tailOf(length));

function timeline(spec: LoopSpec) {
  const hopFor = (length: number) => Math.round((spec.hop ?? requestHop)(length));
  const hops: Hop[] = [];
  const pings: Ping[] = [];

  for (const route of spec.routes) {
    const { stops, traces, reply = true } = route;
    const sides = (stop: number, t: number) => {
      for (const side of route.side ?? []) {
        if (side.stop !== stop) continue;
        const start = t + 120;
        const duration = Math.round(replyHop(side.trace.length));
        hops.push({ d: side.trace.d, length: side.trace.length, at: start, duration, tone: "response" });
        pings.push({ box: side.to, at: arrival(start, duration, side.trace.length), tone: "response", ripple: false, light: false });
      }
    };

    let t = route.at;
    pings.push({ box: stops[0], at: t, tone: "request", ripple: false, light: true });
    sides(0, t);
    t += 100;
    traces.forEach((wire, i) => {
      const duration = hopFor(wire.length);
      hops.push({ d: wire.d, length: wire.length, at: t, duration, tone: "request" });
      t = arrival(t, duration, wire.length);
      const last = i === traces.length - 1;
      pings.push({ box: stops[i + 1], at: t, tone: "request", ripple: last, light: last && !reply });
      sides(i + 1, t);
      t += DWELL;
    });
    if (!reply) continue;
    t += 150;
    for (let i = traces.length - 1; i >= 0; i--) {
      const wire = traces[i];
      const duration = Math.round(replyHop(wire.length));
      hops.push({ d: wire.back, length: wire.length, at: t, duration, tone: "response" });
      t = arrival(t, duration, wire.length);
      pings.push({ box: stops[i], at: t, tone: "response", ripple: i === 0, light: i === 0 });
      t += 90;
    }
  }
  return { hops, pings };
}

function loopCss({ id, period, scan }: LoopSpec, hops: Hop[]) {
  const pct = (ms: number) => `${Math.round((ms / period) * 1e5) / 1e3}%`;
  const g = `.${id}-loop`;
  return [
    `${g}{--loop-blue:#9fb4de}`,
    `${g} :is(.${id}-scan,.${id}-hop,.${id}-ping,.${id}-ripple){opacity:0;animation-duration:${period}ms;animation-delay:var(--at);animation-iteration-count:infinite;animation-timing-function:linear}`,
    `.${id}-scan{animation-name:${id}-scan}.${id}-ping{animation-name:${id}-ping}`,
    `.${id}-ripple{animation-name:${id}-ripple;transform-box:fill-box;transform-origin:center}`,
    `.${id}-hop{animation-name:var(--hop)}`,
    `@keyframes ${id}-scan{0%{opacity:0;transform:translateY(${scan.from}px)}${pct(160)}{opacity:1}${pct(SCAN_DURATION - 160)}{opacity:1}${pct(SCAN_DURATION)},100%{opacity:0;transform:translateY(${scan.to}px)}}`,
    `@keyframes ${id}-ping{0%{opacity:0;animation-timing-function:ease-out}${pct(PING.rise)}{opacity:1;animation-timing-function:ease-out}${pct(PING.fade)},100%{opacity:0}}`,
    `@keyframes ${id}-ripple{0%{opacity:0.7;transform:scale(1);animation-timing-function:cubic-bezier(0.22,1,0.36,1)}${pct(RIPPLE)},100%{opacity:0;transform:scale(var(--sx),var(--sy))}}`,
    ...[...new Set(hops.map((hop) => hop.duration))].map(
      (d) =>
        `@keyframes ${id}-hop-${d}{0%{opacity:1;stroke-dashoffset:var(--from)}${pct(d)}{opacity:1;stroke-dashoffset:var(--to)}${pct(d + 20)},100%{opacity:0;stroke-dashoffset:var(--to)}}`,
    ),

    `${g}[data-paused] *{animation-play-state:paused}`,
    `@media (prefers-reduced-motion:reduce){${g}{display:none}${g} *{animation:none!important}}`,
  ].join("");
}

function cue(ms: number, vars: Record<`--${string}`, string | number> = {}) {
  return { "--at": `${Math.round(LOOP_START + ms)}ms`, ...vars } as CSSProperties;
}

const toneColor = (tone: Tone) => (tone === "request" ? "var(--q-brand-hi)" : "var(--loop-blue)");

export function BlueprintLoop({ spec }: { spec: LoopSpec }) {
  const { id, width, scan, light } = spec;
  const { hops, pings } = timeline(spec);
  const scanAt = (y: number) => (SCAN_DURATION * (y - scan.from)) / (scan.to - scan.from);

  return (
    <>
      {/* Outside the loop group, which reduced motion hides */}
      <style>{loopCss(spec, hops)}</style>
      <LoopGroup className={`${id}-loop`}>
        <defs>
          <linearGradient id={`${id}-scan-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--q-blueprint)" stopOpacity={0} />
            <stop offset="1" stopColor="var(--q-blueprint)" stopOpacity={0.16} />
          </linearGradient>
        </defs>

        <g className={`${id}-scan`} style={cue(0)}>
          <rect x={12} y={-32} width={width - 24} height={32} fill={`url(#${id}-scan-fade)`} />
          <line x1={12} y1={0} x2={width - 12} y2={0} stroke="var(--loop-blue)" strokeOpacity={0.6} />
        </g>
        {spec.taps?.map((tap) => (
          <path
            key={tap.d}
            d={tap.d}
            className={`${id}-ping`}
            style={cue(scanAt(tap.y))}
            fill="none"
            stroke="var(--loop-blue)"
            strokeWidth={1.5}
            strokeDasharray="3 4"
          />
        ))}

        {pings.map((ping, i) => (
          <NodePing key={i} id={id} {...ping} />
        ))}
        {hops.map((hop, i) => (
          <Packet key={i} id={id} {...hop} />
        ))}

        {/* Activity light beside the sheet title */}
        <circle cx={light.x} cy={light.y} r={3.5} fill="none" stroke="var(--q-line-strong)" />
        {pings
          .filter((ping) => ping.light)
          .map((ping, i) => (
            <circle key={i} cx={light.x} cy={light.y} r={2.25} className={`${id}-ping`} style={cue(ping.at)} fill={toneColor(ping.tone)} />
          ))}
      </LoopGroup>
    </>
  );
}

function NodePing({ id, box, at, tone, ripple }: Ping & { id: string }) {
  const color = toneColor(tone);
  const rect = { x: box.x, y: box.y, width: box.w, height: box.h, rx: 3 };
  return (
    <>
      <rect {...rect} className={`${id}-ping`} style={cue(at)} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={2} />
      {ripple && (
        <rect
          {...rect}
          className={`${id}-ripple`}
          // Grow ~12 units on every side, whatever the node's shape
          style={cue(at, { "--sx": (box.w + 24) / box.w, "--sy": (box.h + 24) / box.h })}
          fill="none"
          stroke={color}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </>
  );
}

/**
 * A packet travelling one wire: a soft tail, a halo and a bright head. Each layer is a single dash
 * [p − dash, p] on the wire (pathLength 1) whose head p runs 0 → 1 + tail, so the tail drains fully
 * into the next node: its offset animates from `dash` to `dash − 1 − tail`.
 */
function Packet({ id, d, length, at, duration, tone }: Hop & { id: string }) {
  const tail = tailOf(length);
  const color = toneColor(tone);
  const layer = (dash: number, paint: SVGProps<SVGPathElement>) => (
    <path
      d={d}
      pathLength={1}
      fill="none"
      strokeLinecap="round"
      strokeDasharray={`${dash} 3`}
      className={`${id}-hop`}
      style={cue(at, { "--from": dash, "--to": dash - 1 - tail, "--hop": `${id}-hop-${duration}` })}
      {...paint}
    />
  );
  return (
    <g>
      {layer(tail, { stroke: color, strokeWidth: 3, strokeOpacity: 0.5 })}
      {layer(0.0001, { stroke: color, strokeWidth: 10, strokeOpacity: 0.3 })}
      {layer(0.0001, { stroke: "var(--q-fg)", strokeWidth: 4.5 })}
    </g>
  );
}

/**
 * Centre of the title light for a right-aligned sheet label ending at `endX`, set in the mono
 * label face (each glyph plus letter-spacing ≈ 0.68em).
 */
export function lightBefore(text: string, endX: number, baseline: number, size: number) {
  return { x: Math.round(endX - text.length * size * 0.68 - size), y: baseline - size * 0.33 };
}
