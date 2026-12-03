# Clouditech Website

Marketing and portfolio site for **Clouditech Information Technology Solutions**, a founder-led Azure managed services provider. Built with [Astro](https://astro.build) and Tailwind CSS v4, deployed to Azure Static Web Apps.

## Getting started

Requires **Node.js 22.18 or later**.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build to dist/
npm run preview   # serve the production build
npm run icons     # regenerate favicon set from public/favicon.svg
npm run og        # regenerate Open Graph images from src/data
```

## Structure

- `src/data/`: **content source of truth** (`site.ts`, `services.ts`, `projects.ts`)
- `src/pages/`: routes (home, services + `[slug]`, projects + `[slug]`, about, contact, 404, `sitemap.xml`)
- `src/layouts/Layout.astro`: SEO/OG meta, JSON-LD, theme bootstrap, view transitions, cursor
- `src/components/`: Nav (glass pill + mobile dock), Footer (wordmark), Logo, ThemeSwitch, PageHeader, SectionHead, ServiceRows, WorkCard, ProjectCard, Shot, Ticker, BeforeAfter, CtaBig, Icon
- `src/scripts/motion.ts`: all motion and interaction; `src/scripts/theme.ts`: light/dark/system
- `src/styles/global.css`: design system ("Signal / Noir")
- `src/assets/projects/`: optional high-res screenshots, optimised to AVIF/WebP at build time

## Design system: "Signal / Noir"

| Token | Light | Dark |
|---|---|---|
| Paper | `#f1efe8` | `#0d0d0c` |
| Ink | `#11110f` | `#efede6` |
| Volt (accent fill) | `#c6f432` | `#d4ff3a` |
| Signal (cursor/dots) | `#ff4f1f` | `#ff6a3d` |

- Type: **Unbounded** (display), **Space Grotesk** (body), **EB Garamond Italic** (accent words), **IBM Plex Mono** (labels). Self-hosted via Fontsource.
- Mark: the "stack" logo (three descending volt bars + signal cursor). Source: `public/favicon.svg` and `src/components/Logo.astro`.
- Accent words use `<em class="it">…</em>` (italic serif with a volt marker in light mode).

## Motion

CSS + vanilla TypeScript, no libraries. Word-mask heading reveals, scroll-scrubbed statement, velocity marquee, hero drift, typing terminal, sticky stacked case studies, process rail, floating hover card, magnetic buttons, liquid button fills, text roll links, custom cursor, page wipe transitions, and circular theme reveal. `prefers-reduced-motion` turns all of it off; `prefers-reduced-transparency` removes glass blur.

## Deployment

`.github/workflows/azure-static-web-apps-*.yml` runs `npm ci && npm run build` and uploads `dist/` (`skip_app_build: true`).

## Before production launch

1. Set `schedulerUrl` in `src/data/site.ts`. Until then, booking CTAs fall back to email.
2. Add verified `metrics` in `projects.ts` and approved `testimonials` in `site.ts`.
3. Confirm certifications, registrations, coverage, and availability claims.
4. Contact form opens a pre-filled email. For server-side capture, add an Azure Functions API and update the CSP.
5. Submit `/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
