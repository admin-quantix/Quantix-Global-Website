# Quantix Global Website

The marketing site for [quantix.global](https://quantix.global): custom software development, IT consulting and
cloud services from Ho Chi Minh City.

The visual system, content rules and every design decision (D1–D9) are in [DESIGN.md](DESIGN.md). Read it before
changing layout, color or copy.

## Stack

- Next.js 16 (App Router, static export) on React 19 and TypeScript
- Tailwind CSS v4 with shadcn/ui primitives (Radix), Lucide icons and `motion` for animation
- Geist and Geist Mono through `next/font`; OpenGraph images generated with `next/og`

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server with Turbopack    |
| `npm run build`     | Static export to `out/` (then `scripts/flatten-prefetch.mjs` fixes prefetch file names) |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript, no emit                  |

To preview the production build, serve `out/` with any static file server, for example `npx serve out`.

## Deploying to AWS Amplify

The site is a **static export**: `npm run build` writes plain HTML, CSS, JS and images to `out/`, and Amplify serves
them from its CDN. There are no server functions, so there are no cold starts. [amplify.yml](amplify.yml) holds the
build settings and [customHttp.yml](customHttp.yml) the response headers; Amplify reads both from the repo root.

One-time setup in the Amplify console:

1. **Platform:** the app must be a static host, not SSR. In *App settings → General settings*, the framework should
   read *Next.js - SSG*. If an earlier deploy made it SSR (*Next.js - SSR*, platform `WEB_COMPUTE`), switch it with
   `aws amplify update-app --app-id <app-id> --platform WEB` and redeploy.
2. **404 page:** in *Hosting → Rewrites and redirects*, add source `/<*>`, target `/404.html`, type
   *404 (Rewrite)*, so unknown URLs get the site's own "Page not found" page.
3. **Check compression and caching** after a deploy. Responses should come back compressed, and a repeat request
   should be a CDN hit:

   ```sh
   curl -sI -H "Accept-Encoding: gzip, br" https://www.quantix.global/ | grep -iE "content-encoding|x-cache"
   ```

   Expect `content-encoding: gzip` (or `br`) and, on the second run, `x-cache: Hit from cloudfront`. No
   `content-encoding` and a `Miss` every time usually means the app is still on the SSR platform (step 1) or
   caching is off (*Hosting → Custom headers and cache*: cache key settings should be Amplify-managed). Without
   compression the 64 KB stylesheet and 220 KB home page go out at full size. Lighthouse then flags
   "Render-blocking requests", and FCP/LCP roughly double (measured locally on the same build: 2.1 s
   uncompressed vs 1.0 s gzipped).

Things a static export can't do: server actions, middleware, request-time rendering, and the Next.js image optimizer.
Content changes go live with the next build, and the footer year updates when the site is rebuilt.

## Where things live

```
app/                 Routes, metadata, OG images, sitemap and robots
components/
  blueprint/         SVG system diagrams and the capability blueprint
  process/           Process timeline
  work/              Case cards, drawer and case view
  site/              Header, footer, sections, heroes, CTAs
  motion/            Motion provider, reveal, count-up, magnetic, spotlight
  ui/                shadcn/ui primitives (restyled)
content/             All site copy and facts: edit here, not in components
lib/                 cn(), SEO helpers, OG renderer
```

Copy is preserved from the live site. Change business facts in `content/` only, and never add clients, metrics
or testimonials that the company has not published.
