# Quantix Global Website

The marketing site for [quantix.global](https://quantix.global): custom software development, IT consulting and
cloud services from Ho Chi Minh City.

The visual system, content rules and every design decision (D1–D9) are in [DESIGN.md](DESIGN.md). Read it before
changing layout, color or copy.

## Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching) on React 19 and TypeScript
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
| `npm run build`     | Production build (prerenders routes) |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript, no emit                  |

## Where things live

```
app/                 Routes, metadata, OG images, sitemap and robots
  @modal/            Intercepted /portfolio/[slug]: case studies open in a drawer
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
