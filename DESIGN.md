# Quantix Global — Website Revamp Design System

> Phase 1 deliverable. Status: **awaiting approval**. No application code is written until this document is approved.
> Source of truth for content: the live site at https://quantix.global, audited 2 Dec 2026 (10 pages, header, footer, metadata, logo).

---

## 0. Decisions needed before Phase 2

Each item has a recommended default. Approving this document as-is accepts every default.

| # | Decision | Recommended default | Alternative |
|---|---|---|---|
| D1 | Color mode | **Dark "Blueprint Obsidian"**, dark-only. The logo navy works as a blueprint ground, which fits the architectural concept. | Crisp alabaster light mode (§3.4 lists its tokens) |
| D2 | Brand accent | **`#BF0A30` (logo red)**, taken from `logo.svg` `.fil1` | Any hex you give |
| D3 | **Conflicting headline stats** (see §1.4) | Use the **Portfolio** set (50+ projects, 98%, 24/7, 5+ years): it's the more conservative one. Experience later set to **10+ years** and satisfaction to **95%+** at the owner's request (2026-12). | Home set (500+, 99%, 24/7, 10+ years), or your corrected numbers |
| D4 | Innovation Lab is out of date (timelines say "2024" / "2024–2025"; progress 70% / 85%) | Keep both projects but **drop the stale timeline and progress bars** and show status only ("Prototype", "Beta testing") until you give current numbers. **Drop the unsourced trend stats** (+340% / +220% / +160%). | Keep everything verbatim |
| D5 | Dead buttons on the live site (they go nowhere, and no files exist) | "Download Case Studies", "Download Research Papers", "Send Your Resume", "Employee Referral", "Company Culture", "Research Partnership", "Innovation Consulting" → each links to `/contact`. *(2026-12: the contact form was removed; the page lists email, phone, office and hours only.)* | Send PDFs or a careers email and I'll link those |
| D6 | Contact form delivery | *Removed 2026-12 at the owner's request: no form; /contact shows contact information only.* | — |
| D7 | Logo on a dark background (the wordmark is navy `#002868` and would vanish) | Derive a **reversed variant** from your own `logo.svg`: wordmark `#E8ECF4`, red Q unchanged, "GLOBAL" `#9AA6BD`. Geometry stays the same. | Send an official reversed logo |
| D8 | Case-study structure: the prompt asks for Challenge → Architecture → Outcome, but the live cards only have a description, a tech list and results | **Challenge** = the existing description, **Architecture** = the listed technologies drawn as a layered diagram (labelled "Stack used", not presented as a documented architecture), **Outcome** = Key Results verbatim. Nothing invented. | Send real challenge/architecture notes per project |
| D9 | About page "Our Expertise" bars (100% / 100% / 95%) read as self-ratings | Replace with a plain capability list linking to the three services | Keep the percentages |

Content gaps you should know about (I won't fill them):
- **No team information** exists on the live site (no names, bios or photos). The About page will have no team section unless you supply one.
- **No client names** exist; all case studies are anonymous. They stay anonymous.
- **No open roles** are listed on Careers; the page stays a general application page.
- The live OpenGraph tags point to **`quantix.com`** (wrong domain) and the footer says **© 2025**. Both get fixed (`quantix.global`, current year).

---

## 1. Content inventory (audit of the live site)

### 1.1 Sitemap: live vs. new

All 10 live URLs are kept, so there are no SEO redirects.

```
LIVE                                NEW
/                                   /                      Home
(dropdown only)                     /services              NEW: overview + Capability Blueprint
/services/custom-software           /services/custom-software
/services/it-consulting             /services/it-consulting
/services/cloud-services            /services/cloud-services
/tech-stack                         /tech-stack
/portfolio                          /portfolio             grid + case-study drawer
—                                   /portfolio/[slug]      NEW: 6 deep-linkable case-study pages
/innovation                         /innovation
/about                              /about
/careers                            /careers
/contact                            /contact
—                                   /sitemap.xml, /robots.txt, per-route OG images, 404
```

Primary nav: `Services ▾ · Tech Stack · Portfolio · Innovation · About · Careers` + primary CTA **Contact** (replaces "Get Started", which went to the same intent).

### 1.2 Company facts (preserve verbatim)

| Field | Value |
|---|---|
| Name | Quantix Global ("Quantix") |
| Address | 87A Ham Nghi, Saigon Ward, Ho Chi Minh City, Vietnam |
| Phone | +84 377 740 419 (local 03777 40419; dials +84377740419) |
| Email | admin+enquiries@quantix.global |
| Hours | Mon–Fri 9:00 AM – 6:00 PM · Sat–Sun closed |
| Response promise | "We'll respond within 24 hours during business days" |
| Why us (contact page) | 24/7 support available · Free initial consultation · Expert team of developers · Proven track record |
| Tagline | Driving Innovation (was "Innovation Delivered"; changed 2026-12 at the owner's request) |
| About headline | "Software & Digital Solutions. We believe in good ideas, flexibility and precision." |
| Vision | To be the leading technology partner that transforms businesses through innovative digital solutions… |
| Mission | We deliver exceptional custom software solutions and expert IT consulting services that drive business growth, enhance operational efficiency, and create lasting value for our clients worldwide. |
| Core values | Innovation · Partnership · Excellence · Results |

### 1.3 Content mapping (page → sections → source)

**Home `/`**
| # | New section | Source content |
|---|---|---|
| 00 | Hero: tagline, H1, sub, 2 CTAs, blueprint SVG | Home hero |
| 01 | Proof strip: 4 stats (mono) | Home/Portfolio stats (**D3**) |
| 02 | **Capability Blueprint** (3 services) | Home "Our Services" + all 3 service pages |
| 03 | Practices: AI & ML · Cloud Architecture · Cybersecurity, 4 bullets each | Home "Technology Excellence" |
| 04 | **Process Timeline** (Company · Software · Consulting · Cloud) | About / Custom Software / IT Consulting / Cloud processes |
| 05 | Selected work: 3 case studies → drawer | Portfolio |
| 06 | Industries: F&B · Finance · E-commerce | IT Consulting "Industry Expertise" |
| 07 | CTA band + contact facts | Home CTA + footer |

**`/services` (new overview):** the Capability Blueprint in full-page mode, the four processes, multi-cloud (AWS / Azure / GCP), and a CTA.

**`/services/custom-software`:** 6 offerings (Web, Mobile, Desktop, Database, DevOps & Automation, Integration, 4 bullets each) · process Analysis → Design → Development → Testing · stack (Frontend: React/Next.js, Vue.js/Nuxt.js, TypeScript, Tailwind CSS · Backend: Node.js/Express, Python/Django, Java/Spring, C#/.NET · Database: PostgreSQL, MongoDB, Redis, MySQL · DevOps: Docker/Kubernetes, AWS/Azure/GCP, CI/CD pipelines, monitoring tools).

**`/services/it-consulting`:** 6 areas (Digital Strategy, IT Infrastructure, Cybersecurity, Cloud Migration, Data Analytics, Technology Assessment, 4 bullets each) · process Assessment → Strategy → Implementation → Optimization · Why us (Strategic Focus, Rapid Implementation, Innovation Leadership) · principles (Partnership Approach, Data-Driven Decisions, Future-Ready Solutions) · industries (F&B, Finance, E-commerce, with their descriptions; Healthcare replaced by F&B 2026-12 at the owner's request).

**`/services/cloud-services`:** 6 solutions (Cloud Migration, Cloud Infrastructure, Cloud Security, DevOps & Automation, Cloud Analytics, Managed Services, 4 bullets each) · platforms (AWS: EC2, S3, RDS, Lambda; AWS Certified Solutions Architects, Well-Architected Framework, cost optimization · Azure: certified professionals, hybrid cloud, enterprise integration · GCP: certified engineers, AI/ML integration, BigQuery analytics) · migration process Assessment → Planning → Migration → Optimization · benefits and figures kept as the live site states them: "up to 40%" cost reduction, 40% average first-year cost reduction, 3x faster deployment. (The live site's "99.9% uptime guarantee" was removed 2026-12 at the owner's request as unverifiable.)

**`/tech-stack`:** 4 groups × 4: Frontend (React, Next.js, TypeScript, Tailwind CSS) · Backend (Node.js, Python, Go, Rust) · Cloud & DevOps (AWS, Docker, Kubernetes, Terraform) · Databases (PostgreSQL, MongoDB, Redis, Elasticsearch), with their one-line roles. The tech lists from the service pages are merged in as "also used" (Vue/Nuxt, Django, Spring, .NET, MySQL, Azure, GCP, Flutter, React Native, Electron).

**`/portfolio`:** 6 case studies, verbatim:
| Slug | Category | Title | Stack | Results |
|---|---|---|---|---|
| `e-commerce-revolution` | Full-Stack Development | E-commerce Modernization | Next.js, Python, TensorFlow, AWS, PostgreSQL | Real-time inventory management (300% sales and 50% cart-abandonment figures removed 2026-12 at the owner's request) |
| `accounts-fintech-platform` (was `fintech-security-platform`; old links still work via `previousSlugs`) | Finance & Blockchain (was Blockchain & Security) | Accounts and Fintech Platform (was Fintech Security Platform; renamed 2026-12 at the owner's request) | React, Node.js, Blockchain, Machine Learning, Redis | 40% faster transaction processing (99.9% uptime and "Zero security breaches" removed 2026-12 at the owner's request) |
| `fnb-analytics-suite` | Data Science & AI | F&B Analytics Suite (was Healthcare Analytics Suite; reworded 2026-12 at the owner's request, figures kept) | Python, TensorFlow, Docker, Kubernetes, MongoDB | 30% operational cost savings (25% wait-time and 94% forecast-accuracy figures removed 2026-12 at the owner's request) |
| ~~`smart-city-iot-network`~~ *(removed 2026-12 at the owner's request)* | IoT & Cloud Infrastructure | Smart City IoT Network | Go, MQTT, InfluxDB, Grafana, Azure IoT | 20% reduction in traffic congestion · Real-time environmental monitoring · Energy consumption optimized by 35% |
| ~~`edtech-learning-platform`~~ *(removed 2026-12 at the owner's request)* | Education Technology | EdTech Learning Platform | React, WebRTC, Python, TensorFlow, PostgreSQL | 2M+ active students · 85% course completion rate · Personalized learning paths |
| ~~`enterprise-cloud-migration`~~ *(removed 2026-12 at the owner's request)* | Cloud Infrastructure | Enterprise Cloud Migration | AWS, Terraform, Docker, Kubernetes, Microservices | Zero downtime migration · 60% cost reduction · 10x improved scalability |

**`/innovation`:** AI-Powered Code Generation (Prototype; impact "10x faster development") · AI Agent Data Analytics for F&B systems (Beta testing; impact "Faster, data-led menu & stock decisions"; replaced Blockchain-as-a-Service Platform 2026-12 at the owner's request) · CTAs (D4, D5).

**`/about`:** headline · Vision · Mission · process Discovery → Development → Delivery · 4 core values · capabilities (D9) · CTA.

**`/careers`:** culture (Innovation First, Continuous Learning, Work-Life Balance, Diverse & Inclusive) · benefits (Competitive salary with equity participation, Health & wellness, Learning budget; Stock options and the "$3,000" amount removed 2026-12 at the owner's request) · general application CTA (D5).

**`/contact`:** form (first name, last name, email, company (optional), subject, message) · contact facts · hours · Why us · office block with a Google Maps link to the address.

**Footer:** 3 service links · company links · address / phone / email · ©.

### 1.4 Discrepancies found on the live site

| Metric | Home page | Portfolio page |
|---|---|---|
| Projects | **500+** Projects Delivered | **50+** Projects Completed |
| Satisfaction | **99%** | **98%** |
| Experience | **10+** years | **5+** years |
| Support | 24/7 | 24/7 |

The new site shows one set everywhere, from a single `content/company.ts` source (**D3**).

### 1.5 Copy direction: tighten, don't invent

Rules: short declaratives, specific nouns, no "cutting-edge / unlock / elevate / journey / revolutionize / transform your business". Every rewrite below is a compression of the live text, not a new claim.

| Location | Live | Proposed |
|---|---|---|
| Home H1 | Innovation Delivered | **Custom software, engineered end to end.** ("Driving Innovation", the motto, sits in the mono eyebrow and the home page title) |
| Home sub | Transforming businesses through cutting-edge technology solutions… | Driving innovation from our base in Ho Chi Minh City, Quantix partners with businesses worldwide. We build custom software, guide IT strategy, and manage cloud infrastructure. |
| Custom Software H1 | We Will Lead You Through The Amazing Digital World | **Web, mobile, desktop, and the systems that connect them.** |
| IT Consulting H1 | Strategic Technology Guidance for Digital Transformation… | **Technology decisions, backed by analysis.** |
| Cloud H1 | Scalable, secure, and cost-effective cloud solutions… | **Move to the cloud with minimal downtime.** |
| Portfolio H1 | Our Portfolio. Discover how we've transformed businesses… | **Selected work.** Three projects across retail, finance and F&B. |
| Innovation H1 | Where tomorrow's technologies are born today… | **Innovation Lab.** Research and prototype projects. |
| Careers H1 | Build the future of technology with passionate innovators… | **Join the team.** |
| CTA band | Ready to Transform Your Business? | **Have a system to build? Let's scope it.** Free initial consultation · reply within 24 h on business days. |
| Footer blurb | Pioneering the future of technology… | Custom software, IT consulting and cloud services. Ho Chi Minh City, Vietnam. |

Emoji used as icons on the live site (about 60 of them) are all replaced: Lucide icons for concepts, and for technologies the **official logos** on the Tech Stack cards (2026-12, owner request; they were mono text tiles before). The "Also in use" lists stay text chips.

---

## 2. Design concept: "Blueprint"

The logo's navy is literally blueprint blue. The site is drawn like an engineering sheet:

- An **obsidian-navy ground** with a faint **1px structural grid**. Sections are cells of one large drawing, separated by hairlines, not floating cards.
- **Annotations everywhere, in mono:** section indices (`01 // CAPABILITIES`), coordinates, revision tags (`REV 2026.12`), and dimension lines on diagrams.
- **One red mark:** the red of the logo's Q is the only saturated color. It marks the active thing: the selected service, the current process step, the primary CTA, focus.
- **Diagrams instead of imagery:** every visual is an SVG system drawing (nodes, connectors, layers) built from real service and stack content. There are no photos.
- **Asymmetric editorial grid:** a 12-column grid with content often on cols 1–5 against 7–12, and large mono indices hanging in the left margin on desktop.

Layout sketch, Home hero (desktop ≥1280):
```
┌──────────────────────────────────────────────────────────────────────────┐
│ [Q] QUANTIX   Services▾ Tech Stack Portfolio Innovation About Careers [Contact]│
├────────┬─────────────────────────────────┬───────────────────────────────┤
│ 00     │ QUANTIX GLOBAL // INNOVATION     │   ┌─ BLUEPRINT SVG ─────────┐ │
│ //HERO │ DELIVERED                        │   │ clients → API → services │ │
│        │ Custom software,                 │   │   → data → cloud         │ │
│ N10.77 │ engineered end to end.           │   │ (stroke-draw on load,    │ │
│ E106.70│ sub-copy…                        │   │  red node = active)      │ │
│        │ [Start a project] [See work →]   │   └──────────────────────────┘ │
├────────┼──────────┬──────────┬──────────┬┴──────────────────────────────┤
│ 01     │ 50+      │ 98%      │ 24/7     │ 5+   (mono, tabular, D3)        │
└────────┴──────────┴──────────┴──────────┴───────────────────────────────┘
```
(The hero coordinates are the office's real latitude/longitude, a quiet engineering detail.)

---

## 3. Color tokens

### 3.1 Dark "Blueprint Obsidian" (D1 default). 60 / 30 / 10.

| Role | Token | Value | Use |
|---|---|---|---|
| **60%: ground** | `--bg` | `#060A14` | page background (navy-tinted near-black, logo hue) |
| | `--bg-grid` | `rgb(148 163 196 / 0.05)` | 1px blueprint grid lines |
| **30%: structure** | `--surface-1` | `#0A1020` | section cells, nav on scroll |
| | `--surface-2` | `#0F1729` | interactive panels, inputs |
| | `--surface-3` | `#152036` | hover / selected surface |
| | `--line` | `#1A2438` | 1px hairlines (default) |
| | `--line-strong` | `#2A3753` | hairlines on hover (decorative) |
| | `--line-input` | `#5E6B88` | form-field and control borders (≥3.35 : 1 on every surface, WCAG 1.4.11) |
| | `--navy` | `#002868` | logo navy: diagram fills, selected tab bed |
| | `--navy-600` | `#0A245F` | existing site navy: diagram secondary fills |
| | `--blueprint` | `#5B79B8` | diagram strokes, connectors (non-text) |
| Text | `--fg` | `#E8ECF4` | primary text (16.7 : 1 on `--bg`, 13.7 : 1 on `--surface-3`) |
| | `--fg-muted` | `#9AA6BD` | body secondary (8.1 → 6.6 : 1) |
| | `--fg-subtle` | `#7F8BA4` | mono metadata, captions (5.8 → 4.75 : 1, AA on every surface) |
| **10%: accent** | `--accent` | `#BF0A30` | primary button fill, active markers (white text on it 6.36 : 1) |
| | `--accent-hi` | `#F5506A` | accent **text and strokes** on dark (5.9 → 4.8 : 1, AA on every surface) |
| | `--accent-press` | `#9E0827` | pressed state |
| | `--focus` | `#F5506A` | 2px focus ring + 2px `--bg` offset |
| Feedback | `--ok` | `#3FB68B` | form success only |
| | `--err` | `#F5506A` | form errors (paired with an icon and text, never color alone) |

`#BF0A30` itself is never used as text on dark (3.1 : 1 on `--bg`). Text uses `--accent-hi`. The ratios above were computed with the WCAG formula against `--bg` → `--surface-3` and are re-checked on the rendered pages in Phase 3.

### 3.2 Gradients and glows
None, apart from a single **cursor spotlight** on interactive cards: a radial `rgb(245 80 106 / 0.08)` at 240px, visible only on the border mask and on hover. No purple, cyan or neon, no blobs, no box shadows. Elevation is surface step + 1px border + a 1px inner top highlight (`inset 0 1px 0 rgb(255 255 255 / 0.04)`).

### 3.3 Tailwind v4 mapping
Tokens live in `app/globals.css` as CSS variables and are exposed with `@theme inline` (`--color-bg`, `--color-surface-1…3`, `--color-line`, `--color-accent`, …), so classes read `bg-surface-2 border-line text-fg-muted`. shadcn's `--background / --foreground / --primary / --ring / --border / --input` variables are aliased to these tokens so shadcn primitives inherit the system.

### 3.4 Light alternative (only if D1 = light)
`--bg #F7F6F2` alabaster · `--surface-1 #FFFFFF` · `--line #E3E1DA` · `--fg #0B1530` · `--fg-muted #46506A` · `--navy #002868` (as ink) · `--accent #BF0A30` (5.9 : 1 on the ground, usable as text).

---

## 4. Typography

**Families** (`next/font/google`, self-hosted, `display: swap`, subset `latin` + `vietnamese`):
- **Geist**: display and UI. A sharp neo-grotesk with tight apertures that reads engineered rather than friendly. Variable weights 400–700.
- **Geist Mono**: indices, tags, metrics, coordinates, code-like labels. Its metrics match Geist, so mixed lines align.

**Scale** (fluid with `clamp`, 16px root):

| Token | Size (mobile → desktop) | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display` | 44 → 88px | 0.95 | -0.045em | 600 | Home H1 |
| `h1` | 36 → 64px | 1.0 | -0.035em | 600 | page H1 |
| `h2` | 28 → 44px | 1.08 | -0.03em | 600 | section titles |
| `h3` | 20 → 24px | 1.25 | -0.015em | 600 | panel / card titles |
| `h4` | 16 → 18px | 1.35 | -0.01em | 600 | list headers |
| `body-lg` | 18 → 20px | 1.55 | -0.005em | 400 | lead paragraphs (max 60ch) |
| `body` | 16px | 1.6 | 0 | 400 | default (max 68ch) |
| `body-sm` | 14px | 1.55 | 0 | 400 | secondary |
| `mono-metric` | 40 → 64px | 1.0 | -0.03em | 500 | stats, `tabular-nums` |
| `mono-label` | 12px | 1.3 | +0.08em, UPPERCASE | 500 | section indices `01 // CAPABILITIES`, tags |
| `mono-meta` | 13px | 1.45 | 0 | 400 | stack chips, coordinates, captions |

Rules: headings use `text-balance` and body uses `text-pretty`. Mono is never used for paragraphs. Section index format is `NN // NAME`, in `--fg-subtle` with the `NN` in `--accent-hi`.

---

## 5. Spacing, grid and structure

- **Base unit 4px.** Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Component internals use multiples of 4, and layout uses multiples of 8.
- **Container:** max 1280px content in a 1440px frame. Gutters are 16px (mobile), 24px (tablet) and 32px (desktop).
- **Grid:** 4 cols (<768), 8 cols (768–1279), 12 cols (≥1280). Column gap 24px, or 0 for hairline-cell layouts.
- **Section rhythm:** padding-block 64px (mobile), 96px (tablet), 128px (desktop). Sections are separated by a full-bleed 1px `--line`.
- **Hairline cells:** bento and lists use `gap-px` on a `--line` background, so 1px borders never double up.
- **Radii:** 0 for structural cells, 6px for buttons, inputs and chips, 10px for drawers and dialogs. Nothing pill-shaped except status dots.
- **Margin index rail (≥1280):** cols 1–2 hold the sticky mono section index; content starts at col 3.
- **Breakpoints tested:** 390, 768 and 1440 (Phase 3), plus 1024 and 1280 spot checks.

---

## 6. Interactive components

All motion uses `motion` with `LazyMotion` + `domAnimation` (≈15 kB) and `m.*` components. Shared spring: `{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }`. Shared ease for fades: `[0.22, 1, 0.36, 1]`, 240ms. **`prefers-reduced-motion: reduce`** turns everything into instant state changes or fades of 120ms or less, with no transforms and no path drawing.

### 6.1 Capability Blueprint (Home §02, `/services`)

```
┌ 02 // CAPABILITIES ────────────────────────────────────────────────────┐
│ ▌01 Custom Software Development   │  [SVG: client apps ─ API ─ services │
│  02 IT Consulting                 │        ─ data, red = active layer]  │
│  03 Cloud Services                │  DELIVERABLES        STACK          │
│                                   │  · Web development   React/Next.js  │
│  (list = tablist)                 │  · Mobile …          Node.js …      │
│                                   │  [Explore Custom Software →]        │
└───────────────────────────────────┴─────────────────────────────────────┘
```
- **Data:** each service has an id, index, title, one-line summary, 6 deliverables (from its page), stack chips, a diagram spec and a link.
- **Diagrams** (custom SVG, one per service, built from that service's own content):
  - *Custom Software:* Web / Mobile / Desktop clients → Integration / API layer → services → Database, with DevOps as a pipeline rail along the bottom.
  - *IT Consulting:* a 4-stage loop (Assessment → Strategy → Implementation → Optimization) around the 6 consulting areas.
  - *Cloud:* on-prem block → migration arrow → AWS / Azure / GCP zones, with security, analytics and managed-services overlays.
- **Behaviour:** pointer hover previews (desktop, 120ms intent delay) and click or keyboard selects. The panel crossfades, diagram strokes draw in with `pathLength` 0 → 1 over 600ms, and the active rail marker slides via `layoutId="cap-marker"`.
- **A11y:** WAI-ARIA tabs pattern (`role=tablist/tab/tabpanel`, ←/→/Home/End, roving tabindex). The SVG has `role="img"` and a `<title>`/`<desc>` that lists the layers in text.
- **Mobile (<768):** becomes an accordion. The diagram is rendered at full width inside the opened item and scrolls horizontally only inside its own frame, never the page.

### 6.2 Engineering Process Timeline (Home §04, all service pages, About)

- Tabs: **Company** (Discovery → Development → Delivery) · **Software** (Analysis → Design → Development → Testing) · **Consulting** (Assessment → Strategy → Implementation → Optimization) · **Cloud migration** (Assessment → Planning → Migration → Optimization). Service pages open on their own tab; Home opens on Company.
- **Desktop:** a horizontal hairline track with numbered stations. `useScroll` on the section drives a red progress line (`scaleX`) and lights each station as it crosses, and each station's description reveals beneath it. Clicking a station scrolls to it.
- **Mobile:** a vertical track; the same scroll-linked fill runs top to bottom.
- Tab switch: the station layout animates with `layout` and the active tab underline uses `layoutId="process-tab"`.
- **A11y:** the content is a real `<ol>`, fully readable without JS or motion, and the scroll effect is decorative only.

### 6.3 Case Study Drawer (Home §05, `/portfolio`)

- **Grid:** 6 hairline cells. Each shows the mono category, title, a two-line description, and stack chips. (The card's lead-result metric was removed 2026-12 at the owner's request; results show only on the case study itself.)
- **Open:** a client-side drawer (`components/work/case-drawer.tsx`; the static export for AWS Amplify can't use intercepting routes). Clicking a case card opens a right-side drawer (full-screen sheet on mobile) and adds `?case=<slug>` to the URL, so the view is shareable and Back closes it. The card's href is the full `/portfolio/[slug]/` page, used for new tabs, crawlers and no-JS. The title and category morph from card to drawer with a shared `layoutId`.
- **Drawer structure** (D8):
  `01 // CHALLENGE` (existing description) → `02 // STACK USED` (a layered SVG with the listed technologies placed in client / service / data / infrastructure rows) → `03 // OUTCOME` (results as mono metric tiles, verbatim) → prev/next project → CTA.
- **A11y:** Radix Dialog via shadcn `Sheet`: focus trap, `Esc` closes, focus returns to the originating card, `aria-labelledby` points at the title.

### 6.4 Tactile micro-interactions (global)

| Element | Interaction |
|---|---|
| Interactive cards / cells | **Spotlight border:** a CSS custom-property radial (`--mx/--my`) set on `pointermove` and masked to the 1px border. Touch devices and reduced motion get none. |
| Primary CTA | **Magnetic pull** of ≤6px toward the cursor within a 64px radius (spring back), **press** `scale: 0.97`, and an arrow icon that nudges +2px on hover |
| Nav | Active route underline via `layoutId="nav-active"`. The header gains `--surface-1/80` + `backdrop-blur` + a bottom hairline after 8px of scroll. |
| Services menu | Hover/focus mega-panel listing the 3 services with one-line summaries (shadcn `NavigationMenu`), keyboard operable |
| Section reveal | Fade + 8px rise, once, `whileInView` with `amount: 0.3`. Never on above-the-fold content, which avoids LCP and CLS cost. |
| Stats | Numbers count up once on first view (tabular nums, so the layout doesn't shift). Reduced motion shows the final value immediately. |
| Page transitions | **Blur** (`components/motion/page-transition.tsx` + `:root[data-page-transition]` in `globals.css`): the page content blurs to 14px and fades out (280ms, ease-in), the route changes behind it, then the new page sharpens and fades in (480ms, `--ease-quint`). The fixed header stays sharp. Back/forward hide at once and sharpen in. Skipped for same-page links, the case drawer, new-tab clicks and reduced motion. Added 2026-12 at the owner's request (replaced an earlier pixel dissolve).
| First-load reveal | Pure CSS (`@keyframes page-reveal` in `globals.css`): on a full page load, main + footer sharpen in from blur(16px) / opacity 0.05 (720ms, `--ease-quint`, 40ms delay). It runs from the first paint of the static HTML, without JS, and once per load, because #main is never re-mounted. The start opacity stays above 0 on purpose: opacity-0 content holds LCP back (Lighthouse LCP went 2.1 s → 9.5 s). Off under reduced motion. Added 2026-12 at the owner's request. |
| Page preloading | `components/motion/route-preloader.tsx`, mounted in the root layout: after the first page's load event it waits for idle time and `router.prefetch`es every page in `lib/routes.ts`, two per idle slot. Top-level pages go first, then services and case studies. Later clicks render from the prefetched data, and only a small page chunk is still fetched on click. Off on Save-Data or 2G. `lib/routes.ts` is also the sitemap's page list, so a new page needs adding there once. Added 2026-12 at the owner's request. |
| Hero 3D (QX-01) | The hero drawing **is** the three.js scene (`components/blueprint/hero-scene.ts`), mounted by `hero-stage.tsx` over the drawing area of the QX-01 SVG sheet. Visitors can drag the model to orbit it (pitch held between 5° and 80°; on touch only horizontal drags rotate, so vertical swipes still scroll) and use a Zoom slider (0.75×–2.5×) with a Reset button, shown under the drawing once the 3D is live. The sheet supplies the frame, ruler, title block and the accessible title/description. The scene: an exploded isometric stack of five translucent plates (clients → integration → services → data → cloud) with wireframe nodes, and DevOps and security rails. It assembles level by level. Then web, mobile and desktop each send a request down their lane (brand red) and get a reply (blueprint blue), lighting each node they pass, and a scan plane sweeps the stack. The camera sways slowly and follows the pointer. **Loading:** three.js (~140 KB gzipped, its own chunk) starts loading as soon as the page hydrates; a faint "Rendering model…" label holds the space. Start-up is spread over short tasks: the scene builds one level per task, label textures upload as they're made, shaders compile with `compileAsync`, and each level is hidden until the intro reaches it, so GPU uploads spread over the first frames. The loop pauses off-screen. Cost on Lighthouse's throttled mobile CPU (with a GPU): TBT ~300–370 ms, performance 91–93, vs 96–100 for the 2D drawing; FCP/LCP/CLS unchanged. **2D fallback only:** the SVG's own drawing (`[data-hero-plot]`) is `display: none` and shows only if the 3D can't render: no WebGL, software-only WebGL (SwiftShader, llvmpipe: every frame would be a long task), the chunk or renderer fails, the WebGL context is lost, or there's no first frame within 10 s. Without JS it shows via `layout.tsx`'s `<noscript>` style. Reduced motion gets the 3D as one still frame. Testing: `?hero3d=force` skips the GPU check, `?hero3d=2d` forces the fallback. Added 2026-12 at the owner's request; 3D by default (not after interaction) also at their request. **Labelled as an illustration** (2026-12, owner request): the sheet is titled "QX-01 · CAPABILITY MAP" and marked "NOT TO SCALE", a caption under it reads "Illustrative only", and the SVG `<title>`/`<desc>` say the same, so it never reads as a client's real architecture. |
| Links | 1px underline that grows from left on hover; external links carry a Lucide `ArrowUpRight` |
| Home hero grid | `<BlueprintGround flashes hover />` (`components/blueprint/electron-field.tsx`). **Flashes:** random 64px cells light with a soft blueprint-blue wash and outline, then fade; a new one every 0.15–0.45 s, about 6 lit at once and never more than 10 (reduced 2026-12 at the owner's request). **Hover:** the cell under the mouse lights a little brighter (≈0.12 s in), breathes while the mouse rests on it (1.6 s period, dims to ≈55%), and fades over ≈0.9 s once the mouse moves on, leaving a short trail. Mouse and pen only; reduced motion gets neither. Added 2026-12 at the owner's request. |
| Practice icons | Home "Practices" cards use animated copies of Lucide `BrainCircuit`, `Network` and `ShieldCheck` (`components/site/practice-icons.tsx`), identical to Lucide at rest. On card hover (pure CSS in `globals.css`, "Practice icons"): the icon brightens to `--fg`, its lines redraw, then a looping brand-red signal runs along them: signals out to the brain's circuit end points, packets down the network links (the lower nodes flash on arrival), a scan circling the shield with the check drawn in red. Hover-capable pointers only; reduced motion gets none. Added 2026-12 at the owner's request. |
| Industry icons | "Industries" cards (home, Services, service pages) use animated copies of Lucide `UtensilsCrossed`, `Landmark` and `ShoppingCart` (`components/site/industry-icons.tsx`), on the same rules as the practice icons. On card hover: the lines redraw, then on a loop the fork and knife swing together twice from their handle ends, flashing red (a toast); red value rises up the bank's columns left to right and the roof lights; a red item drops into the cart, which dips while its wheels flash. Added 2026-12 at the owner's request. |
| Offering icons | Custom Software "Offerings" cards use animated copies of Lucide `Globe`, `Smartphone`, `Monitor`, `Database`, `Workflow` and `Cable` (`components/site/offering-icons.tsx`), on the same rules as the practice icons. On card hover the lines redraw, then on a loop: a red meridian sweeps across the globe (it turns); the phone buzzes and a red notification badge pops with a ping ring; red lines of code type out on the monitor; a red scan line sweeps down the database; the workflow's first stage lights, a packet runs the link and the second stage lights with a check; data runs along the cable from plug to plug, lighting the pins. The other services' offerings keep plain Lucide icons. Added 2026-12 at the owner's request. |
| Consulting icons | IT Consulting "Consulting areas" cards use animated copies of Lucide `Compass`, `Server`, `CloudUpload`, `ChartColumn` and `ScanSearch` (`components/site/consulting-icons.tsx`), and Cybersecurity reuses the practice `ShieldCheck`, on the same rules as the practice icons. On card hover the lines redraw, then on a loop: the compass needle swings in red to find a heading and settles; the server's status lights blink in turn with activity running across each rack; the upload arrow lifts into the cloud and rises again from below; the chart's bars dip and rebound in turn; the magnifier roams the scan frame and the corners light. Added 2026-12 at the owner's request. |
| Other card icons | Every remaining card icon is animated the same way (`components/site/business-icons.tsx`, `people-icons.tsx`, `innovation-icons.tsx`, `contact-icons.tsx`; CSS in `globals.css`, "More card icons"). Cloud Services: Layers float up in a wave; Lock's shackle lifts and snaps shut; a pulse runs along ChartLine's trend and across Activity's trace (CloudUpload and Workflow reuse the consulting and offering icons). Cloud and consulting benefits/principles: a coin drops into PiggyBank and it dips; a pulse climbs TrendingUp and its arrowhead nudges forward (ShieldCheck reused). IT Consulting "Why"/"Principles" and About "Core values": Target's rings light inward and the bullseye pops; Zap flickers with a charge circling it; Lightbulb lights with rays pulsing out; Handshake shakes; a star shines in Trophy's cup with a glint running round it. Careers: text appears on BookOpen's pages; Scale's beam tips, the pans see-saw and it settles; Users nod in turn; the front coin of Coins flips; HeartPulse beats twice with a pulse running through; GraduationCap is tossed and caught; HouseWifi's signal pulses outward. Innovation: bubbles rise in FlaskConical; Sparkles twinkle in turn; the loose block of Blocks lifts and settles back; electrons circle Atom's orbits. Contact: Mail's flap opens; Phone rings with signal waves; MapPin drops with a ripple; Clock's minute hand sweeps round. UI icons (arrows, checks) are not card icons and stay plain Lucide. Added 2026-12 at the owner's request. |
| Tech logos | Tech Stack cards show each technology's official logo (`components/site/tech-logo.tsx`, shapes in `content/tech-logos.ts`: Simple Icons, CC0, and Devicon, MIT, for AWS), in `--fg` at rest so the grid stays calm. On card hover a logo takes its brand colour (React cyan, Python blue, Redis red…). Brands whose colour is under 3:1 on the tiles (Next.js, Rust, Elasticsearch) stay light; AWS keeps its wordmark light and turns only its smile orange. Logos are decorative (`aria-hidden`); the card names the technology. Added 2026-12 at the owner's request. |
| Focus | `:focus-visible`: 2px `--focus` ring with 2px offset, on every interactive element |

Icons: **Lucide React only**, `strokeWidth={1.5}`, sizes 16 / 20 / 24, `aria-hidden` unless standalone (then `aria-label`). The animated card icons (`components/site/*-icons.tsx`) are the one exception: they redraw Lucide's own paths, so they match the set.

---

## 7. Shared components

```
app/
  layout.tsx            fonts, metadata base, JSON-LD, header/footer
  page.tsx              Home
  services/page.tsx  services/[slug]/page.tsx (3, statically generated)
  tech-stack/ portfolio/(page, [slug]) innovation/ about/ careers/ contact/
  sitemap.ts robots.ts opengraph-image.tsx (per-route blueprint OG cards via next/og)
components/
  ui/                   shadcn: button, sheet, dialog, tabs, accordion, navigation-menu, input, textarea, label
  site/                 header, footer, mobile-nav, section (index + title), cta-band, logo (reversed SVG)
  blueprint/            grid-background, hero-diagram (+ hero-stage, hero-scene: 3D), capability-blueprint, service-diagrams/*, stack-diagram
  process/              process-timeline
  work/                 case-card, case-drawer, case-view
  motion/               spotlight, magnetic, reveal, count-up, motion-provider (LazyMotion)
content/                company.ts, services.ts, processes.ts, case-studies.ts, tech.ts, innovation.ts, careers.ts
lib/                    utils (cn), SEO helpers, OG renderer, routes (every page: sitemap + preloader)
```
- **Content is typed data in `content/`**. Components never hard-code business facts, so a stat or address changes in one place.
- Server Components by default. Client islands only for the header (scroll state), Capability Blueprint, Process Timeline, drawer, blueprint loops and motion wrappers.

---

## 8. Performance, SEO and accessibility targets

- **Lighthouse ≥ 95** (Performance, Accessibility, Best Practices, SEO) on mobile for Home, Portfolio and Contact.
- All routes are statically generated. The hero visual is inline SVG with no raster images above the fold, so LCP is the H1 text. Fonts are preloaded with `adjustFontFallback`, giving CLS ≈ 0.
- `next/image` for any raster asset (OG and logo PNG fallbacks).
- **Metadata:** per-page `title` template `%s · Quantix Global`, description, canonical `https://quantix.global/...`, OpenGraph and Twitter cards with generated 1200×630 blueprint images. JSON-LD: `Organization` + `LocalBusiness` (address, phone, email, hours) and `CreativeWork` per case study.
- Semantic landmarks (`header/nav/main/section/footer`), one `h1` per page, a skip link, logical heading order and `lang="en"`.
- **WCAG 2.2 AA:** contrast as specified in §3, targets ≥ 24×24px (44px on touch), visible focus everywhere, form errors announced via `aria-live`, and no information conveyed by color or motion alone.

---

## 9. Phase plan after approval

1. **Phase 2 (Build):** scaffold Next.js (App Router, React 19, TS, Tailwind v4, shadcn, Lucide, motion), set up tokens and fonts, write the content files, build components, then build the pages.
2. **Phase 3 (Visual QA):** run the dev server, take screenshots at 1440 / 768 / 390, check layout shifts, truncation, contrast (scripted) and animation smoothness, and fix what I find. Then report with screenshots.
