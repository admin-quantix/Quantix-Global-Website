import type { ServiceSlug } from "@/content/services";
import { BlueprintLoop, curve, lightBefore, type LoopSpec, trace } from "./blueprint-loop";
import { ArrowMarker, Crosshairs, Dot, Label, Node, Wire } from "./svg-kit";

/**
 * One architecture drawing per service, each built only from that service's published offerings and
 * process (DESIGN.md §6.1). Each plots itself once, then loops (BlueprintLoop) like the home hero.
 * Re-mount with a new `key` to replay the drawing animation.
 */
const W = 560;
const H = 320;
const SCAN = { from: 14, to: 300 };

const descriptions: Record<ServiceSlug, string> = {
  "custom-software":
    "Web, mobile and desktop clients connect through an API and integration layer to services and a database, with a DevOps pipeline of CI/CD, infrastructure as code, monitoring and security integration.",
  "it-consulting":
    "A repeating consulting cycle: assessment, strategy, implementation and optimization, each feeding a central technology roadmap.",
  "cloud-services":
    "Existing on-premises infrastructure migrates in four steps to AWS, Azure or Google Cloud, inside a security boundary and supported by 24/7 managed services.",
};

const titles = {
  s01: "QX-S01 · APPLICATION ARCHITECTURE",
  s02: "QX-S02 · CONSULTING CYCLE",
  s03: "QX-S03 · MIGRATION TOPOLOGY",
};
/** The title light sits just before the sheet title, bottom right. */
const light = (title: string) => lightBefore(title, W - 20, H - 14, 9);

function Frame({ title }: { title: string }) {
  return (
    <>
      <rect x={0.5} y={0.5} width={W - 1} height={H - 1} fill="var(--q-bg)" stroke="var(--q-line)" />
      <Crosshairs w={W} h={H} inset={8} />
      <Label x={W - 20} y={H - 14} anchor="end" size={9}>
        {title}
      </Label>
    </>
  );
}

/* QX-S01: web, mobile and desktop each call the API, the services and the database and get a reply;
   then a release runs down the DevOps pipeline. */
const S01 = {
  web: { x: 20, y: 24, w: 160, h: 44 },
  mobile: { x: 200, y: 24, w: 160, h: 44 },
  desktop: { x: 380, y: 24, w: 160, h: 44 },
  api: { x: 20, y: 100, w: 520, h: 36 },
  services: { x: 20, y: 168, w: 330, h: 44 },
  database: { x: 370, y: 168, w: 170, h: 44 },
  pipeline: [0, 1, 2, 3].map((i) => ({ x: 20 + i * 134, y: 248, w: 118, h: 36 })),
};
const toDatabase = trace([350, 190], [370, 190]);
const S01_LOOP: LoopSpec = {
  id: "s01",
  period: 8500,
  width: W,
  scan: SCAN,
  light: light(titles.s01),
  routes: [
    { at: 1600, stops: [S01.web, S01.api, S01.services, S01.database], traces: [trace([100, 68], [100, 100]), trace([100, 136], [100, 168]), toDatabase] },
    { at: 2000, stops: [S01.mobile, S01.api, S01.services, S01.database], traces: [trace([280, 68], [280, 100]), trace([300, 136], [300, 168]), toDatabase] },
    { at: 2400, stops: [S01.desktop, S01.api, S01.services, S01.database], traces: [trace([460, 68], [460, 100]), trace([300, 136], [300, 168]), toDatabase] },
    {
      at: 4600,
      reply: false,
      stops: S01.pipeline,
      traces: [0, 1, 2].map((i) => trace([138 + i * 134, 266], [154 + i * 134, 266])),
    },
  ],
};

function CustomSoftware({ p }: { p: string }) {
  return (
    <>
      <Frame title={titles.s01} />
      <Node {...S01.web} label="WEB" sub="PWA · e-commerce" />
      <Node {...S01.mobile} label="MOBILE" sub="iOS · Android" delay={80} />
      <Node {...S01.desktop} label="DESKTOP" sub="Win · macOS · Linux" delay={160} />
      {[100, 280, 460].map((x) => (
        <Wire key={x} d={`M${x} 68 V100`} delay={300} />
      ))}
      <Node {...S01.api} label="API · INTEGRATION SERVICES" align="middle" delay={240} />
      <Wire d="M100 136 V168" delay={420} />
      <Wire d="M300 136 V168" delay={420} />
      <Node {...S01.services} label="SERVICES" sub="microservices · system architecture" delay={360} />
      <Node {...S01.database} label="DATABASE" sub="design · optimization" delay={420} />
      <Wire d="M350 190 H370" delay={520} />
      <Label x={20} y={240} delay={500}>DEVOPS PIPELINE</Label>
      {["CI/CD", "IaC", "MONITORING", "SECURITY"].map((stage, i) => (
        <g key={stage}>
          <Node {...S01.pipeline[i]} label={stage} align="middle" delay={560 + i * 60} />
          {i < 3 && <Wire d={`M${138 + i * 134} 266 H${154 + i * 134}`} delay={700} marker={`${p}-arrow`} />}
        </g>
      ))}
      <BlueprintLoop spec={S01_LOOP} />
    </>
  );
}

/* QX-S02: one pass round the consulting cycle; every step also feeds the roadmap. */
const S02 = {
  assessment: { x: 210, y: 20, w: 140, h: 40 },
  strategy: { x: 400, y: 132, w: 140, h: 40 },
  implementation: { x: 210, y: 252, w: 140, h: 40 },
  optimization: { x: 20, y: 132, w: 140, h: 40 },
  roadmap: { x: 200, y: 118, w: 160, h: 68 },
};
const cycle = [
  curve([350, 40], [470, 40], [470, 96], [470, 132]),
  curve([470, 172], [470, 236], [430, 272], [350, 272]),
  curve([210, 272], [110, 272], [90, 236], [90, 172]),
  curve([90, 132], [90, 76], [130, 40], [210, 40]),
];
const S02_LOOP: LoopSpec = {
  id: "s02",
  period: 7500,
  width: W,
  scan: SCAN,
  light: light(titles.s02),
  hop: (length) => 250 + 2.5 * length,
  routes: [
    {
      at: 1600,
      reply: false,
      stops: [S02.assessment, S02.strategy, S02.implementation, S02.optimization, S02.assessment],
      traces: cycle,
      side: [
        { stop: 0, trace: trace([280, 60], [280, 118]), to: S02.roadmap },
        { stop: 1, trace: trace([400, 152], [360, 152]), to: S02.roadmap },
        { stop: 2, trace: trace([280, 252], [280, 186]), to: S02.roadmap },
        { stop: 3, trace: trace([160, 152], [200, 152]), to: S02.roadmap },
      ],
    },
  ],
};

function ItConsulting({ p }: { p: string }) {
  return (
    <>
      <Frame title={titles.s02} />
      {cycle.map((c, i) => (
        <Wire key={c.d} d={c.d} delay={500 + i * 120} marker={`${p}-arrow`} />
      ))}
      <Node {...S02.assessment} label="ASSESSMENT" align="middle" />
      <Node {...S02.strategy} label="STRATEGY" align="middle" delay={120} />
      <Node {...S02.implementation} label="IMPLEMENTATION" align="middle" delay={240} />
      <Node {...S02.optimization} label="OPTIMIZATION" align="middle" delay={360} />
      <Node {...S02.roadmap} label="ROADMAP" sub="goals → technology" align="middle" delay={180} />
      <Wire d="M280 60 V118" dashed delay={800} />
      <Wire d="M360 152 H400" dashed delay={820} />
      <Wire d="M280 186 V252" dashed delay={840} />
      <Wire d="M160 152 H200" dashed delay={860} />
      <Label x={20} y={24}>DATA-DRIVEN</Label>
      <Label x={20} y={38} tone="muted">EVERY STEP</Label>
      <BlueprintLoop spec={S02_LOOP} />
    </>
  );
}

/* QX-S03: three migrations in turn, on-premises → AWS, Azure, Google Cloud, each acknowledged. */
const S03 = {
  onPremises: { x: 20, y: 56, w: 150, h: 176 },
  aws: { x: 344, y: 52, w: 186, h: 52 },
  azure: { x: 344, y: 116, w: 186, h: 52 },
  gcp: { x: 344, y: 180, w: 186, h: 52 },
};
const migration = trace([170, 144], [322, 144]);
const S03_LOOP: LoopSpec = {
  id: "s03",
  period: 9500,
  width: W,
  scan: SCAN,
  taps: [
    { d: "M95 232 V264", y: 248 },
    { d: "M437 248 V264", y: 256 },
  ],
  light: light(titles.s03),
  routes: [S03.aws, S03.azure, S03.gcp].map((cloud, i) => ({
    at: 1600 + i * 1800,
    stops: [S03.onPremises, cloud],
    traces: [migration],
  })),
};

function CloudServices({ p }: { p: string }) {
  return (
    <>
      <Frame title={titles.s03} />
      <Node {...S03.onPremises} label="ON-PREMISES" sub="existing infrastructure" />
      {[172, 190, 208].map((y, i) => (
        <rect key={y} x={36} y={y} width={118} height={12} rx={2} fill="none" stroke="var(--q-line-strong)" className="bp-fade" style={{ animationDelay: `${200 + i * 60}ms` }} />
      ))}
      <Wire d={migration.d} delay={400} marker={`${p}-arrow`} />
      {["01", "02", "03", "04"].map((n, i) => (
        <g key={n}>
          <Dot cx={190 + i * 38} cy={144} delay={500 + i * 60} />
          <Label x={190 + i * 38} y={132} anchor="middle" size={9} delay={520 + i * 60}>
            {n}
          </Label>
        </g>
      ))}
      <Label x={246} y={166} anchor="middle" size={9} delay={700}>MINIMAL DOWNTIME</Label>

      <rect x={330} y={36} width={214} height={212} rx={4} fill="none" stroke="var(--q-brand-hi)" strokeOpacity={0.5} strokeDasharray="4 5" className="bp-fade" style={{ animationDelay: "300ms" }} />
      <Label x={340} y={28} size={9} tone="brand" delay={320}>SECURITY · IAM · ENCRYPTION</Label>
      <Node {...S03.aws} label="AWS" sub="EC2 · S3 · RDS · Lambda" delay={360} />
      <Node {...S03.azure} label="AZURE" sub="hybrid · enterprise" delay={420} />
      <Node {...S03.gcp} label="GOOGLE CLOUD" sub="AI/ML · BigQuery" delay={480} />

      <Node x={20} y={264} w={524} h={32} label="MANAGED SERVICES · 24/7 MONITORING · COST MANAGEMENT" align="middle" delay={620} />
      <Wire d="M95 232 V264" dashed delay={760} />
      <Wire d="M437 248 V264" dashed delay={760} />
      <BlueprintLoop spec={S03_LOOP} />
    </>
  );
}

export function ServiceDiagram({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const id = `svc-${slug}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-labelledby={`${id}-t ${id}-d`}>
      <title id={`${id}-t`}>Architecture drawing</title>
      <desc id={`${id}-d`}>{descriptions[slug]}</desc>
      <defs>
        <ArrowMarker id={`${id}-arrow`} />
      </defs>
      {slug === "custom-software" && <CustomSoftware p={id} />}
      {slug === "it-consulting" && <ItConsulting p={id} />}
      {slug === "cloud-services" && <CloudServices p={id} />}
    </svg>
  );
}
