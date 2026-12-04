import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Sprite,
  SpriteMaterial,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
  type Texture,
} from "three";

/**
 * QX-01 in 3D: the system-overview drawing (hero-diagram.tsx) as an exploded isometric stack.
 * Five translucent plates (clients → integration → services → data → cloud) carry wireframe nodes,
 * with DevOps and security rails running up the side. The stack assembles on first show; then
 * web, mobile and desktop each send a request down their lane (brand red) and get a reply back
 * (blueprint blue), and a scan plane sweeps the stack. The camera sways gently and follows the
 * pointer a little.
 *
 * Coordinates reuse the SVG's x positions (so lanes and boxes line up with the 2D sheet) with y
 * as height. Loaded by hero-stage.tsx as soon as the page hydrates, as its own chunk.
 */

const C = {
  surface: "#0a1020",
  navy: "#002868",
  line: "#1a2438",
  lineStrong: "#2a3753",
  blueprint: "#5b79b8",
  fg: "#e8ecf4",
  muted: "#9aa6bd",
  subtle: "#7f8ba4",
  brand: "#f5506a",
  loop: "#9fb4de",
} as const;

const L = 76; // height between layers
const NH = 22; // node height
const ND = 56; // node depth
const PLATE = { x0: 16, x1: 448, depth: 128, t: 3 };
const LEVEL = { clients: 4, api: 3, services: 2, data: 1, cloud: 0 } as const;
const PERIOD = 7200; // one full loop of requests + scan, ms
const INTRO = 2000;
/** Draw order for transparent layers. Faces don't write depth, so order decides what covers what:
 *  plates sit under everything, then node/rail faces, then labels, then the glowing traces. */
const ORDER = { plate: 0, face: 1, label: 2, glow: 3 } as const;

type Level = keyof typeof LEVEL;
type NodeSpec = { x: number; w: number; label?: string; sub?: string };
type Hot = {
  box: { x0: number; x1: number; y0: number; y1: number };
  edges: LineBasicMaterial;
  face: MeshBasicMaterial;
  heat: number;
  tint: Color;
};

const NODES: Record<Level, NodeSpec[]> = {
  clients: [
    { x: 24, w: 128, label: "WEB", sub: "REACT · NEXT.JS" },
    { x: 168, w: 128, label: "MOBILE", sub: "REACT NATIVE" },
    { x: 312, w: 128, label: "DESKTOP", sub: "ELECTRON" },
  ],
  api: [{ x: 24, w: 416, label: "API · SYSTEM INTEGRATION" }],
  services: ["NODE.JS", "PYTHON", "GO", "JAVA"].map((label, i) => ({
    x: 24 + i * 108,
    w: 92,
    label,
  })),
  data: ["POSTGRESQL", "MONGODB", "REDIS"].map((label, i) => ({
    x: 24 + i * 144,
    w: 128,
    label,
  })),
  cloud: [
    { x: 24, w: 139, label: "AWS" },
    { x: 163, w: 138, label: "AZURE" },
    { x: 301, w: 139, label: "GCP" },
  ],
};
const LAYER_LABEL: Record<Level, string> = {
  clients: "01 CLIENTS",
  api: "02 INTEGRATION",
  services: "03 SERVICES",
  data: "04 DATA",
  cloud: "05 CLOUD",
};
const RAILS = [
  { x: 464, label: "DEVOPS · CI/CD · INFRASTRUCTURE AS CODE" },
  { x: 520, label: "SECURITY · ZERO TRUST · ENCRYPTION" },
];

const y = (level: Level) => LEVEL[level] * L;
const mid = (y("data") + NH + y("services") - PLATE.t) / 2; // where service→data wires jog sideways
/** Request lanes, as (x, height) points in the SVG's x coordinates: client → API → service → data → cloud. */
const LANES: [number, number][][] = [
  [88, 70, 88],
  [232, 178, 232],
  [376, 394, 376],
].map(([client, service, data]) => [
  [client, y("clients") + NH / 2],
  [client, y("api") + NH / 2],
  [service, y("api") + NH / 2],
  [service, y("services") + NH / 2],
  [service, mid],
  [data, mid],
  [data, y("data") + NH / 2],
  [data, y("cloud") + NH / 2],
]);

const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export type HeroScene = {
  dispose: () => void;
  /** 1 = the default framing; above 1 moves the camera in. */
  setZoom: (zoom: number) => void;
  /** Back to the default angle and zoom. */
  resetView: () => void;
};

export function mountHeroScene(
  host: HTMLElement,
  {
    onReady,
    onLost,
    onInteract,
    force = false,
    still = false,
  }: {
    onReady: () => void;
    onLost: () => void;
    /** Called once the visitor orbits the model via drag. */
    onInteract?: () => void;
    force?: boolean;
    /** Reduced motion: one assembled frame, no animation, re-rendered only on resize. */
    still?: boolean;
  },
): HeroScene {
  // failIfMajorPerformanceCaveat: no software rendering (hero-stage.tsx also screens for it first).
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: !force,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.heroCanvas = "";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 10, 4000);
  const textures: Texture[] = [];
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const mono =
    getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() ||
    "ui-monospace, monospace";

  /** A text label as a plane `size` world units tall, anchored at its left, centre or right edge. */
  const text = (value: string, size: number, color: string, align: "left" | "center" | "right" = "center") => {
    const PX = 8; // texture pixels per world unit
    const pad = 4;
    const font = `500 ${size * PX}px ${mono}`;
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d")!;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(value).width) + pad * 2;
    const h = Math.ceil(size * PX * 1.5);
    c.width = w;
    c.height = h;
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.fillText(value, pad, h / 2 + 1);
    const map = new CanvasTexture(c);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = maxAniso;
    textures.push(map);
    renderer.initTexture(map); // upload now, inside its build step, not all at once in the first frame
    const geo = new PlaneGeometry(w / PX, h / PX);
    geo.translate(align === "left" ? w / PX / 2 : align === "right" ? -w / PX / 2 : 0, 0, 0);
    const mesh = new Mesh(geo, new MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    mesh.renderOrder = ORDER.label;
    return mesh;
  };

  const edgesOf = (geo: BufferGeometry, color: string, opacity = 1) =>
    new LineSegments(new EdgesGeometry(geo), new LineBasicMaterial({ color, transparent: opacity < 1, opacity }));

  /** A translucent box with outlined edges, both placed at the box's centre. three.js sorts transparent
   *  objects by their position, so shifting the geometry instead would draw labels under their faces. */
  const box = (
    w: number,
    h: number,
    d: number,
    at: [number, number, number],
    face: MeshBasicMaterial,
    edge: string,
    { edgeOpacity = 1, order = ORDER.face }: { edgeOpacity?: number; order?: number } = {},
  ) => {
    const geo = new BoxGeometry(w, h, d);
    const mesh = new Mesh(geo, face);
    const edges = edgesOf(geo, edge, edgeOpacity);
    mesh.position.set(...at);
    mesh.renderOrder = order;
    edges.position.set(...at);
    return { mesh, edges, edgeMat: edges.material as LineBasicMaterial };
  };

  // Everything hangs off `model`, centred on the drawing (height 0…4L+NH).
  const model = new Group();
  model.position.set(-250, -(2 * L + NH / 2), 0); // stack + rails span x -60…560 with the layer tags
  scene.add(model);

  // Ground grid under the stack.
  {
    const pts: number[] = [];
    for (let i = -10; i <= 10; i++) {
      pts.push(-120, -40, i * 24, 720, -40, i * 24);
    }
    for (let x = -120; x <= 720; x += 24) pts.push(x, -40, -240, x, -40, 240);
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pts, 3));
    model.add(
      new LineSegments(
        g,
        new LineBasicMaterial({
          color: C.line,
          transparent: true,
          opacity: 0.55,
        }),
      ),
    );
  }

  // The scene is built in steps (one per level, then rails/wires, then lanes) with a yield between
  // each, so building it is several short tasks rather than one long one. See the start-up below.
  const steps: (() => void)[] = [];

  // Levels: plate + grid + nodes + labels, one group each so the intro can assemble them.
  const hot: Hot[] = [];
  const plates: { level: number; edges: LineBasicMaterial }[] = [];
  const levels: { group: Group; level: number }[] = [];
  (Object.keys(NODES) as Level[]).forEach((key) =>
    steps.push(() => {
      const level = LEVEL[key];
      const group = new Group();
      group.position.y = y(key);
      model.add(group);
      levels.push({ group, level });

      const plate = box(
        PLATE.x1 - PLATE.x0,
        PLATE.t,
        PLATE.depth,
        [(PLATE.x0 + PLATE.x1) / 2, -PLATE.t / 2, 0],
        new MeshBasicMaterial({
          color: C.surface,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        }),
        C.lineStrong,
        { order: ORDER.plate },
      );
      group.add(plate.mesh, plate.edges);
      plates.push({ level, edges: plate.edgeMat });

      const grid: number[] = [];
      for (let x = PLATE.x0 + 24; x < PLATE.x1; x += 24) grid.push(x, 0.2, -PLATE.depth / 2, x, 0.2, PLATE.depth / 2);
      for (let z = -PLATE.depth / 2 + 32; z < PLATE.depth / 2; z += 32) grid.push(PLATE.x0, 0.2, z, PLATE.x1, 0.2, z);
      const gridGeo = new BufferGeometry();
      gridGeo.setAttribute("position", new Float32BufferAttribute(grid, 3));
      group.add(
        new LineSegments(
          gridGeo,
          new LineBasicMaterial({
            color: C.line,
            transparent: true,
            opacity: 0.9,
          }),
        ),
      );

      for (const n of NODES[key]) {
        const face = new MeshBasicMaterial({
          color: C.surface,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
        });
        const node = box(n.w, NH, ND, [n.x + n.w / 2, NH / 2, 0], face, C.blueprint);
        group.add(node.mesh, node.edges);
        hot.push({
          box: { x0: n.x, x1: n.x + n.w, y0: y(key), y1: y(key) + NH },
          edges: node.edgeMat,
          face,
          heat: 0,
          tint: new Color(C.brand),
        });
        if (n.label) {
          const name = text(n.label, 9, n.sub ? C.fg : C.muted);
          name.position.set(n.x + n.w / 2, NH / 2 + (n.sub ? 3.8 : 0), ND / 2 + 0.6);
          group.add(name);
        }
        if (n.sub) {
          const sub = text(n.sub, 6.4, C.subtle);
          sub.position.set(n.x + n.w / 2, NH / 2 - 5.2, ND / 2 + 0.6);
          group.add(sub);
        }
      }

      // Layer tag left of the plate, level with its nodes' fronts, like the SVG's row labels.
      const tag = text(LAYER_LABEL[key], 8, C.subtle, "right");
      tag.position.set(PLATE.x0 - 8, NH / 2, ND / 2);
      group.add(tag);
    }),
  );

  // Rails, wires and taps fade in once the stack has assembled.
  const late: {
    obj: Object3D;
    mat: LineBasicMaterial | MeshBasicMaterial | LineDashedMaterial;
    to: number;
  }[] = [];
  const top = y("clients") + NH;
  steps.push(() => {
    RAILS.forEach((rail) => {
      const face = new MeshBasicMaterial({
        color: C.surface,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const r = box(40, top + PLATE.t, ND, [rail.x + 20, (top - PLATE.t) / 2, 0], face, C.blueprint, {
        edgeOpacity: 0.999,
      });
      model.add(r.mesh, r.edges);
      late.push({ obj: r.mesh, mat: face, to: 0.7 }, { obj: r.edges, mat: r.edgeMat, to: 0.9 });
      const label = text(rail.label, 7.4, C.muted);
      label.rotation.z = Math.PI / 2;
      label.position.set(rail.x + 20, top / 2, ND / 2 + 0.6);
      (label.material as MeshBasicMaterial).opacity = 0;
      model.add(label);
      late.push({
        obj: label,
        mat: label.material as MeshBasicMaterial,
        to: 1,
      });
    });
    {
      const taps: number[] = [];
      for (const key of Object.keys(LEVEL) as Level[]) {
        const h = y(key) + NH / 2;
        taps.push(PLATE.x1 - 8, h, 0, 464, h, 0, 504, h, 0, 520, h, 0);
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(taps, 3));
      const seg = new LineSegments(
        g,
        new LineDashedMaterial({
          color: C.blueprint,
          dashSize: 3,
          gapSize: 3,
          transparent: true,
          opacity: 0,
        }),
      );
      seg.computeLineDistances();
      model.add(seg);
      late.push({ obj: seg, mat: seg.material as LineDashedMaterial, to: 0.8 });

      const wires: number[] = [];
      const v = (x: number, from: Level, to: Level) => wires.push(x, y(from) - PLATE.t, 0, x, y(to) + NH, 0);
      [88, 232, 376].forEach((x) => v(x, "clients", "api"));
      [70, 178, 286, 394].forEach((x) => v(x, "api", "services"));
      [88, 232, 376].forEach((x) => v(x, "data", "cloud"));
      [
        [70, 88],
        [178, 232],
        [286, 376],
        [394, 376],
      ].forEach(([s, d]) => {
        wires.push(s, y("services") - PLATE.t, 0, s, mid, 0, s, mid, 0, d, mid, 0, d, mid, 0, d, y("data") + NH, 0);
      });
      const wg = new BufferGeometry();
      wg.setAttribute("position", new Float32BufferAttribute(wires, 3));
      const wireLines = new LineSegments(
        wg,
        new LineBasicMaterial({
          color: C.blueprint,
          transparent: true,
          opacity: 0,
        }),
      );
      model.add(wireLines);
      late.push({
        obj: wireLines,
        mat: wireLines.material as LineBasicMaterial,
        to: 0.65,
      });
    }
  });

  // Request/reply traces: one dense line per lane with a normalised distance attribute, lit by a shader.
  const glowTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    textures.push(t);
    return t;
  })();

  const traceShader = (color: string, reverse: boolean) =>
    new ShaderMaterial({
      uniforms: {
        head: { value: -1 },
        color: { value: new Color(color) },
        fade: { value: 1 },
      },
      vertexShader: `attribute float d; varying float vD;
        void main() { vD = d; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float head; uniform vec3 color; uniform float fade; varying float vD;
        void main() {
          float behind = ${reverse ? "vD - head" : "head - vD"};
          float a = behind < 0.0 ? 0.0 : smoothstep(0.34, 0.0, behind);
          if (a <= 0.001) discard;
          gl_FragColor = vec4(color, a * fade);
        }`,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });

  type Lane = {
    dense: Vector3[];
    dist: number[];
    req: ShaderMaterial;
    rep: ShaderMaterial;
    reqHead: Sprite;
    repHead: Sprite;
  };
  const lanes: Lane[] = [];
  steps.push(() =>
    LANES.forEach((pts) => {
      const dense: Vector3[] = [];
      const dist: number[] = [];
      let total = 0;
      for (let i = 1; i < pts.length; i++) {
        const a = new Vector3(pts[i - 1][0], pts[i - 1][1], 0);
        const b = new Vector3(pts[i][0], pts[i][1], 0);
        const len = a.distanceTo(b);
        const steps = Math.max(1, Math.ceil(len / 2));
        for (let s = i === 1 ? 0 : 1; s <= steps; s++) {
          dense.push(a.clone().lerp(b, s / steps));
          dist.push(total + (len * s) / steps);
        }
        total += len;
      }
      const geo = new BufferGeometry().setFromPoints(dense);
      geo.setAttribute(
        "d",
        new Float32BufferAttribute(
          dist.map((d) => d / total),
          1,
        ),
      );
      const req = traceShader(C.brand, false);
      const rep = traceShader(C.loop, true);
      const lines = [new Line(geo, req), new Line(geo, rep)];
      lines.forEach((l) => (l.renderOrder = ORDER.glow));
      model.add(...lines);
      const head = (color: string, scale: number) => {
        const s = new Sprite(
          new SpriteMaterial({
            map: glowTex,
            color,
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            opacity: 0,
          }),
        );
        s.scale.setScalar(scale);
        s.renderOrder = ORDER.glow;
        model.add(s);
        return s;
      };
      lanes.push({
        dense,
        dist: dist.map((d) => d / total),
        req,
        rep,
        reqHead: head(C.brand, 26),
        repHead: head(C.loop, 22),
      });
    }),
  );
  const at = (lane: Lane, t: number, out: Vector3) => {
    const { dist, dense } = lane;
    let i = 1;
    while (i < dist.length - 1 && dist[i] < t) i++;
    const span = dist[i] - dist[i - 1] || 1;
    return out.copy(dense[i - 1]).lerp(dense[i], clamp01((t - dist[i - 1]) / span));
  };

  // Scan plane sweeping the stack top to bottom.
  const scanGeo = new PlaneGeometry(PLATE.x1 - PLATE.x0 + 16, PLATE.depth + 16);
  scanGeo.rotateX(-Math.PI / 2);
  scanGeo.translate((PLATE.x0 + PLATE.x1) / 2, 0, 0);
  const scanFace = new MeshBasicMaterial({
    color: C.blueprint,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const scan = new Mesh(scanGeo, scanFace);
  scan.renderOrder = ORDER.glow;
  const scanEdges = edgesOf(scanGeo, C.loop, 0.999);
  scan.add(scanEdges);
  model.add(scan);
  const scanEdgeMat = scanEdges.material as LineBasicMaterial;
  scanEdgeMat.opacity = 0;

  // Sizing.
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const f = Math.tan((camera.fov * Math.PI) / 360) * 2;
    distance = Math.max(720 / (f * camera.aspect), 470 / f);
    camera.updateProjectionMatrix();
  };
  let distance = 900;
  const ro = new ResizeObserver(() => {
    resize();
    if (still && started && visible && !raf) raf = requestAnimationFrame(frame); // still: redraw at the new size
  });
  ro.observe(host);
  resize();

  // Pointer parallax, from window-relative position (no layout reads).
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!still) window.addEventListener("pointermove", onPointer, { passive: true });

  // Drag to orbit the model with gentle release inertia, plus the zoom slider. Targets are eased
  // toward in the frame loop (applied at once in still mode, which renders one frame per change).
  const view = { yaw: 0, pitch: 0, zoom: 1, sYaw: 0, sPitch: 0, sZoom: 1 };
  const vel = { yaw: 0, pitch: 0 };
  let swayWeight = 1;
  let lastDragEnd = -Infinity;
  let interacted = false;
  let drag: { id: number; x: number; y: number } | null = null;
  const kick = () => {
    if (started && visible && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || drag) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    vel.yaw = vel.pitch = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.dataset.dragging = "";
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dyaw = -(e.clientX - drag.x) * 0.4;
    const dpitch = (e.clientY - drag.y) * 0.25;
    view.yaw += dyaw;
    // Base pitch is 27°: keep the camera between 5° and 80° above the plates.
    view.pitch = Math.min(53, Math.max(-22, view.pitch + dpitch));
    vel.yaw = vel.yaw * 0.4 + dyaw * 0.6;
    vel.pitch = vel.pitch * 0.4 + dpitch * 0.6;
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (!interacted && (Math.abs(view.yaw) > 1.5 || Math.abs(view.pitch) > 1.5)) {
      interacted = true;
      onInteract?.();
    }
    kick();
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    lastDragEnd = performance.now();
    delete canvas.dataset.dragging;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  // Loop, paused while off-screen.
  let t0 = performance.now();
  let last = t0;
  let started = false;
  let raf = 0;
  let visible = true;
  let readySent = false;
  const p = new Vector3();
  const white = new Color(C.blueprint);
  const navy = new Color(C.navy);
  const surface = new Color(C.surface);
  const plateBase = new Color(C.lineStrong);
  const plateHi = new Color(C.loop);

  const frame = (now: number) => {
    raf = 0;
    if (!readySent) t0 = now; // start the assembly intro cleanly on the first visible frame
    const dt = Math.min(64, Math.max(0, now - last));
    last = now;
    const t = still ? INTRO * 3 : now - t0; // still: fully assembled

    // Intro: levels drop into place top-first, then rails and wires fade in.
    for (const { group, level } of levels) {
      group.visible = t - (4 - level) * 90 >= 0;
      const k = easeOutQuint(clamp01((t - (4 - level) * 90) / INTRO));
      group.position.y = level * L + (1 - k) * (level - 1.2) * 46;
    }
    const lateK = clamp01((t - INTRO * 0.7) / 700);
    for (const { obj, mat, to } of late) {
      mat.opacity = to * lateK;
      obj.visible = lateK > 0;
    }

    // Camera: frame-rate-independent pointer parallax, drag inertia, and calm sway that yields while orbiting.
    const pEase = still ? 1 : 1 - Math.exp(-dt * 0.003);
    pointer.sx += (pointer.x - pointer.sx) * pEase;
    pointer.sy += (pointer.y - pointer.sy) * pEase;
    if (!still && !drag && (Math.abs(vel.yaw) > 0.01 || Math.abs(vel.pitch) > 0.01)) {
      const step = dt / 16.7;
      view.yaw += vel.yaw * step;
      view.pitch = Math.min(53, Math.max(-22, view.pitch + vel.pitch * step));
      const damp = Math.exp(-dt * 0.0065);
      vel.yaw *= damp;
      vel.pitch *= damp;
    }
    const swayTarget = still || drag || now - lastDragEnd < 2200 ? 0 : 1;
    swayWeight += (swayTarget - swayWeight) * (still ? 1 : 1 - Math.exp(-dt * 0.0025));
    const ease = still ? 1 : 1 - Math.pow(1 - 0.2, dt / 16.7);
    view.sYaw += (view.yaw - view.sYaw) * ease;
    view.sPitch += (view.pitch - view.sPitch) * ease;
    view.sZoom += (view.zoom - view.sZoom) * ease;
    const sway = still ? 0 : 6 * swayWeight * Math.sin((t / 12000) * Math.PI * 2);
    const yaw = ((-20 + sway - pointer.sx * 6 + view.sYaw) * Math.PI) / 180;
    const pitch = ((27 + pointer.sy * 3 + view.sPitch) * Math.PI) / 180;
    const dist = distance / view.sZoom;
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * dist,
      Math.sin(pitch) * dist,
      Math.cos(yaw) * Math.cos(pitch) * dist,
    );
    camera.lookAt(0, -6, 0);

    // Requests and replies.
    const heads: { pos: Vector3; color: string }[] = [];
    const loopT = still ? -1 : t - INTRO - 200; // still: no requests or scan
    lanes.forEach((lane, i) => {
      const local = loopT < 0 ? -1 : (loopT - i * 1500 + PERIOD) % PERIOD;
      const reqK = local >= 0 && local < 1500 ? easeInOut(local / 1500) : -1;
      const repK = local >= 1800 && local < 3300 ? 1 - easeInOut((local - 1800) / 1500) : -1;
      const tailFade = local >= 1500 && local < 1800 ? 1 - (local - 1500) / 300 : 1;
      lane.req.uniforms.head.value = reqK >= 0 ? reqK : local >= 1500 && local < 1800 ? 1 : -1;
      lane.req.uniforms.fade.value = tailFade;
      lane.rep.uniforms.head.value = repK >= 0 ? repK : 2;
      (lane.reqHead.material as SpriteMaterial).opacity = reqK >= 0 ? 1 : 0;
      (lane.repHead.material as SpriteMaterial).opacity = repK >= 0 ? 0.9 : 0;
      if (reqK >= 0) {
        at(lane, reqK, p);
        lane.reqHead.position.copy(p);
        heads.push({ pos: lane.reqHead.position, color: C.brand });
      }
      if (repK >= 0) {
        at(lane, repK, p);
        lane.repHead.position.copy(p);
        heads.push({ pos: lane.repHead.position, color: C.loop });
      }
    });

    // Nodes light up as a request or reply passes through.
    for (const n of hot) {
      let target = 0;
      for (const h of heads) {
        if (h.pos.x >= n.box.x0 - 2 && h.pos.x <= n.box.x1 + 2 && h.pos.y >= n.box.y0 - 2 && h.pos.y <= n.box.y1 + 2) {
          target = 1;
          n.tint.set(h.color);
        }
      }
      n.heat = Math.max(target, n.heat - dt / 520);
      n.edges.color.copy(white).lerp(n.tint, n.heat);
      n.face.color.copy(surface).lerp(navy, n.heat * 0.85);
    }

    // Scan sweep in the quiet part of the loop.
    const sweep = loopT < 0 ? -1 : ((loopT + PERIOD) % PERIOD) - 4700;
    if (sweep >= 0 && sweep < 2200) {
      const k = sweep / 2200;
      scan.position.y = top + 14 - k * (top + 24);
      const a = Math.sin(k * Math.PI);
      scanFace.opacity = 0.07 * a;
      scanEdgeMat.opacity = 0.75 * a;
    } else {
      scanFace.opacity = 0;
      scanEdgeMat.opacity = 0;
    }
    for (const pl of plates) {
      const near = scanEdgeMat.opacity > 0 ? clamp01(1 - Math.abs(scan.position.y - pl.level * L) / 14) : 0;
      pl.edges.color.copy(plateBase).lerp(plateHi, near * 0.8);
    }

    renderer.render(scene, camera);
    if (!readySent) {
      readySent = true;
      onReady();
    }
    if (visible && !still) raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && started && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });
  io.observe(host);

  const onLostCtx = (e: Event) => {
    e.preventDefault();
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    visible = false;
    onLost();
  };
  canvas.addEventListener("webglcontextlost", onLostCtx);

  // Start-up, spread over several short tasks (Lighthouse "Total Blocking Time"):
  // 1. build the scene step by step, yielding between steps;
  // 2. compile every shader, off the main thread where KHR_parallel_shader_compile is supported;
  // 3. start with each level hidden until the intro reaches it, so geometry uploads to the GPU
  //    over the intro's first frames instead of all in the first one.
  let disposed = false;
  const yieldTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
  void (async () => {
    for (const step of steps) {
      step();
      await yieldTask();
      if (disposed) return;
    }
    await renderer.compileAsync(scene, camera).catch(() => undefined);
    if (disposed) return;
    started = true;
    t0 = last = performance.now();
    if (visible) raf = requestAnimationFrame(frame);
  })();

  return {
    setZoom(zoom) {
      view.zoom = Math.min(4, Math.max(0.5, zoom)); // the slider's range is narrower (hero-stage.tsx)
      kick();
    },
    resetView() {
      view.yaw = view.pitch = 0;
      view.zoom = 1;
      vel.yaw = vel.pitch = 0;
      interacted = false;
      kick();
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("webglcontextlost", onLostCtx);
      scene.traverse((obj: Object3D) => {
        const o = obj as Partial<Mesh>;
        o.geometry?.dispose();
        const m = o.material as Material | Material[] | undefined;
        (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose());
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
