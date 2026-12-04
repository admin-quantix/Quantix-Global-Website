"use client";

import { m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";
import type { HeroScene } from "./hero-scene";

/**
 * The QX-01 hero drawing is the three.js scene (hero-scene.ts) by default. The SVG sheet
 * (hero-diagram.tsx) supplies the frame, ruler and title block, plus the accessible title and
 * description. Its own 2D drawing (`[data-hero-plot]`) is hidden, and only shown as a fallback when
 * the browser can't render the 3D:
 *
 * - no WebGL, or only software WebGL (SwiftShader, llvmpipe…: every frame would be a long
 *   main-thread task, so the page would stutter),
 * - the three.js chunk fails to load, or the renderer throws,
 * - the WebGL context is lost,
 * - no first frame within FALLBACK_MS.
 *
 * Without JS the 2D drawing shows too (app/layout.tsx's <noscript> style). Reduced motion still gets
 * the 3D, as a single still frame. three.js starts loading as soon as the page hydrates.
 *
 * Testing: `?hero3d=force` skips the GPU check (headless browsers), `?hero3d=2d` forces the fallback.
 */

const FALLBACK_MS = 10000;
/** Zoom slider range; 1 is the default framing. */
const ZOOM_MIN = 0.75;
const ZOOM_MAX = 2.5;

type Stage = "loading" | "3d" | "2d";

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
  const [stage, setStage] = useState<Stage>("loading");
  const [zoom, setZoom] = useState(1);
  const [orbited, setOrbited] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const sceneRef = useRef<HeroScene | undefined>(undefined);
  const modified = orbited || Math.abs(zoom - 1) > 0.001;

  useEffect(() => {
    const mode = new URLSearchParams(location.search).get("hero3d");
    let cancelled = false;
    let scene: HeroScene | undefined;

    const fallBack = () => {
      if (cancelled) return;
      cancelled = true;
      scene?.dispose();
      scene = sceneRef.current = undefined;
      setStage("2d");
    };
    const timer = window.setTimeout(fallBack, FALLBACK_MS);

    void (async () => {
      try {
        if (mode === "2d" || (mode !== "force" && !hasGpuWebGL())) return fallBack();
        const { mountHeroScene } = await import("./hero-scene");
        await document.fonts?.ready; // labels are drawn with Geist Mono
        // Yield between evaluating three.js and building the scene, so they're two shorter tasks
        // rather than one long one (Lighthouse "Total Blocking Time").
        await new Promise((resolve) => setTimeout(resolve, 0));
        if (cancelled || !host.current) return;
        scene = mountHeroScene(host.current, {
          force: mode === "force",
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => {
            window.clearTimeout(timer);
            if (!cancelled) setStage("3d");
          },
          onInteract: () => {
            if (!cancelled) {
              setOrbited(true);
              setHasDragged(true);
            }
          },
          onLost: fallBack,
        });
        sceneRef.current = scene;
      } catch {
        fallBack(); // no WebGL context, renderer error, or the chunk failed to load
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      scene?.dispose();
      sceneRef.current = undefined;
    };
  }, []);

  return (
    <div data-hero-stage={stage} className="relative">
      {children}
      {/* The sheet's drawing area: y 44…476 of the 560-unit viewBox. */}
      <div ref={host} aria-hidden className="pointer-events-none absolute inset-x-0 top-[7.857%] h-[77.143%]">
        {stage === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 320 220" className="w-3/4 max-w-[300px] opacity-35" fill="none">
              {[0, 1, 2, 3, 4].map((i) => (
                <polygon
                  key={i}
                  points={`160,${26 + i * 28} 276,${62 + i * 28} 160,${98 + i * 28} 44,${62 + i * 28}`}
                  stroke="var(--q-blueprint)"
                  strokeWidth={0.75}
                  strokeDasharray="3 4"
                />
              ))}
            </svg>
            <p className="text-label absolute text-fg-subtle">
              <span className="hero-loading">Rendering model…</span>
            </p>
          </div>
        )}
      </div>
      {/* Outside the aria-hidden host so the slider stays reachable by keyboard and screen readers.
          Sits at the bottom-left of the drawing area. */}
      {stage === "3d" && (
        <m.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: easeQuint }}
          className="text-label absolute bottom-[15%] left-0 mb-2 ml-3 flex items-center gap-3 text-fg-subtle"
        >
          <label htmlFor="hero-zoom">Zoom</label>
          <input
            id="hero-zoom"
            type="range"
            min={ZOOM_MIN}
            max={ZOOM_MAX}
            step={0.05}
            value={zoom}
            aria-valuetext={`${Math.round(zoom * 100)}%`}
            onChange={(e) => {
              const z = Number(e.target.value);
              setZoom(z);
              sceneRef.current?.setZoom(z);
            }}
            className="h-1 w-24 cursor-pointer accent-brand-hi sm:w-32"
          />
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setOrbited(false);
              sceneRef.current?.resetView();
            }}
            className={cn(
              "rounded-sm px-1.5 py-0.5 transition-colors",
              modified ? "text-brand-hi hover:text-fg" : "text-fg-subtle/70 hover:text-fg",
            )}
          >
            Reset
          </button>
          <span
            aria-hidden
            className={cn(
              "hidden transition-opacity duration-500 sm:inline",
              hasDragged ? "opacity-0" : "opacity-100",
            )}
          >
            · Drag to rotate
          </span>
        </m.div>
      )}
    </div>
  );
}
