"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroScene } from "./hero-scene";

/**
 * Wraps the QX-01 SVG sheet and upgrades its drawing to the three.js scene (hero-scene.ts).
 *
 * The SVG is what's server-rendered and painted first, so LCP, SEO, no-JS and screen readers are
 * unchanged (it keeps its title and description). three.js loads only once the page has loaded AND
 * the visitor has interacted (pointer, touch, scroll, wheel or key); then, in an idle slot, the scene
 * mounts over the sheet's drawing area (the sheet's frame, ruler and title block stay), the SVG
 * drawing (`[data-hero-plot]`) fades out and the canvas fades in.
 *
 * Waiting for interaction keeps three.js (~140 KB gzipped) and its render loop out of the load
 * window: started on a timer instead, it pushed Lighthouse's Total Blocking Time from ~150 ms to
 * ~700 ms on its throttled mobile CPU.
 *
 * Skipped for reduced motion, Save-Data, no WebGL, and software-only WebGL (no GPU: SwiftShader,
 * llvmpipe…), where every frame would be a long main-thread task. In all of those the animated SVG
 * simply stays. `?hero3d=force` skips the GPU check and the wait for interaction, for testing.
 */

/** Set by the first interaction in this tab, so a later client-side visit to / starts at once. */
let interacted = false;
const INTERACTIONS = ["pointermove", "pointerdown", "touchstart", "scroll", "wheel", "keydown"] as const;

/** True when WebGL runs on a real GPU. Checked before downloading three.js. */
function hasGpuWebGL() {
  const canvas = document.createElement("canvas");
  const opts = { failIfMajorPerformanceCaveat: true };
  const gl = (canvas.getContext("webgl2", opts) ?? canvas.getContext("webgl", opts)) as WebGLRenderingContext | null;
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render driver/i.test(renderer);
}

export function HeroStage({ children }: { children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const force = new URLSearchParams(location.search).get("hero3d") === "force";

    let cancelled = false;
    let scene: HeroScene | undefined;
    let idle = 0;

    const run = async () => {
      try {
        if (!force && !hasGpuWebGL()) return;
        const { mountHeroScene } = await import("./hero-scene");
        await document.fonts?.ready; // labels are drawn with Geist Mono
        if (cancelled || !host.current) return;
        scene = mountHeroScene(host.current, {
          onReady: () => !cancelled && setLive(true),
          onLost: () => setLive(false),
          force,
        });
      } catch {
        // No WebGL or the chunk failed to load: the SVG sheet stays.
      }
    };

    // Start once both have happened: the load event, and an interaction (or ?hero3d=force).
    let loaded = document.readyState === "complete";
    let started = false;
    const maybeStart = () => {
      if (started || cancelled || !loaded || !(interacted || force)) return;
      started = true;
      idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(() => void run(), { timeout: 1500 })
          : window.setTimeout(() => void run(), 200);
    };
    const onLoad = () => {
      loaded = true;
      maybeStart();
    };
    const onInteract = () => {
      interacted = true;
      INTERACTIONS.forEach((type) => window.removeEventListener(type, onInteract));
      maybeStart();
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    if (!interacted) INTERACTIONS.forEach((type) => window.addEventListener(type, onInteract, { passive: true }));
    maybeStart();

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      INTERACTIONS.forEach((type) => window.removeEventListener(type, onInteract));
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      scene?.dispose();
    };
  }, []);

  return (
    <div data-hero-stage={live ? "3d" : "2d"} className="relative">
      {children}
      {/* The sheet's drawing area: y 44…476 of the 560-unit viewBox. */}
      <div ref={host} aria-hidden className="pointer-events-none absolute inset-x-0 top-[7.857%] h-[77.143%]" />
    </div>
  );
}
