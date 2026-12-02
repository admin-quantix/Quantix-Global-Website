"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Pixelated dissolve between pages. A full-screen canvas fills cell by cell in random order (in),
 * the route changes behind it, then the cells clear in a new random order (out).
 *
 * - Internal link clicks are caught in the capture phase and preventDefault'd, which makes Next's
 *   <Link> skip its own navigation (it checks defaultPrevented) while the link's other handlers still
 *   run. Once the screen is covered we call router.push.
 * - Back/forward can't be delayed, so the screen covers at once and dissolves out over the new page.
 * - Skipped for: modified clicks, new-tab/download links, other origins, same-page links (hashes,
 *   ?case= drawers), elements marked data-no-transition, and prefers-reduced-motion.
 * - The canvas is display:none at rest, so it costs nothing on load. A resize mid-transition just
 *   stretches the canvas for the half second it lasts.
 */

const COVER_MS = 380;
const REVEAL_MS = 520;
const MAX_WAIT_MS = 5000; // reveal anyway if the route never commits
const LIT_SHARE = 0.07; // share of cells drawn as lit blueprint "pixels" instead of solid ground
const BRAND_SHARE = 0.012;

type Phase = "idle" | "covering" | "covered" | "revealing";

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function shuffled(n: number) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function PixelTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phase = useRef<Phase>("idle");
  const current = useRef(normalize(pathname));
  const grid = useRef({ cols: 0, rows: 0, cell: 0, dpr: 1 });
  const frame = useRef(0);
  const waitTimer = useRef(0);

  // ----- drawing -------------------------------------------------------------------------------
  const setup = () => {
    const canvas = canvasRef.current!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cell = Math.max(18, Math.round(Math.min(w, h) / 22));
    canvas.width = Math.ceil(w * dpr);
    canvas.height = Math.ceil(h * dpr);
    canvas.style.display = "block";
    grid.current = { cols: Math.ceil(w / cell), rows: Math.ceil(h / cell), cell, dpr };
  };

  const palette = () => {
    const css = getComputedStyle(document.documentElement);
    const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    return { ground: v("--q-bg", "#060a14"), lit: v("--q-line-strong", "#2a3753"), brand: v("--q-brand-hi", "#f5506a") };
  };

  /** Device-pixel-aligned rect for cell i, so neighbouring cells never leave hairline gaps. */
  const rect = (i: number) => {
    const { cols, cell, dpr } = grid.current;
    const x = (i % cols) * cell;
    const y = Math.floor(i / cols) * cell;
    const x0 = Math.round(x * dpr);
    const y0 = Math.round(y * dpr);
    return [x0, y0, Math.round((x + cell) * dpr) - x0, Math.round((y + cell) * dpr) - y0] as const;
  };

  const animate = (duration: number, step: (from: number, to: number) => void, done: () => void) => {
    const { cols, rows } = grid.current;
    const total = cols * rows;
    const start = performance.now();
    let drawn = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const target = Math.round(easeInOut(t) * total);
      if (target > drawn) step(drawn, target);
      drawn = target;
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else done();
    };
    frame.current = requestAnimationFrame(tick);
  };

  const cover = (done: () => void) => {
    setup();
    const ctx = canvasRef.current!.getContext("2d")!;
    const { cols, rows } = grid.current;
    const order = shuffled(cols * rows);
    const colors = palette();
    phase.current = "covering";
    animate(
      COVER_MS,
      (from, to) => {
        for (let k = from; k < to; k++) {
          const r = Math.random();
          ctx.fillStyle = r < BRAND_SHARE ? colors.brand : r < LIT_SHARE ? colors.lit : colors.ground;
          ctx.fillRect(...rect(order[k]));
        }
      },
      () => {
        phase.current = "covered";
        done();
      },
    );
  };

  /** Cover the whole screen in one frame (back/forward, where navigation can't wait). */
  const coverNow = () => {
    setup();
    const ctx = canvasRef.current!.getContext("2d")!;
    const colors = palette();
    ctx.fillStyle = colors.ground;
    ctx.fillRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
    phase.current = "covered";
  };

  const reveal = () => {
    window.clearTimeout(waitTimer.current);
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const { cols, rows } = grid.current;
    const order = shuffled(cols * rows);
    phase.current = "revealing";
    animate(
      REVEAL_MS,
      (from, to) => {
        for (let k = from; k < to; k++) ctx.clearRect(...rect(order[k]));
      },
      () => {
        canvas.style.display = "none";
        phase.current = "idle";
      },
    );
  };

  /** Reveal after the new page has had two frames to paint. */
  const revealSoon = () =>
    requestAnimationFrame(() => requestAnimationFrame(() => phase.current === "covered" && reveal()));

  // ----- navigation ----------------------------------------------------------------------------
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.closest("[data-no-transition]") || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      if (normalize(url.pathname) === current.current) return; // same page: hash, query, drawer
      if (reduced.matches) return;

      event.preventDefault(); // Next's <Link> now skips its own navigation
      if (phase.current !== "idle") return;
      const href = url.pathname + url.search + url.hash;
      cover(() => {
        router.push(href);
        waitTimer.current = window.setTimeout(reveal, MAX_WAIT_MS);
      });
    };

    const onPopState = () => {
      if (reduced.matches || normalize(location.pathname) === current.current) return;
      cancelAnimationFrame(frame.current);
      coverNow();
      waitTimer.current = window.setTimeout(reveal, MAX_WAIT_MS);
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      cancelAnimationFrame(frame.current);
      window.clearTimeout(waitTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handlers read refs; router is stable
  }, [router]);

  // The route committed: dissolve out over the new page.
  useEffect(() => {
    current.current = normalize(pathname);
    if (phase.current === "covered") revealSoon();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- revealSoon only reads refs
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-auto fixed inset-0 z-[60] size-full"
      style={{ display: "none", imageRendering: "pixelated" }}
    />
  );
}
