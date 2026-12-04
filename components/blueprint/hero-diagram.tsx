import { company } from "@/content/company";
import { type Box, BlueprintLoop, type LoopSpec, trace } from "./blueprint-loop";
import { Crosshairs, Label, Node, Wire } from "./svg-kit";

/**
 * QX-01 "Capability map": an illustration (not a client's architecture) of the layers Quantix works across, labelled with technologies from the
 * live site's service pages. The sheet plots itself once, then loops (`LOOP`, below): web, mobile and
 * desktop each send a request through the stack and get a reply.
 */
const W = 584;
const H = 560;
const ROW = { clients: 64, api: 156, services: 236, data: 328, cloud: 420 } as const;
/** Where the layers tap into the DevOps and security rails. */
const RAIL_TAPS = [90, 176, 262, 354, 444];

const BOX = {
  web: { x: 24, y: ROW.clients, w: 128, h: 52 },
  mobile: { x: 168, y: ROW.clients, w: 128, h: 52 },
  desktop: { x: 312, y: ROW.clients, w: 128, h: 52 },
  api: { x: 24, y: ROW.api, w: 416, h: 40 },
  node: { x: 24, y: ROW.services, w: 92, h: 52 },
  python: { x: 132, y: ROW.services, w: 92, h: 52 },
  java: { x: 348, y: ROW.services, w: 92, h: 52 },
  postgres: { x: 24, y: ROW.data, w: 128, h: 52 },
  mongodb: { x: 168, y: ROW.data, w: 128, h: 52 },
  redis: { x: 312, y: ROW.data, w: 128, h: 52 },
  aws: { x: 24, y: ROW.cloud, w: 139, h: 48 },
  azure: { x: 163, y: ROW.cloud, w: 138, h: 48 },
  gcp: { x: 301, y: ROW.cloud, w: 139, h: 48 },
} satisfies Record<string, Box>;

export function HeroDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-labelledby="qx01-title qx01-desc"
    >
      <title id="qx01-title">Capability map (illustration)</title>
      <desc id="qx01-desc">
        An illustration of the layers and technologies Quantix works across, not the architecture of a specific
        system: web, mobile and desktop clients connect through an integration and API layer to services built
        with Node.js, Python, Go and Java, backed by PostgreSQL, MongoDB and Redis, running on AWS, Azure and
        Google Cloud, with DevOps and security spanning every layer. Each project&apos;s architecture is designed for
        its own requirements.
      </desc>

      {/* Sheet frame + ruler */}
      <rect x={0.5} y={0.5} width={W - 1} height={H - 1} fill="var(--q-bg)" stroke="var(--q-line-strong)" />
      <g stroke="var(--q-line-strong)">
        {Array.from({ length: 24 }, (_, i) => 24 + i * 24).map((x, i) => (
          <line key={x} x1={x} y1={0.5} x2={x} y2={i % 4 === 0 ? 9 : 5} />
        ))}
      </g>
      <Crosshairs w={W} h={H} />
      <Label x={24} y={34} tone="muted">QX-01 · CAPABILITY MAP</Label>
      <Label x={W - 24} y={34} anchor="end">NOT TO SCALE</Label>

      {/* The 2D drawing: hidden by default (the 3D scene draws here instead); shown only when the 3D fails or without JS. See hero-stage.tsx. */}
      <g data-hero-plot>
        {/* 01 Clients */}
        <Label x={24} y={ROW.clients - 8} delay={0}>01 CLIENTS</Label>
        <Node {...BOX.web} label="WEB" sub="React · Next.js" delay={0} />
        <Node {...BOX.mobile} label="MOBILE" sub="React Native" delay={80} />
        <Node {...BOX.desktop} label="DESKTOP" sub="Electron" delay={160} />

        {/* 02 Integration */}
        <Label x={24} y={ROW.api - 8} delay={200}>02 INTEGRATION</Label>
        <Node {...BOX.api} label="API · SYSTEM INTEGRATION" align="middle" delay={240} />

        {/* 03 Services */}
        <Label x={24} y={ROW.services - 8} delay={360}>03 SERVICES</Label>
        {["NODE.JS", "PYTHON", "GO", "JAVA"].map((name, i) => (
          <Node key={name} x={24 + i * 108} y={ROW.services} w={92} h={52} label={name} delay={400 + i * 60} />
        ))}

        {/* 04 Data */}
        <Label x={24} y={ROW.data - 8} delay={560}>04 DATA</Label>
        {["POSTGRESQL", "MONGODB", "REDIS"].map((name, i) => (
          <Node key={name} x={24 + i * 144} y={ROW.data} w={128} h={52} label={name} delay={600 + i * 60} />
        ))}

        {/* 05 Cloud */}
        <Label x={24} y={ROW.cloud - 8} delay={720}>05 CLOUD</Label>
        <Node x={24} y={ROW.cloud} w={416} h={48} delay={760} />
        <g className="bp-fade" style={{ animationDelay: "820ms" }} stroke="var(--q-blueprint)" strokeOpacity={0.6}>
          <line x1={163} y1={ROW.cloud + 8} x2={163} y2={ROW.cloud + 40} />
          <line x1={301} y1={ROW.cloud + 8} x2={301} y2={ROW.cloud + 40} />
        </g>
        <Label x={93} y={ROW.cloud + 28} anchor="middle" tone="muted" size={11} delay={840}>AWS</Label>
        <Label x={232} y={ROW.cloud + 28} anchor="middle" tone="muted" size={11} delay={860}>AZURE</Label>
        <Label x={370} y={ROW.cloud + 28} anchor="middle" tone="muted" size={11} delay={880}>GCP</Label>

        {/* Rails spanning every layer */}
        {[
          { x: 464, label: "DEVOPS · CI/CD · INFRASTRUCTURE AS CODE" },
          { x: 520, label: "SECURITY · ZERO TRUST · ENCRYPTION" },
        ].map((rail, i) => (
          <g key={rail.x}>
            <Node x={rail.x} y={ROW.clients} w={40} h={ROW.cloud + 48 - ROW.clients} delay={300 + i * 120} />
            <Label x={rail.x + 24} y={ROW.cloud + 36} rotate={-90} tone="muted" delay={500 + i * 120}>
              {rail.label}
            </Label>
          </g>
        ))}
        {RAIL_TAPS.map((y) => (
          <g key={y}>
            <Wire d={`M440 ${y} H464`} dashed delay={900} />
            <Wire d={`M504 ${y} H520`} dashed delay={940} />
          </g>
        ))}

        {/* Wires between layers */}
        {[88, 232, 376].map((x) => (
          <Wire key={`c${x}`} d={`M${x} 116 V156`} delay={700} />
        ))}
        {[70, 178, 286, 394].map((x) => (
          <Wire key={`s${x}`} d={`M${x} 196 V236`} delay={760} />
        ))}
        <Wire d="M70 288 V308 H88 V328" delay={820} />
        <Wire d="M178 288 V308 H232 V328" delay={840} />
        <Wire d="M286 288 V308 H376 V328" delay={860} />
        <Wire d="M394 288 V308 H376" delay={880} />
        {[88, 232, 376].map((x) => (
          <Wire key={`d${x}`} d={`M${x} 380 V420`} delay={900} />
        ))}
      </g>

      {/* Title block */}
      <g className="bp-fade" style={{ animationDelay: "1000ms" }}>
        <rect x={24} y={488} width={536} height={48} fill="none" stroke="var(--q-line-strong)" />
        <line x1={190} y1={488} x2={190} y2={536} stroke="var(--q-line-strong)" />
        <line x1={300} y1={488} x2={300} y2={536} stroke="var(--q-line-strong)" />
        <line x1={410} y1={488} x2={410} y2={536} stroke="var(--q-line-strong)" />
      </g>
      <Label x={36} y={507} size={8.5} delay={1050}>DRAWN BY</Label>
      <Label x={36} y={525} tone="muted" delay={1050}>QUANTIX GLOBAL</Label>
      <Label x={202} y={507} size={8.5} delay={1080}>DWG</Label>
      <Label x={202} y={525} tone="muted" delay={1080}>QX-01</Label>
      <Label x={312} y={507} size={8.5} delay={1110}>REV</Label>
      <Label x={312} y={525} tone="muted" delay={1110}>2026.12</Label>
      <Label x={422} y={507} size={8.5} delay={1140}>LOCATION</Label>
      <Label x={422} y={525} tone="brand" size={9} delay={1140}>{company.coordinates.replace(" · ", " ")}</Label>

      <g data-hero-plot>
        <BlueprintLoop spec={LOOP} />
      </g>
    </svg>
  );
}

/** Web, mobile and desktop, one after another, each send a request down their own lane (client → API →
 * service → data → cloud) and get the reply back. */
const LOOP: LoopSpec = {
  id: "qx01",
  period: 9000,
  width: W,
  scan: { from: 44, to: 476 },
  taps: RAIL_TAPS.map((y) => ({ d: `M440 ${y} H464 M504 ${y} H520`, y })),
  light: { x: 183, y: 30.5 }, // just after "QX-01 · CAPABILITY MAP" (which ends at x ≈ 173)
  routes: [
    {
      at: 1600,
      stops: [BOX.web, BOX.api, BOX.node, BOX.postgres, BOX.aws],
      traces: [
        trace([88, 116], [88, 156]),
        trace([70, 196], [70, 236]),
        trace([70, 288], [70, 308], [88, 308], [88, 328]),
        trace([88, 380], [88, 420]),
      ],
    },
    {
      at: 2000,
      stops: [BOX.mobile, BOX.api, BOX.python, BOX.mongodb, BOX.azure],
      traces: [
        trace([232, 116], [232, 156]),
        trace([178, 196], [178, 236]),
        trace([178, 288], [178, 308], [232, 308], [232, 328]),
        trace([232, 380], [232, 420]),
      ],
    },
    {
      at: 2400,
      stops: [BOX.desktop, BOX.api, BOX.java, BOX.redis, BOX.gcp],
      traces: [
        trace([376, 116], [376, 156]),
        trace([394, 196], [394, 236]),
        trace([394, 288], [394, 308], [376, 308], [376, 328]),
        trace([376, 380], [376, 420]),
      ],
    },
  ],
};
