"use client";

import { useEffect, useRef } from "react";

/**
 * Electrons travelling the blueprint grid: small charges that run along the 1px lines, turn at
 * intersections and leave a short fading trace. Decorative and deliberately quiet. With `flashes`,
 * random grid cells also light up faintly and fade, a few at a time. With `hover`, the cell under the
 * mouse lights up too, pulses gently while the pointer rests on it, and fades out once the pointer
 * moves on, leaving a short trail of lit cells.
 *
 * Geometry must match `@utility blueprint-grid` in globals.css: a 1px line every 64px, shifted -1px,
 * so line k covers [64k - 1, 64k) and its centre is 64k - 0.5.
 *
 * Cost control: started only once the page has loaded and gone idle; each frame clears just the areas it
 * drew last time; paused while off-screen (and by the browser in background tabs); never started under
 * prefers-reduced-motion.
 */

const MODULE = 64;
const FIRST_ROW = 2; // row 1 (y = 63.5) is the fixed header’s bottom edge on heroes: stay off it
const TRAIL = 140; // px of trace behind each electron
const SPEED: [number, number] = [26, 52]; // px per second
const LIFE: [number, number] = [7, 13]; // seconds on the grid before fading out
const FADE_IN = 0.9;
const FADE_OUT = 1.2;
const TURN_CHANCE = 0.3; // at each intersection
const AREA_PER_ELECTRON = 110_000; // px² of ground per electron
const RED_SHARE = 0.18; // brand red stays the 10% accent; most charges are blueprint blue
const TRAIL_ALPHA = 0.55;
const SPRITE = 16; // px, glow diameter
const START_DELAY = 400; // ms after the load event; then wait for an idle period, so boot work goes first
const MAX_DPR = 1.5; // faint 1px traces do not need full retina resolution; saves ~45% of pixels at 2x

type Rgb = [number, number, number];

type Electron = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  speed: number;
  left: number; // px to the next intersection
  corners: number[]; // flat [x, y, ...] turn points, oldest first
  age: number; // negative while waiting to appear
  life: number;
  color: 0 | 1; // 0 blueprint, 1 brand
};

type Tick = {
  x: number;
  y: number;
  age: number;
  color: 0 | 1;
};

const TICK_LIFE = 0.32; // seconds a turn crosshair stays illuminated
const TICK_ARM = 3.5; // px half-length of intersection crosshair

/** A grid cell that briefly lights up and fades (opt-in: `flashes`). Cell (i, j) is the 64px square
 *  whose right and bottom edges are grid lines i and j. */
type Flash = {
  i: number;
  j: number;
  age: number;
  life: number;
  peak: number; // 0–1 scale on FLASH_FILL / FLASH_EDGE
};

const FLASH_LIFE: [number, number] = [1.4, 2.6]; // seconds from dark to lit to dark
const FLASH_GAP: [number, number] = [0.15, 0.45]; // seconds between new flashes (≈6 lit at once on average)
const FLASH_MAX = 10; // lit at once, at most
const FLASH_FILL = 0.16; // peak fill alpha: a soft wash of light, not a block
const FLASH_EDGE = 0.45; // peak alpha of the cell's own grid lines

const HOVER_IN = 0.12; // seconds for the cell under the mouse to light up fully
const HOVER_OUT = 0.9; // seconds to fade once the mouse has moved on
const HOVER_FILL = 0.22; // peak fill alpha: a touch brighter than the random flashes, so it reads as a response
const HOVER_EDGE = 0.6; // peak alpha of the hovered cell's grid lines
const PULSE_PERIOD = 1.6; // seconds per breath while the mouse rests on a cell
const PULSE_DEPTH = 0.45; // how far each breath dims the glow (0 = steady, 1 = fully dark)

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1));
const node = (k: number) => k * MODULE - 0.5;
const index = (v: number) => Math.round((v + 0.5) / MODULE);

function readColor(name: string, fallback: Rgb): Rgb {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function makeSprite([r, g, b]: Rgb, dpr: number) {
  const size = Math.ceil(SPRITE * dpr);
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d")!;
  const c = size / 2;
  const glow = ctx.createRadialGradient(c, c, 0, c, c, c);
  glow.addColorStop(0, "rgba(232, 236, 244, 0.95)");
  glow.addColorStop(0.14, `rgba(${r}, ${g}, ${b}, 0.85)`);
  glow.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.22)`);
  glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

export function ElectronField({
  density = 1,
  flashes = false,
  hover = false,
}: {
  density?: number;
  flashes?: boolean;
  hover?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const palette: Rgb[] = [readColor("--q-blueprint", [91, 121, 184]), readColor("--q-brand-hi", [245, 80, 106])];
    let sprites: HTMLCanvasElement[] = [];

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    const electrons: Electron[] = [];
    const ticks: Tick[] = [];
    const lit: Flash[] = [];
    let nextFlash = rand(0.3, 1.2); // seconds until the next flash
    // Hover glow: cells keyed by i * 4096 + j, each with a 0–1 level that rises while under the mouse
    // and a pulse clock that runs only while it is under the mouse (frozen as it fades, so no jump).
    const hovered = new Map<number, { i: number; j: number; level: number; t: number }>();
    let pointer: { x: number; y: number } | null = null; // last mouse position, in client coordinates

    let raf = 0;
    let last = 0;
    let running = false; // animation loop active
    let visible = false; // canvas intersects the viewport
    let started = false; // page loaded and idle
    let dirty: number[] = []; // flat [x, y, w, h] areas drawn last frame

    const inside = (i: number, j: number) => i >= 1 && i <= cols && j >= FIRST_ROW && j <= rows;

    function spawn(e: Electron, delay: number) {
      // Start in the upper part of the ground: the grid fades out towards the bottom.
      const i = randInt(1, cols);
      const j = randInt(FIRST_ROW, Math.max(FIRST_ROW, Math.ceil(rows * 0.7)));
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].filter(([dx, dy]) => inside(i + dx, j + dy));
      const [dx, dy] = dirs[randInt(0, dirs.length - 1)] ?? [1, 0];
      e.x = node(i);
      e.y = node(j);
      e.dx = dx;
      e.dy = dy;
      e.speed = rand(...SPEED);
      e.left = MODULE;
      e.corners = [e.x, e.y];
      e.age = -delay;
      e.life = rand(...LIFE);
      e.color = Math.random() < RED_SHARE ? 1 : 0;
    }

    function turn(e: Electron) {
      const i = index(e.x);
      const j = index(e.y);
      const canGo = ([dx, dy]: number[]) => inside(i + dx, j + dy);
      const straight = [e.dx, e.dy];
      let next = straight;
      if (Math.random() < TURN_CHANCE || !canGo(straight)) {
        const sides = [
          [e.dy, -e.dx],
          [-e.dy, e.dx],
        ]
          .sort(() => Math.random() - 0.5)
          .filter(canGo);
        if (sides.length) next = sides[0];
        else if (!canGo(straight)) next = [-e.dx, -e.dy];
      }
      if (next !== straight) {
        e.corners.push(e.x, e.y);
        if (ticks.length < 24) ticks.push({ x: e.x, y: e.y, age: 0, color: e.color });
      }
      e.dx = next[0];
      e.dy = next[1];
    }

    function step(e: Electron, dt: number) {
      e.age += dt;
      if (e.age < 0) return;
      if (e.age > e.life) {
        spawn(e, rand(0.4, 2.4));
        return;
      }
      let distance = e.speed * dt;
      while (distance > 0) {
        const s = Math.min(distance, e.left);
        e.x += e.dx * s;
        e.y += e.dy * s;
        e.left -= s;
        distance -= s;
        if (e.left <= 1e-6) {
          e.x = node(index(e.x));
          e.y = node(index(e.y));
          turn(e);
          e.left = MODULE;
        }
      }
      // Forget turn points that are already further back than the visible trace.
      let acc = 0;
      let px = e.x;
      let py = e.y;
      for (let k = e.corners.length - 2; k >= 0; k -= 2) {
        acc += Math.abs(px - e.corners[k]) + Math.abs(py - e.corners[k + 1]);
        if (acc >= TRAIL) {
          if (k > 0) e.corners.splice(0, k);
          break;
        }
        px = e.corners[k];
        py = e.corners[k + 1];
      }
    }

    function stepFlashes(dt: number) {
      for (let k = lit.length - 1; k >= 0; k--) {
        lit[k].age += dt;
        if (lit[k].age >= lit[k].life) lit.splice(k, 1);
      }
      nextFlash -= dt;
      if (nextFlash > 0) return;
      nextFlash = rand(...FLASH_GAP);
      // Upper part of the ground (it fades out below) and below the header row.
      const maxJ = Math.max(FIRST_ROW, Math.ceil(rows * 0.7));
      if (lit.length >= FLASH_MAX || cols < 1 || maxJ < FIRST_ROW) return;
      const i = randInt(1, cols);
      const j = randInt(FIRST_ROW, maxJ);
      // Keep them apart: no two lit cells share an edge (diagonal neighbours are fine).
      if (lit.some((f) => Math.abs(f.i - i) + Math.abs(f.j - j) <= 1)) return;
      lit.push({ i, j, age: 0, life: rand(...FLASH_LIFE), peak: rand(0.55, 1) });
    }

    /** Light cell (i, j): a radial wash inside it and its own four grid lines. */
    function drawCell(i: number, j: number, fill: number, edge: number) {
      const [r, g, b] = palette[0];
      // The cell's lines sit at node(i - 1) and node(i); its inside is [64(i-1), 64i - 1).
      const x = (i - 1) * MODULE;
      const y = (j - 1) * MODULE;
      const inner = MODULE - 1;
      const glow = ctx!.createRadialGradient(x + inner / 2, y + inner / 2, 0, x + inner / 2, y + inner / 2, inner * 0.75);
      glow.addColorStop(0, `rgba(232, 236, 244, ${fill})`);
      glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${fill * 0.35})`);
      ctx!.fillStyle = glow;
      ctx!.fillRect(x, y, inner, inner);
      ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${edge})`;
      ctx!.strokeRect(x - 0.5, y - 0.5, MODULE, MODULE);
      dirty.push(x - 2, y - 2, MODULE + 4, MODULE + 4);
    }

    function drawFlashes() {
      for (const f of lit) {
        const s = Math.sin((f.age / f.life) * Math.PI);
        const a = s * s * f.peak; // soft in, soft out
        if (a > 0.005) drawCell(f.i, f.j, FLASH_FILL * a, FLASH_EDGE * a);
      }
    }

    function stepHover(dt: number) {
      let key = -1;
      if (pointer) {
        const rect = canvas!.getBoundingClientRect();
        const x = pointer.x - rect.left;
        const y = pointer.y - rect.top;
        const i = Math.floor(x / MODULE) + 1;
        const j = Math.floor(y / MODULE) + 1;
        // Below the header row, and clear of the bottom where the ground has faded out.
        if (x >= 0 && y >= 0 && inside(i, j) && j <= Math.ceil(rows * 0.85)) {
          key = i * 4096 + j;
          if (!hovered.has(key)) hovered.set(key, { i, j, level: 0, t: 0 });
        }
      }
      for (const [k, c] of hovered) {
        if (k === key) c.t += dt;
        c.level += k === key ? dt / HOVER_IN : -dt / HOVER_OUT;
        if (c.level >= 1) c.level = 1;
        else if (c.level <= 0) hovered.delete(k);
      }
    }

    function drawHover() {
      for (const c of hovered.values()) {
        // Smoothstep in/out, times a breath that starts at full brightness and dips by PULSE_DEPTH.
        const breath = 1 - PULSE_DEPTH * 0.5 * (1 - Math.cos((2 * Math.PI * c.t) / PULSE_PERIOD));
        const a = c.level * c.level * (3 - 2 * c.level) * breath;
        if (a > 0.005) drawCell(c.i, c.j, HOVER_FILL * a, HOVER_EDGE * a);
      }
    }

    function draw() {
      for (let k = 0; k < dirty.length; k += 4) ctx!.clearRect(dirty[k], dirty[k + 1], dirty[k + 2], dirty[k + 3]);
      dirty = [];
      ctx!.lineWidth = 1;
      if (flashes) drawFlashes();
      if (hover) drawHover(); // on top of the random flashes
      for (const e of electrons) {
        if (e.age < 0) continue;
        const envelope = Math.max(0, Math.min(1, e.age / FADE_IN, (e.life - e.age) / FADE_OUT));
        const [r, g, b] = palette[e.color];

        // Trace: walk back from the head through the turn points, fading with distance.
        let acc = 0;
        let px = e.x;
        let py = e.y;
        let minX = px;
        let maxX = px;
        let minY = py;
        let maxY = py;
        for (let k = e.corners.length - 2; k >= 0 && acc < TRAIL; k -= 2) {
          const cx = e.corners[k];
          const cy = e.corners[k + 1];
          const len = Math.abs(cx - px) + Math.abs(cy - py);
          if (len > 0) {
            const take = Math.min(len, TRAIL - acc);
            const ex = px + ((cx - px) * take) / len;
            const ey = py + ((cy - py) * take) / len;
            const a0 = TRAIL_ALPHA * envelope * (1 - acc / TRAIL);
            const a1 = TRAIL_ALPHA * envelope * (1 - (acc + take) / TRAIL);
            const gradient = ctx!.createLinearGradient(px, py, ex, ey);
            gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a0})`);
            gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${a1})`);
            ctx!.strokeStyle = gradient;
            ctx!.beginPath();
            ctx!.moveTo(px, py);
            ctx!.lineTo(ex, ey);
            ctx!.stroke();
            minX = Math.min(minX, ex);
            maxX = Math.max(maxX, ex);
            minY = Math.min(minY, ey);
            maxY = Math.max(maxY, ey);
            acc += take;
          }
          px = cx;
          py = cy;
        }

        ctx!.globalAlpha = envelope;
        ctx!.drawImage(sprites[e.color], e.x - SPRITE / 2, e.y - SPRITE / 2, SPRITE, SPRITE);
        ctx!.globalAlpha = 1;

        const pad = SPRITE / 2 + 2;
        dirty.push(minX - pad, minY - pad, maxX - minX + 2 * pad, maxY - minY + 2 * pad);
      }

      // Brief intersection crosshair ticks where an electron turned 90°.
      for (const t of ticks) {
        const alpha = Math.sin((t.age / TICK_LIFE) * Math.PI) * 0.52;
        if (alpha <= 0.01) continue;
        const [r, g, b] = palette[t.color];
        ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx!.beginPath();
        ctx!.moveTo(t.x - TICK_ARM, t.y);
        ctx!.lineTo(t.x + TICK_ARM, t.y);
        ctx!.moveTo(t.x, t.y - TICK_ARM);
        ctx!.lineTo(t.x, t.y + TICK_ARM);
        ctx!.stroke();
        const pad = TICK_ARM + 2;
        dirty.push(t.x - pad, t.y - pad, pad * 2, pad * 2);
      }
    }

    function resize(w: number, h: number) {
      width = w;
      height = h;
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      if (nextDpr !== dpr || !sprites.length) {
        dpr = nextDpr;
        sprites = palette.map((c) => makeSprite(c, dpr));
      }
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = []; // resizing the canvas cleared it
      cols = Math.floor((w + 0.5) / MODULE);
      rows = Math.floor((h + 0.5) / MODULE);

      const count = cols < 2 || rows < FIRST_ROW + 1 ? 0 : Math.round(Math.min(12, Math.max(2, ((w * h) / AREA_PER_ELECTRON) * density)));
      while (electrons.length > count) electrons.pop();
      for (const e of electrons) if (!inside(index(e.x), index(e.y))) spawn(e, rand(0, 1.5));
      while (electrons.length < count) {
        const e = {} as Electron;
        spawn(e, rand(0, 4)); // stagger the first appearances
        electrons.push(e);
      }
      if (!running) draw();
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000); // no jumps after a paused tab
      last = now;
      for (const e of electrons) step(e, dt);
      if (flashes) stepFlashes(dt);
      if (hover) stepHover(dt);
      for (let i = ticks.length - 1; i >= 0; i--) {
        ticks[i].age += dt;
        if (ticks[i].age >= TICK_LIFE) ticks.splice(i, 1);
      }
      draw();
      raf = requestAnimationFrame(frame);
    }

    function sync() {
      const shouldRun = started && visible && !reducedMotion.matches && electrons.length > 0;
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (reducedMotion.matches) {
        ctx!.clearRect(0, 0, width, height);
        dirty = [];
      }
    }

    const resizeObserver = new ResizeObserver(([entry]) => {
      resize(entry.contentRect.width, entry.contentRect.height);
      sync();
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    reducedMotion.addEventListener("change", sync);
    const begin = () => {
      started = true;
      sync();
    };
    let idleId = 0;
    let startTimer = 0;
    const afterLoad = () => {
      startTimer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(begin, { timeout: 2000 });
        else begin();
      }, START_DELAY);
    };
    // The ground is pointer-events: none and sits under the page content, so listen on the window.
    // Mouse and pen only: a touch has no hover.
    const onPointerMove = (e: PointerEvent) => {
      pointer = e.pointerType === "touch" ? null : { x: e.clientX, y: e.clientY };
    };
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer = null; // left the window
    };
    if (hover) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
    }
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(startTimer);
      if (idleId) window.cancelIdleCallback(idleId);
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, [density, flashes, hover]);

  return <canvas ref={ref} className="absolute inset-0 size-full" />;
}
