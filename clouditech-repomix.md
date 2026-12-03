This file is a merged representation of a subset of the codebase, containing specifically included files and files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
- Pay special attention to the Repository Description. These contain important context and guidelines specific to this project.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: src/**, .github/workflows/**, astro.config.*, package.json, tsconfig.json, README.md, .gitignore, public/staticwebapp.config.json, public/robots.txt, public/site.webmanifest, repomix.config.json
- Files matching these patterns are excluded: node_modules/**, dist/**, .astro/**, .git/**, .build-tmp/**, .copilot-azure/**, .github/prompts/**, coverage/**, .nyc_output/**, .turbo/**, .cache/**, tmp/**, temp/**, *.log, npm-debug.log*, yarn-error.log*, package-lock.json, repomix-output.*, clouditech-repomix.md, public/assets/**, public/*.png, **/*.png, **/*.jpg, **/*.jpeg, **/*.gif, **/*.webp, **/*.avif, **/*.ico, **/*.bmp, **/*.tif, **/*.tiff, **/*.mp4, **/*.webm, **/*.mov, **/*.mp3, **/*.wav, **/*.woff, **/*.woff2, **/*.ttf, **/*.otf, **/*.eot, .env, .env.*, *.env, *.pem, *.key, *.pfx, *.p12, *.crt, *.cer, *.jks, *.keystore, id_rsa*, id_ed25519*, .npmrc, .netrc, .git-credentials, *secret*, *credential*, *.token
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# User Provided Header
Clouditech marketing site — Astro 7 static site (SSG), Tailwind CSS v4, deployed to Azure Static Web Apps.

CONTEXT FOR THE READER:
- There is NO backend, database, or API layer. Every page is prerendered at build time into dist/.
- The app is organised as a one-way dependency chain: src/data -> src/pages -> src/components. src/data/*.ts is the content source of truth; page and component markup rarely needs editing for content changes.
- Routing is file-based under src/pages, including dynamic routes src/pages/services/[slug].astro and src/pages/projects/[slug].astro, both generated from src/data. src/pages/sitemap.xml.ts emits the sitemap at build time.
- All client behaviour lives in src/scripts/motion.ts (nav state, IntersectionObserver reveals, counters, card tilt). No client-side framework, no animation library.
- Design tokens and utilities live in src/styles/global.css via Tailwind v4 @theme.
- Deployment path: source -> npm run build (astro check + astro build) -> dist/ -> .github/workflows/azure-static-web-apps-*.yml -> Azure Static Web Apps (skip_app_build: true).
- Runtime security headers, CSP, caching, and the 404 rewrite are configured in public/staticwebapp.config.json.

WHAT IS INTENTIONALLY ABSENT:
Binary assets under public/assets (logos, icons, project screenshots) and public/*.png are excluded to keep the snapshot text-only. Their usage is still visible in code as URL strings such as '/assets/projects/request-hub.webp'. package-lock.json is excluded; declared dependency ranges are in package.json. Local agent/session state (.copilot-azure), vendored prompt libraries (.github/prompts), and build/cache output (.build-tmp, dist, .astro) are excluded as non-application content.

# Directory Structure
````
.github/
  workflows/
    azure-static-web-apps-mango-mushroom-0ce333100.yml
public/
  robots.txt
  site.webmanifest
  staticwebapp.config.json
src/
  components/
    BeforeAfter.astro
    CtaBand.astro
    Footer.astro
    HeroNetwork.astro
    Icon.astro
    Nav.astro
    PageHeader.astro
    ProjectCard.astro
    ProjectPreview.astro
    SectionHeading.astro
    ServicesExplorer.astro
  data/
    projects.ts
    services.ts
    site.ts
  layouts/
    Layout.astro
  pages/
    projects/
      [slug].astro
      index.astro
    services/
      [slug].astro
      index.astro
    404.astro
    about.astro
    contact.astro
    index.astro
    sitemap.xml.ts
  scripts/
    motion.ts
  styles/
    global.css
.gitignore
astro.config.mjs
package.json
README.md
repomix.config.json
tsconfig.json
````

# Files

## File: repomix.config.json
````json
{
  "$schema": "https://repomix.com/schemas/latest/schema.json",
  "input": {
    "maxFileSize": 1048576
  },
  "output": {
    "filePath": "clouditech-repomix.md",
    "style": "markdown",
    "filePathStyle": "target-relative",
    "fileSummary": true,
    "directoryStructure": true,
    "files": true,
    "removeComments": false,
    "removeEmptyLines": false,
    "compress": false,
    "showLineNumbers": false,
    "copyToClipboard": false,
    "topFilesLength": 10,
    "headerText": "Clouditech marketing site — Astro 7 static site (SSG), Tailwind CSS v4, deployed to Azure Static Web Apps.\n\nCONTEXT FOR THE READER:\n- There is NO backend, database, or API layer. Every page is prerendered at build time into dist/.\n- The app is organised as a one-way dependency chain: src/data -> src/pages -> src/components. src/data/*.ts is the content source of truth; page and component markup rarely needs editing for content changes.\n- Routing is file-based under src/pages, including dynamic routes src/pages/services/[slug].astro and src/pages/projects/[slug].astro, both generated from src/data. src/pages/sitemap.xml.ts emits the sitemap at build time.\n- All client behaviour lives in src/scripts/motion.ts (nav state, IntersectionObserver reveals, counters, card tilt). No client-side framework, no animation library.\n- Design tokens and utilities live in src/styles/global.css via Tailwind v4 @theme.\n- Deployment path: source -> npm run build (astro check + astro build) -> dist/ -> .github/workflows/azure-static-web-apps-*.yml -> Azure Static Web Apps (skip_app_build: true).\n- Runtime security headers, CSP, caching, and the 404 rewrite are configured in public/staticwebapp.config.json.\n\nWHAT IS INTENTIONALLY ABSENT:\nBinary assets under public/assets (logos, icons, project screenshots) and public/*.png are excluded to keep the snapshot text-only. Their usage is still visible in code as URL strings such as '/assets/projects/request-hub.webp'. package-lock.json is excluded; declared dependency ranges are in package.json. Local agent/session state (.copilot-azure), vendored prompt libraries (.github/prompts), and build/cache output (.build-tmp, dist, .astro) are excluded as non-application content.",
    "tokenCountTree": 10
  },
  "include": [
    "src/**",
    ".github/workflows/**",
    "astro.config.*",
    "package.json",
    "tsconfig.json",
    "README.md",
    ".gitignore",
    "public/staticwebapp.config.json",
    "public/robots.txt",
    "public/site.webmanifest",
    "repomix.config.json"
  ],
  "ignore": {
    "useGitignore": true,
    "useDefaultPatterns": true,
    "customPatterns": [
      "node_modules/**",
      "dist/**",
      ".astro/**",
      ".git/**",
      ".build-tmp/**",
      ".copilot-azure/**",
      ".github/prompts/**",
      "coverage/**",
      ".nyc_output/**",
      ".turbo/**",
      ".cache/**",
      "tmp/**",
      "temp/**",
      "*.log",
      "npm-debug.log*",
      "yarn-error.log*",
      "package-lock.json",
      "repomix-output.*",
      "clouditech-repomix.md",
      "public/assets/**",
      "public/*.png",
      "**/*.png",
      "**/*.jpg",
      "**/*.jpeg",
      "**/*.gif",
      "**/*.webp",
      "**/*.avif",
      "**/*.ico",
      "**/*.bmp",
      "**/*.tif",
      "**/*.tiff",
      "**/*.mp4",
      "**/*.webm",
      "**/*.mov",
      "**/*.mp3",
      "**/*.wav",
      "**/*.woff",
      "**/*.woff2",
      "**/*.ttf",
      "**/*.otf",
      "**/*.eot",
      ".env",
      ".env.*",
      "*.env",
      "*.pem",
      "*.key",
      "*.pfx",
      "*.p12",
      "*.crt",
      "*.cer",
      "*.jks",
      "*.keystore",
      "id_rsa*",
      "id_ed25519*",
      ".npmrc",
      ".netrc",
      ".git-credentials",
      "*secret*",
      "*credential*",
      "*.token"
    ]
  },
  "security": {
    "enableSecurityCheck": true
  },
  "tokenCount": {
    "encoding": "o200k_base"
  }
}
````

## File: public/robots.txt
````
User-agent: *
Allow: /

# Sitemap for Google Search Console & Bing Webmaster Tools
Sitemap: https://clouditechsolution.com/sitemap.xml
````

## File: public/site.webmanifest
````
{
  "name": "Clouditech Information Technology Solutions",
  "short_name": "Clouditech",
  "description": "Clouditech provides managed Microsoft Azure architecture, migration, monitoring, security, and DevOps automation services for growing businesses.",
  "id": "/",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#f7f8f5",
  "theme_color": "#f7f8f5",
  "icons": [
    {"src": "/assets/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
    {"src": "/assets/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
    {"src": "/assets/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
  ]
}
````

## File: public/staticwebapp.config.json
````json
{
  "routes": [
    {
      "route": "/index.html",
      "redirect": "/",
      "statusCode": 301
    },
    {
      "route": "/_astro/*",
      "headers": {
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    }
  ],
  "responseOverrides": {
    "404": {
      "rewrite": "/404.html"
    }
  },
  "globalHeaders": {
    "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; upgrade-insecure-requests",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), geolocation=(), microphone=()"
  },
  "mimeTypes": {
    ".webmanifest": "application/manifest+json",
    ".xml": "application/xml"
  }
}
````

## File: src/components/BeforeAfter.astro
````astro
---
// Draggable before/after comparison. A native range input drives the split, so it works with keyboard and screen readers.
interface Props {
  before: string[];
  after: string[];
  label: string;
}
const { before, after, label } = Astro.props;
const id = `ba-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
---

<div class="ba relative overflow-hidden rounded-[var(--radius-card)] border border-line" style="--pos:50%">
  <div class="ba-pane ba-after grid content-center gap-3 bg-gradient-to-br from-primary to-[#0b5f8f] p-8 text-white sm:p-12" aria-hidden="true">
    <p class="text-right font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white/80">After</p>
    <ul class="grid gap-3 justify-self-end text-right">
      {after.map((a) => <li class="font-display text-lg font-semibold sm:text-xl">{a}</li>)}
    </ul>
  </div>
  <div class="ba-pane ba-before absolute inset-0 grid content-center gap-3 bg-[#e9eef4] p-8 text-ink sm:p-12" aria-hidden="true">
    <p class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Before</p>
    <ul class="grid gap-3">
      {before.map((b) => <li class="font-display text-lg font-semibold text-muted sm:text-xl">{b}</li>)}
    </ul>
  </div>
  <span class="ba-handle pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgb(14_30_54/0.15)]" aria-hidden="true">
    <span class="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-lg">
      <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18l-6-6 6-6M15 6l6 6-6 6" /></svg>
    </span>
  </span>
  <label class="sr-only" for={id}>Compare before and after: {label}</label>
  <input id={id} type="range" min="0" max="100" value="50" class="ba-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
  <div class="sr-only">
    <p>Before:</p><ul>{before.map((b) => <li>{b}</li>)}</ul>
    <p>After:</p><ul>{after.map((a) => <li>{a}</li>)}</ul>
  </div>
</div>

<style>
  .ba-after { min-height: 18rem; }
  .ba-before { clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
  .ba-handle { left: var(--pos); }
  .ba:has(.ba-range:focus-visible) { outline: 3px solid var(--color-primary); outline-offset: 3px; }
</style>

<script>
  document.addEventListener('astro:page-load', () => {
    document.querySelectorAll<HTMLElement>('.ba').forEach((root) => {
      const range = root.querySelector<HTMLInputElement>('.ba-range');
      range?.addEventListener('input', () => root.style.setProperty('--pos', `${range.value}%`));
    });
  });
</script>
````

## File: src/components/CtaBand.astro
````astro
---
import Icon from './Icon.astro';
import { bookingHref, site } from '../data/site';

interface Props {
  title?: string;
  text?: string;
  cta?: string;
}
const {
  title = 'Let’s map your next move on Azure.',
  text = 'Bring the current state, the next project, or the problem keeping your team busy. The first conversation is free and focused on the most useful next step.',
  cta = 'Start your cloud roadmap',
} = Astro.props;
---

<section class="section-pad !pt-8" aria-labelledby="cta-title">
  <div class="wrap">
    <div class="cta relative isolate overflow-hidden rounded-[2rem] px-7 py-14 text-white sm:px-14 sm:py-20" data-reveal>
      <div class="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky">Start a conversation</p>
          <h2 id="cta-title" class="mt-4 text-3xl font-bold !text-white sm:text-4xl">{title}</h2>
          <p class="mt-4 max-w-xl text-lg text-white/80">{text}</p>
        </div>
        <div class="flex flex-col gap-4 lg:items-end">
          <a href={bookingHref} class="btn btn-light !min-h-12 !px-6 !text-base">{cta} <Icon name="arrowRight" /></a>
          <a href={`mailto:${site.email}`} class="inline-flex items-center gap-2 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"><Icon name="mail" class="size-4" />{site.email}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .cta {
    background:
      radial-gradient(40rem 20rem at 100% 0%, rgb(124 196 255 / 0.35), transparent 60%),
      radial-gradient(30rem 20rem at 0% 100%, rgb(11 143 131 / 0.45), transparent 60%),
      linear-gradient(135deg, #0e1e36, #12346a);
  }
  .cta::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: radial-gradient(rgb(255 255 255 / 0.12) 1px, transparent 1px);
    background-size: 22px 22px;
    mask-image: linear-gradient(90deg, transparent, #000);
  }
</style>
````

## File: src/components/Footer.astro
````astro
---
import Icon from './Icon.astro';
import { site, nav } from '../data/site';
import { services } from '../data/services';
const year = new Date().getFullYear();
---

<footer class="border-t border-line bg-white/60">
  <div class="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
    <div>
      <a href="/" class="flex items-center gap-2.5 font-display text-lg font-bold text-ink no-underline" aria-label="Clouditech home">
        <img src="/assets/logo-mark.svg" width="32" height="32" alt="" loading="lazy" />
        <span>Clouditech</span>
      </a>
      <p class="mt-4 max-w-xs text-sm text-muted">{site.tagline}</p>
    </div>
    <div>
      <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Services</h2>
      <ul class="mt-4 grid gap-2 text-sm">
        {services.map((s) => <li><a class="text-ink no-underline hover:text-primary" href={`/services/${s.slug}/`}>{s.title}</a></li>)}
      </ul>
    </div>
    <div>
      <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Company</h2>
      <ul class="mt-4 grid gap-2 text-sm">
        {nav.map((n) => <li><a class="text-ink no-underline hover:text-primary" href={n.href}>{n.label}</a></li>)}
      </ul>
    </div>
    <div>
      <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Contact</h2>
      <ul class="mt-4 grid gap-3 text-sm">
        <li><a class="inline-flex items-center gap-2 text-ink no-underline hover:text-primary" href={`mailto:${site.email}`}><Icon name="mail" class="size-4 text-primary" />{site.email}</a></li>
        <li><a class="inline-flex items-center gap-2 text-ink no-underline hover:text-primary" href={site.phoneHref}><Icon name="phone" class="size-4 text-primary" />{site.phone}</a></li>
        <li class="inline-flex items-center gap-2 text-ink"><Icon name="mapPin" class="size-4 text-primary" />{site.location}</li>
        <li><a class="inline-flex items-center gap-2 text-ink no-underline hover:text-primary" href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" class="size-4 text-primary" />GitHub</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
    <span>© {year} {site.legalName}</span>
    <span>{site.registration}</span>
  </div>
</footer>
````

## File: src/components/HeroNetwork.astro
````astro
---
// Animated node network echoing the C-path logo nodes. Lightweight canvas, no library.
// Static frame for reduced motion; paused off-screen or in background tabs.
---

<div class="hero-network pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
  <canvas data-network class="absolute inset-0 h-full w-full"></canvas>
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-canvas)_85%)]"></div>
</div>

<script>
  type Node = { x: number; y: number; vx: number; vy: number; r: number; c: string };

  function start(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#1769e0', '#0b8f83', '#7cc4ff'];
    const LINK = 140;
    const FRAME_MS = 1000 / 30;

    let w = 0, h = 0, dpr = 1;
    let nodes: Node[] = [];
    let raf = 0, last = 0, running = false;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(60, Math.round((w * h) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1.2,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const ox = pointer.x * 8, oy = pointer.y * 8;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(23,105,224,${0.18 * (1 - d / LINK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x + ox, a.y + oy);
            ctx.lineTo(b.x + ox, b.y + oy);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.c;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(n.x + ox, n.y + oy, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20 || n.x > w + 20) n.vx *= -1;
        if (n.y < -20 || n.y > h + 20) n.vy *= -1;
      }
      draw();
    };

    const play = () => {
      if (reduce || running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };
    const onVisibility = () => (document.hidden ? pause() : visible && play());

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible && !document.hidden ? play() : pause();
    });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    io.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }

  let stop: (() => void) | undefined;
  document.addEventListener('astro:page-load', () => {
    stop?.();
    const canvas = document.querySelector<HTMLCanvasElement>('[data-network]');
    stop = canvas ? start(canvas) : undefined;
  });
</script>
````

## File: src/components/Nav.astro
````astro
---
import Icon from './Icon.astro';
import { nav, bookingHref } from '../data/site';

const path = Astro.url.pathname.replace(/\/?$/, '/');
const isActive = (href: string) => path.startsWith(href);
---

<header id="site-nav" class="fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] data-[scrolled=true]:glass data-[scrolled=true]:border-x-0 data-[scrolled=true]:border-t-0 data-[hidden=true]:-translate-y-full">
  <nav class="wrap flex h-[4.5rem] items-center justify-between gap-6" aria-label="Primary">
    <a href="/" class="flex items-center gap-2.5 font-display text-lg font-bold text-ink no-underline" aria-label="Clouditech home" transition:name="brand">
      <img src="/assets/logo-mark.svg" width="34" height="34" alt="" />
      <span>Clouditech</span>
    </a>

    <div id="nav-links" class="nav-links">
      <ul class="flex flex-col gap-1 md:flex-row md:items-center md:gap-1">
        {nav.map((item) => (
          <li>
            <a
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              class="nav-link relative block rounded-full px-4 py-2.5 text-[0.95rem] font-medium text-muted no-underline transition-colors hover:text-ink aria-[current=page]:text-ink"
            >{item.label}</a>
          </li>
        ))}
      </ul>
      <a href={bookingHref} class="btn btn-primary mt-4 md:hidden">Book a free assessment <Icon name="arrowRight" /></a>
    </div>

    <div class="flex items-center gap-2">
      <a href={bookingHref} class="btn btn-primary max-md:hidden">Book a free assessment <Icon name="arrowRight" /></a>
      <button id="menu-button" type="button" class="grid size-11 place-items-center rounded-full border border-line bg-white/80 text-ink md:hidden" aria-controls="nav-links" aria-expanded="false" aria-label="Open navigation menu">
        <Icon name="menu" class="size-5 menu-open-hide" />
        <Icon name="x" class="size-5 menu-open-show" />
      </button>
    </div>
  </nav>
</header>

<style>
  .nav-link::after {
    content: '';
    position: absolute;
    left: 1rem;
    right: 1rem;
    bottom: 0.35rem;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-cyan));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--dur-base) var(--ease-out-expo);
  }
  .nav-link:hover::after,
  .nav-link[aria-current='page']::after { transform: scaleX(1); }

  .menu-open-show { display: none; }
  [aria-expanded='true'] .menu-open-show { display: block; }
  [aria-expanded='true'] .menu-open-hide { display: none; }

  @media (max-width: 767.98px) {
    .nav-links {
      position: absolute;
      inset: 4.5rem 0.75rem auto;
      display: flex;
      flex-direction: column;
      padding: 1rem;
      border-radius: var(--radius-card);
      background: rgb(255 255 255 / 0.96);
      border: 1px solid var(--color-line);
      box-shadow: var(--shadow-lift);
      transform-origin: top;
      animation: menu-in var(--dur-base) var(--ease-out-expo);
    }
    .nav-links[hidden] { display: none; }
  }
  @media (min-width: 768px) {
    .nav-links { display: flex !important; }
  }
  @keyframes menu-in { from { opacity: 0; transform: translateY(-8px) scale(0.98); } }
</style>
````

## File: src/components/PageHeader.astro
````astro
---
interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
}
const { eyebrow, title, intro } = Astro.props;
---

<section class="bg-aurora relative overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
  <div class="wrap">
    {Astro.slots.has('before') && <div class="mb-8"><slot name="before" /></div>}
    <p class="eyebrow page-in">{eyebrow}</p>
    <h1 class="page-in mt-5 max-w-4xl text-4xl font-extrabold sm:text-5xl lg:text-6xl" style="animation-delay:80ms">
      <slot name="title">{title}</slot>
    </h1>
    {intro && <p class="page-in mt-6 max-w-2xl text-lg text-muted sm:text-xl" style="animation-delay:160ms">{intro}</p>}
    <slot />
  </div>
</section>

<style>
  .page-in { animation: page-in 800ms var(--ease-out-expo) both; }
  @keyframes page-in { from { opacity: 0; transform: translateY(14px); } }
</style>
````

## File: src/components/ProjectPreview.astro
````astro
---
import Icon from './Icon.astro';
import type { Project } from '../data/projects';

interface Props {
  project: Project;
}
const { project: p } = Astro.props;
const host = p.url ? new URL(p.url).hostname : '';
const Tag = p.url ? 'a' : 'div';
---

<Tag
  href={p.url}
  target={p.url ? '_blank' : undefined}
  rel={p.url ? 'noopener noreferrer' : undefined}
  aria-label={p.url ? `Preview ${p.title} — visit live site (opens in a new tab)` : undefined}
  class="project-preview-link block overflow-hidden text-ink no-underline"
  style={`--accent:${p.accent}`}
>
  <div class="project-preview">
    <div class="preview-toolbar" aria-hidden="true">
      <span class="preview-dots"><i></i><i></i><i></i></span>
      <span class="preview-address">{host || p.category}</span>
      {p.url && <Icon name="arrowUpRight" class="size-3.5 shrink-0 text-muted" />}
    </div>
    <div class="preview-screen">
      {p.image ? (
        <img src={p.image} alt={`${p.title} ${p.previewLabel ? 'illustration' : 'website screenshot'}`} loading="lazy" decoding="async" width="1440" height="1000" />
      ) : (
        <div class="preview-placeholder">
          <Icon name="code" class="size-10" />
          <span>{p.title}</span>
          <span class="text-sm font-normal opacity-80">{p.highlight}</span>
        </div>
      )}
    </div>
    <div class="preview-caption">
      <span>{p.previewLabel || (p.image ? 'Website preview' : p.category)}</span>
      {p.url && <span class="inline-flex items-center gap-1">Open site <Icon name="arrowUpRight" class="size-3.5" /></span>}
    </div>
  </div>
</Tag>

<style>
  .project-preview { background: #f5f8fc; }
  .preview-toolbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 2.75rem;
    padding: 0.65rem 1rem;
    border-bottom: 1px solid var(--color-line);
    background: white;
  }
  .preview-dots { display: flex; gap: 0.25rem; flex-shrink: 0; }
  .preview-dots i { width: 0.4rem; height: 0.4rem; border-radius: 50%; background: #cbd5e1; }
  .preview-address { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--font-mono); font-size: 0.65rem; color: var(--color-muted); }
  .preview-screen { aspect-ratio: 36 / 25; overflow: hidden; }
  .preview-screen img { display: block; width: 100%; height: 100%; object-fit: contain; }
  .preview-placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; height: 100%; padding: 1.5rem; text-align: center; font-weight: 700; color: white; background: linear-gradient(135deg, var(--accent), #0e1e36); }
  .preview-caption { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.65rem 1rem; border-top: 1px solid var(--color-line); color: var(--color-muted); font-size: 0.7rem; }
  .project-preview-link:hover .preview-caption { color: var(--color-primary); }
  a.project-preview-link:focus-visible { outline: 3px solid var(--color-primary); outline-offset: -3px; }
</style>
````

## File: src/components/SectionHeading.astro
````astro
---
interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  center?: boolean;
}
const { eyebrow, title, intro, id, center = false } = Astro.props;
---

<div class:list={['max-w-3xl', center && 'mx-auto text-center']} data-reveal>
  <p class="eyebrow">{eyebrow}</p>
  <h2 id={id} class="mt-4 text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">{title}</h2>
  {intro && <p class="mt-4 text-lg text-muted">{intro}</p>}
</div>
````

## File: src/components/ServicesExplorer.astro
````astro
---
import Icon from './Icon.astro';
import { services, journey } from '../data/services';
import { projects } from '../data/projects';
import { bookingHref } from '../data/site';
---

<div class="services-explorer mt-12 grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]" data-reveal>
  <div role="tablist" aria-label="Services" aria-orientation="vertical" class="tablist -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
    {services.map((s, i) => (
      <button
        role="tab"
        type="button"
        id={`tab-${s.slug}`}
        aria-controls={`panel-${s.slug}`}
        aria-selected={i === 0 ? 'true' : 'false'}
        tabindex={i === 0 ? 0 : -1}
        class="tab group icon-anim flex min-h-14 shrink-0 items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-left transition-[background-color,border-color,box-shadow] duration-300"
      >
        <span class="icon-tile !size-10 shrink-0"><Icon name={s.icon} /></span>
        <span class="whitespace-nowrap font-display font-semibold text-ink lg:whitespace-normal">{s.title}</span>
        <Icon name="arrowRight" class="tab-arrow ml-auto hidden size-4 text-primary lg:block" />
      </button>
    ))}
  </div>

  <div class="card relative min-h-[26rem] !p-0">
    {services.map((s, i) => {
      const related = projects.find((p) => p.slug === s.relatedProject);
      return (
        <section
          role="tabpanel"
          id={`panel-${s.slug}`}
          aria-labelledby={`tab-${s.slug}`}
          tabindex="0"
          hidden={i !== 0}
          class="panel grid gap-8 p-7 sm:p-10 md:grid-cols-[1.2fr_1fr]"
        >
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan-text">{s.title}</p>
            <h3 class="mt-3 text-2xl font-bold sm:text-3xl">{s.headline}</h3>
            <p class="mt-4 text-muted">{s.summary}</p>
            <ul class="mt-6 grid gap-3">
              {s.outcomes.map((o) => (
                <li class="flex gap-3 text-[0.95rem]">
                  <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan-text"><Icon name="check" class="size-3.5" strokeWidth={2.5} /></span>
                  {o}
                </li>
              ))}
            </ul>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href={`/services/${s.slug}/`} class="btn btn-primary">Explore {s.short} <Icon name="arrowRight" /></a>
              {related ? (
                <a href={`/projects/${related.slug}/`} class="btn btn-secondary">See {related.title}</a>
              ) : (
                <a href={bookingHref} class="btn btn-secondary">Talk to an engineer</a>
              )}
            </div>
          </div>
          <div class="rounded-2xl border border-line bg-white/70 p-6">
            <h4 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">What you get</h4>
            <ul class="mt-4 grid gap-2.5 text-sm">
              {s.deliverables.map((d) => <li class="flex items-center gap-2.5"><span class="size-1.5 rounded-full bg-primary"></span>{d}</li>)}
            </ul>
            <h4 class="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Typical stack</h4>
            <ul class="mt-3 flex flex-wrap gap-1.5">
              {s.stack.map((t) => <li class="badge">{t}</li>)}
            </ul>
          </div>
        </section>
      );
    })}
  </div>
</div>

<ol class="journey mt-10 grid grid-cols-5 gap-2" aria-label="Cloud journey">
  {journey.map((stage, i) => {
    const svc = services.find((s) => s.stage === stage);
    return (
      <li class="journey-step relative text-center" data-reveal={String(i)} data-stage-for={svc?.slug}>
        <span class="journey-dot mx-auto grid size-9 place-items-center rounded-full border-2 border-line bg-white font-mono text-xs font-bold text-muted transition-all duration-300">{i + 1}</span>
        <span class="mt-2 block text-xs font-semibold text-muted sm:text-sm">{stage}</span>
      </li>
    );
  })}
</ol>

<style>
  .tab:hover { background: rgb(255 255 255 / 0.6); }
  .tab[aria-selected='true'] {
    background: var(--glass-bg);
    border-color: var(--glass-border);
    box-shadow: var(--shadow-glass);
  }
  .tab-arrow { opacity: 0; transform: translateX(-6px); transition: opacity var(--dur-base), transform var(--dur-base) var(--ease-out-expo); }
  .tab[aria-selected='true'] .tab-arrow { opacity: 1; transform: none; }
  .tablist { scrollbar-width: none; }

  .panel:not([hidden]) { animation: panel-in var(--dur-base) var(--ease-out-expo); }
  @keyframes panel-in { from { opacity: 0; transform: translateY(8px); } }

  .journey-step:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 1.125rem;
    left: calc(50% + 1.375rem);
    right: calc(-50% + 1.375rem);
    height: 2px;
    background: var(--color-line);
  }
  .journey-step.is-active .journey-dot {
    border-color: var(--color-primary);
    background: var(--color-primary);
    color: #fff;
    box-shadow: 0 0 0 6px rgb(23 105 224 / 0.15);
  }
  .journey-step.is-active > span:last-child { color: var(--color-ink); }
</style>

<script>
  function initExplorer() {
    document.querySelectorAll<HTMLElement>('.services-explorer').forEach((root) => {
      const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      const steps = document.querySelectorAll<HTMLElement>('.journey-step');

      const select = (tab: HTMLButtonElement, focus = false) => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute('aria-controls')!);
          if (panel) panel.hidden = !on;
        });
        const slug = tab.id.replace('tab-', '');
        steps.forEach((s) => s.classList.toggle('is-active', s.dataset.stageFor === slug));
        if (focus) tab.focus();
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      };

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', (e) => {
          const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
          if (e.key in keys) {
            e.preventDefault();
            select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            select(tabs[0], true);
          } else if (e.key === 'End') {
            e.preventDefault();
            select(tabs[tabs.length - 1], true);
          }
        });
      });

      const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
      if (current) steps.forEach((s) => s.classList.toggle('is-active', s.dataset.stageFor === current.id.replace('tab-', '')));
    });
  }
  document.addEventListener('astro:page-load', initExplorer);
</script>
````

## File: src/data/services.ts
````typescript
import type { IconName } from '../components/Icon.astro';

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  headline: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  stack: string[];
  stage: 'Assess' | 'Migrate' | 'Automate' | 'Operate' | 'Optimize';
  relatedProject?: string;
}

export const services: Service[] = [
  {
    slug: 'cloud-migration',
    title: 'Cloud Migration',
    short: 'Migration',
    icon: 'cloudUp',
    headline: 'Move to Azure without the downtime drama.',
    summary:
      'Plan and execute a move to Azure that is sequenced around your business, with a secure landing zone, clear cutover steps, and a rollback path at every stage.',
    outcomes: [
      'A landing zone with identity, networking, and guardrails ready before the first workload moves',
      'Workloads migrated in planned waves with tested cutover and rollback',
      'Cost visibility from day one instead of a surprise first invoice',
    ],
    deliverables: ['Current-state assessment', 'Target architecture', 'Migration wave plan', 'Landing zone (IaC)', 'Cutover runbooks'],
    stack: ['Azure Migrate', 'Landing Zones', 'Entra ID', 'Bicep'],
    stage: 'Migrate',
  },
  {
    slug: 'azure-devops',
    title: 'Azure & DevOps',
    short: 'DevOps',
    icon: 'pipeline',
    headline: 'Ship changes daily, with confidence.',
    summary:
      'Replace fragile manual changes with versioned infrastructure and dependable delivery pipelines your own team can read, review, and extend.',
    outcomes: [
      'Every environment reproducible from code',
      'Pull-request based changes with automated checks',
      'Faster, lower-risk releases with clear audit history',
    ],
    deliverables: ['Infrastructure as code', 'CI/CD pipelines', 'Environment strategy', 'Container workflows', 'Team handover'],
    stack: ['Terraform', 'Bicep', 'GitHub Actions', 'Azure DevOps', 'Containers'],
    stage: 'Automate',
    relatedProject: 'request-hub',
  },
  {
    slug: 'managed-it',
    title: 'Managed IT & Cloud Ops',
    short: 'Managed IT',
    icon: 'shieldPulse',
    headline: 'We watch your platform so your team doesn’t have to.',
    summary:
      'Ongoing operation of your Azure environment: monitoring, security posture, patch oversight, backup checks, and monthly cost reviews.',
    outcomes: [
      'Issues spotted from monitoring, not from customers',
      'A security posture that is reviewed, not assumed',
      'Monthly cost and performance recommendations you can act on',
    ],
    deliverables: ['Monitoring & alerting', 'Security posture reviews', 'Backup & recovery checks', 'Monthly ops report', 'Cost optimization'],
    stack: ['Azure Monitor', 'Defender for Cloud', 'Azure Policy', 'Azure Backup'],
    stage: 'Operate',
    relatedProject: 'azure-csp-calculator',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    short: 'AI',
    icon: 'spark',
    headline: 'Turn repetitive work into reliable workflows.',
    summary:
      'Practical automation and Azure OpenAI integrations where they clearly save time, with security, cost, and data boundaries designed in.',
    outcomes: [
      'Repetitive manual work replaced by dependable automation',
      'AI features grounded in your own data, kept inside your tenant',
      'Clear guardrails for cost, privacy, and access',
    ],
    deliverables: ['Use-case assessment', 'Automation workflows', 'Azure OpenAI integration', 'Guardrails & monitoring'],
    stack: ['Azure OpenAI', 'Azure Functions', 'Logic Apps', 'Power Platform'],
    stage: 'Optimize',
    relatedProject: 'putocopy',
  },
  {
    slug: 'support',
    title: 'Support & Advisory',
    short: 'Support',
    icon: 'headset',
    headline: 'A real engineer when you need one.',
    summary:
      'Direct access to the engineer who knows your environment, for questions, incidents, design reviews, and planning the next step.',
    outcomes: [
      'Answers from someone who already knows your setup',
      'Architecture and design reviews before you commit',
      'A practical roadmap that matches your budget',
    ],
    deliverables: ['Technical support', 'Architecture reviews', 'Roadmap planning', 'Knowledge transfer'],
    stack: ['Microsoft Azure', 'Microsoft 365', 'Entra ID'],
    stage: 'Assess',
  },
];

export const journey = ['Assess', 'Migrate', 'Automate', 'Operate', 'Optimize'] as const;
````

## File: src/data/site.ts
````typescript
export const site = {
  name: 'Clouditech',
  legalName: 'Clouditech Information Technology Solutions',
  url: 'https://clouditechsolution.com',
  tagline: 'Managed Azure services for secure, maintainable, and cost-aware cloud operations.',
  email: 'lloydismael@gmail.com',
  phone: '+63 912 350 7286',
  phoneHref: 'tel:+639123507286',
  location: 'Makati City, Philippines',
  github: 'https://github.com/lloydismael',
  founder: 'Lloyd Christian Ismael',
  registration: 'DTI #8167987 · Business ID #10900534',
  // Set this to the real Microsoft Bookings / Calendly URL. While empty, CTAs fall back to email.
  schedulerUrl: '',
};

export const bookingHref =
  site.schedulerUrl || `mailto:${site.email}?subject=${encodeURIComponent('Azure assessment request')}`;

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

// Only publish verifiable numbers here. Leave the array empty to hide the stats band.
export const stats: { value: number; suffix?: string; label: string }[] = [
  { value: 9, suffix: '+', label: 'Years of hands-on cloud & IT engineering' },
  { value: 4, label: 'Products designed, built, and shipped' },
  { value: 5, label: 'Managed service lines on Microsoft Azure' },
];

// Add real, approved client quotes. The section stays hidden while this is empty.
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

// Platforms we work with. Rendered as text wordmarks, so no partner-logo rights are needed.
export const technologies = [
  'Microsoft Azure', 'Microsoft 365', 'Azure DevOps', 'GitHub Actions', 'Terraform', 'Bicep',
  'Kubernetes', 'Docker', 'Azure OpenAI', 'Entra ID', 'Azure Monitor', 'Power Platform',
];
````

## File: src/layouts/Layout.astro
````astro
---
import { ClientRouter } from 'astro:transitions';
import '../styles/global.css';
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';
import { site } from '../data/site';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

const { title, description, ogImage = '/og-image.png', jsonLd = [], noindex = false } = Astro.props;
const canonical = new URL(Astro.url.pathname, site.url).href;
const ogImageUrl = new URL(ogImage, site.url).href;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/assets/logo-mark.svg`,
  image: `${site.url}/og-image.png`,
  description: site.tagline,
  founder: { '@type': 'Person', name: site.founder },
  areaServed: [{ '@type': 'Country', name: 'Philippines' }, { '@type': 'Place', name: 'Worldwide' }],
  address: { '@type': 'PostalAddress', addressLocality: 'Makati City', addressCountry: 'PH' },
  email: site.email,
  telephone: '+63-912-350-7286',
  sameAs: [site.github],
  knowsAbout: ['Microsoft Azure', 'Managed Cloud Services', 'DevOps', 'Cloud Migration', 'Azure OpenAI', 'FinOps'],
};
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f8fc" />
    <meta name="color-scheme" content="light" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
    <link rel="canonical" href={canonical} />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={site.legalName} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={ogImageUrl} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImageUrl} />

    <link rel="icon" href="/assets/logo-mark.svg" type="image/svg+xml" />
    <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <script type="application/ld+json" set:html={JSON.stringify(organization)} />
    {jsonLd.map((data) => <script type="application/ld+json" set:html={JSON.stringify(data)} />)}

    <script is:inline>document.documentElement.classList.add('js');</script>
    <ClientRouter />
  </head>
  <body class="min-h-dvh">
    <a href="#main" class="sr-only z-[60] rounded-full bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
    <Nav />
    <main id="main" tabindex="-1" class="outline-none">
      <slot />
    </main>
    <Footer />
    <script>
      import '../scripts/motion';
    </script>
  </body>
</html>
````

## File: src/pages/projects/index.astro
````astro
---
import Layout from '../../layouts/Layout.astro';
import Icon from '../../components/Icon.astro';
import PageHeader from '../../components/PageHeader.astro';
import ProjectCard from '../../components/ProjectCard.astro';
import CtaBand from '../../components/CtaBand.astro';
import { projects } from '../../data/projects';
import { services } from '../../data/services';

const filters = services.filter((s) => projects.some((p) => p.services.includes(s.slug)));
---

<Layout
  title="Projects & Case Studies | Clouditech"
  description="Case studies from Clouditech: Azure platforms, internal tools, and automation built around real operating problems, with problem, solution, and results."
>
  <PageHeader eyebrow="Projects" title="Work that moved real operations forward." intro="Filter by service to see how each problem was approached, what was built, and what changed for the team." />

  <section class="section-pad !pt-4" aria-labelledby="portfolio-title">
    <div class="wrap">
      <h2 id="portfolio-title" class="sr-only">Project portfolio</h2>
      <div class="portfolio-controls glass sticky top-20 z-30 flex flex-col gap-4 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by service" class="flex flex-wrap gap-2">
          <button type="button" class="filter-chip" data-filter="all" aria-pressed="true">All</button>
          {filters.map((s) => <button type="button" class="filter-chip" data-filter={s.slug} aria-pressed="false">{s.short}</button>)}
        </div>
        <label class="relative block sm:w-64">
          <span class="sr-only">Search projects</span>
          <Icon name="search" class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input type="search" data-search-input placeholder="Search projects" class="min-h-11 w-full rounded-full border border-line bg-white/90 pl-10 pr-4 text-sm outline-none transition-shadow focus:border-primary focus:shadow-[0_0_0_4px_rgb(23_105_224/0.15)]" />
        </label>
      </div>

      <p class="mt-6 text-sm text-muted" aria-live="polite" data-count-label>Showing {projects.length} projects</p>

      <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-grid>
        {projects.map((p, i) => <ProjectCard project={p} index={i % 3} headingLevel="h3" />)}
      </div>

      <div data-empty hidden class="card mt-6 text-center">
        <p class="font-display text-lg font-semibold">No projects match that filter yet.</p>
        <button type="button" class="btn btn-secondary mt-4" data-reset>Clear filters</button>
      </div>
    </div>
  </section>

  <CtaBand title="Have a problem like these?" cta="Get results like these" />
</Layout>

<style>
  .filter-chip {
    min-height: 2.5rem;
    border-radius: 999px;
    border: 1px solid var(--color-line);
    background: rgb(255 255 255 / 0.85);
    padding: 0 1rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-muted);
    transition: background-color var(--dur-fast), color var(--dur-fast), border-color var(--dur-fast), transform var(--dur-fast);
  }
  .filter-chip:hover { color: var(--color-ink); border-color: rgb(23 105 224 / 0.35); }
  .filter-chip:active { transform: scale(0.96); }
  .filter-chip[aria-pressed='true'] { background: var(--color-ink); border-color: var(--color-ink); color: #fff; }
</style>

<script>
  function initPortfolio() {
    const grid = document.querySelector<HTMLElement>('[data-grid]');
    if (!grid) return;
    const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
    const search = document.querySelector<HTMLInputElement>('[data-search-input]')!;
    const countLabel = document.querySelector<HTMLElement>('[data-count-label]')!;
    const empty = document.querySelector<HTMLElement>('[data-empty]')!;
    const items = Array.from(grid.querySelectorAll<HTMLElement>('[data-services]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const params = new URLSearchParams(location.search);
    let active = params.get('service') ?? 'all';
    if (!chips.some((c) => c.dataset.filter === active)) active = 'all';
    search.value = params.get('q') ?? '';

    const apply = (animate: boolean) => {
      const q = search.value.trim().toLowerCase();
      // FLIP: record positions before the layout change
      const first = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
      let shown = 0;

      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === active)));
      items.forEach((el) => {
        const matchService = active === 'all' || el.dataset.services!.split(' ').includes(active);
        const matchQuery = !q || el.dataset.search!.includes(q);
        const visible = matchService && matchQuery;
        const wasHidden = el.hidden;
        el.hidden = !visible;
        if (visible) {
          shown++;
          el.classList.add('is-visible');
          if (!animate || reduce) return;
          if (wasHidden) {
            el.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(0.22,1,0.36,1)' });
          } else {
            const a = first.get(el)!;
            const b = el.getBoundingClientRect();
            const dx = a.left - b.left, dy = a.top - b.top;
            if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 400, easing: 'cubic-bezier(0.22,1,0.36,1)' });
          }
        }
      });

      countLabel.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}`;
      empty.hidden = shown > 0;

      const url = new URL(location.href);
      active === 'all' ? url.searchParams.delete('service') : url.searchParams.set('service', active);
      q ? url.searchParams.set('q', q) : url.searchParams.delete('q');
      history.replaceState(history.state, '', url);
    };

    chips.forEach((chip) => chip.addEventListener('click', () => { active = chip.dataset.filter!; apply(true); }));
    search.addEventListener('input', () => apply(true));
    document.querySelector('[data-reset]')?.addEventListener('click', () => { active = 'all'; search.value = ''; apply(true); });
    apply(false);
  }
  document.addEventListener('astro:page-load', initPortfolio);
</script>
````

## File: src/pages/services/[slug].astro
````astro
---
import Layout from '../../layouts/Layout.astro';
import Icon from '../../components/Icon.astro';
import PageHeader from '../../components/PageHeader.astro';
import ProjectCard from '../../components/ProjectCard.astro';
import CtaBand from '../../components/CtaBand.astro';
import { services, journey, type Service } from '../../data/services';
import { projects } from '../../data/projects';
import { bookingHref } from '../../data/site';

export function getStaticPaths() {
  return services.map((service) => ({ params: { slug: service.slug }, props: { service } }));
}

interface Props {
  service: Service;
}
const { service: s } = Astro.props;
const related = projects.filter((p) => p.services.includes(s.slug));
const others = services.filter((o) => o.slug !== s.slug);
---

<Layout
  title={`${s.title} | Clouditech Azure Services`}
  description={`${s.headline} ${s.summary}`}
  jsonLd={[{
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.summary,
    serviceType: s.title,
    areaServed: 'PH',
    provider: { '@type': 'Organization', name: 'Clouditech Information Technology Solutions', url: 'https://clouditechsolution.com' },
  }]}
>
  <PageHeader eyebrow={s.title} title={s.headline} intro={s.summary}>
    <a slot="before" href="/services/" class="inline-flex items-center gap-2 text-sm font-semibold text-muted no-underline hover:text-primary"><Icon name="arrowLeft" class="size-4" />All services</a>
    <div class="mt-9 flex flex-wrap gap-3">
      <a href={bookingHref} class="btn btn-primary">Talk about {s.short} <Icon name="arrowRight" /></a>
      {related[0] && <a href={`/projects/${related[0].slug}/`} class="btn btn-secondary">View related project</a>}
    </div>
  </PageHeader>

  <section class="section-pad !pt-8" aria-labelledby="outcomes">
    <div class="wrap grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div class="card" data-reveal>
        <h2 id="outcomes" class="text-2xl font-bold">What you can expect</h2>
        <ul class="mt-6 grid gap-4">
          {s.outcomes.map((o) => (
            <li class="flex gap-3">
              <span class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan-text"><Icon name="check" class="size-4" strokeWidth={2.5} /></span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>
      <div class="card" data-reveal="1">
        <h2 class="text-2xl font-bold">Deliverables</h2>
        <ul class="prose-ct">{s.deliverables.map((d) => <li>{d}</li>)}</ul>
        <h3 class="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Typical stack</h3>
        <ul class="mt-3 flex flex-wrap gap-1.5">{s.stack.map((t) => <li class="badge">{t}</li>)}</ul>
      </div>
    </div>

    <div class="wrap mt-14" data-reveal>
      <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Where this fits in your cloud journey</h2>
      <ol class="mt-5 flex flex-wrap gap-2">
        {journey.map((stage) => (
          <li class:list={['rounded-full border px-4 py-2 text-sm font-semibold', stage === s.stage ? 'border-primary bg-primary text-white' : 'border-line bg-white/80 text-muted']} aria-current={stage === s.stage ? 'step' : undefined}>{stage}</li>
        ))}
      </ol>
    </div>
  </section>

  {related.length > 0 && (
    <section class="section-pad bg-white/50" aria-labelledby="related-title">
      <div class="wrap">
        <h2 id="related-title" class="text-3xl font-bold" data-reveal>Related projects</h2>
        <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => <ProjectCard project={p} index={i} />)}
        </div>
      </div>
    </section>
  )}

  <section class="section-pad" aria-labelledby="other-title">
    <div class="wrap">
      <h2 id="other-title" class="text-2xl font-bold" data-reveal>Other services</h2>
      <ul class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((o, i) => (
          <li data-reveal={String(i)}>
            <a href={`/services/${o.slug}/`} class="card card-hover icon-anim flex items-center gap-3 !p-4 no-underline">
              <span class="icon-tile !size-10"><Icon name={o.icon} /></span>
              <span class="font-display font-semibold text-ink">{o.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>

  <CtaBand title={`Ready to talk about ${s.short}?`} cta={`Talk about ${s.short}`} />
</Layout>
````

## File: src/pages/services/index.astro
````astro
---
import Layout from '../../layouts/Layout.astro';
import Icon from '../../components/Icon.astro';
import PageHeader from '../../components/PageHeader.astro';
import ServicesExplorer from '../../components/ServicesExplorer.astro';
import CtaBand from '../../components/CtaBand.astro';
import { services } from '../../data/services';
---

<Layout
  title="Azure Services: Migration, DevOps, Managed IT & AI | Clouditech"
  description="Cloud migration, Azure DevOps automation, managed cloud operations, AI and automation, and support from Clouditech, a founder-led Azure partner."
  jsonLd={services.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.summary,
    provider: { '@type': 'Organization', name: 'Clouditech Information Technology Solutions' },
    url: `https://clouditechsolution.com/services/${s.slug}/`,
  }))}
>
  <PageHeader eyebrow="Services" title="One partner for your whole Azure journey." intro="Start anywhere in the journey. Every service is delivered as code, documented, and designed to be run by your team or ours." />

  <section class="section-pad !pt-4" aria-labelledby="all-services">
    <div class="wrap">
      <h2 id="all-services" class="sr-only">All services</h2>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div data-reveal={String(i % 3)}>
            <a href={`/services/${s.slug}/`} class="card card-hover group flex h-full flex-col no-underline">
              <span class="icon-tile"><Icon name={s.icon} /></span>
              <h3 class="mt-5 text-xl font-bold">{s.title}</h3>
              <p class="mt-2 font-semibold text-ink">{s.headline}</p>
              <p class="mt-2 flex-1 text-[0.95rem] text-muted">{s.summary}</p>
              <span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Learn more <Icon name="arrowRight" class="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section class="section-pad bg-white/50" aria-labelledby="explorer-title">
    <div class="wrap">
      <div class="max-w-3xl" data-reveal>
        <p class="eyebrow">Compare</p>
        <h2 id="explorer-title" class="mt-4 text-3xl font-bold sm:text-4xl">See outcomes and deliverables side by side.</h2>
      </div>
      <ServicesExplorer />
    </div>
  </section>

  <CtaBand />
</Layout>
````

## File: src/pages/404.astro
````astro
---
import Layout from '../layouts/Layout.astro';
import Icon from '../components/Icon.astro';
---

<Layout title="Page not found | Clouditech" description="The page you were looking for could not be found." noindex>
  <section class="bg-aurora grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
    <div>
      <p class="eyebrow">Error 404</p>
      <h1 class="mt-5 text-5xl font-extrabold sm:text-6xl">This route isn’t deployed.</h1>
      <p class="mx-auto mt-5 max-w-md text-lg text-muted">The page may have moved during our redesign. Let’s get you back on track.</p>
      <div class="mt-9 flex flex-wrap justify-center gap-3">
        <a href="/" class="btn btn-primary">Back to home <Icon name="arrowRight" /></a>
        <a href="/projects/" class="btn btn-secondary">See projects</a>
      </div>
    </div>
  </section>
</Layout>
````

## File: src/pages/about.astro
````astro
---
import Layout from '../layouts/Layout.astro';
import Icon from '../components/Icon.astro';
import PageHeader from '../components/PageHeader.astro';
import CtaBand from '../components/CtaBand.astro';
import { site, technologies } from '../data/site';

const principles = [
  { icon: 'user', title: 'Direct expertise', text: 'Engagements are founder-led. The person scoping your work is the person building it.' },
  { icon: 'code', title: 'Transparent by design', text: 'Infrastructure, pipelines, and decisions are documented and versioned, so you are never locked in.' },
  { icon: 'shieldPulse', title: 'Long-term accountability', text: 'We stay after launch to monitor, maintain, and improve the platform as your business changes.' },
] as const;
---

<Layout
  title="About Clouditech | Founder-led Azure Managed Services in Makati"
  description="Clouditech is a founder-led Azure managed services provider based in Makati City, helping startups and growing businesses build and run secure cloud environments."
>
  <PageHeader eyebrow="About Clouditech" title="Direct expertise. Long-term accountability." intro="Clouditech is an Azure managed services provider based in Makati City, helping startups and growing businesses build and operate cloud environments with fewer surprises." />

  <section class="section-pad !pt-4" aria-labelledby="story-title">
    <div class="wrap grid gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div class="card" data-reveal>
        <h2 id="story-title" class="text-2xl font-bold">Why we exist</h2>
        <div class="prose-ct">
          <p>Growing teams need a cloud platform that is secure, affordable, and easy to change, but they rarely have a dedicated platform team to build and run it.</p>
          <p>Clouditech fills that gap. We combine hands-on architecture and automation experience with a practical understanding of operations, security, and cost, and we stay accountable after go-live.</p>
          <p>Engagements are led by {site.founder}, so you always work directly with a senior engineer.</p>
        </div>
      </div>
      <dl class="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div class="card flex flex-col" data-reveal="1">
          <dt class="order-2 mt-1 text-sm text-muted">Hands-on cloud and IT engineering</dt>
          <dd class="font-display text-4xl font-extrabold text-gradient" data-count="9" data-suffix="+ years">9+ years</dd>
        </div>
        <div class="card flex flex-col" data-reveal="2">
          <dt class="order-2 mt-1 text-sm text-muted">Philippines-based, supporting remote clients</dt>
          <dd class="font-display text-3xl font-extrabold">Makati City</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="section-pad bg-white/50" aria-labelledby="principles-title">
    <div class="wrap">
      <h2 id="principles-title" class="text-3xl font-bold sm:text-4xl" data-reveal>How we work with you</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        {principles.map((p, i) => (
          <div data-reveal={String(i)}>
            <article class="card card-hover h-full">
              <span class="icon-tile"><Icon name={p.icon} /></span>
              <h3 class="mt-5 text-xl font-bold">{p.title}</h3>
              <p class="mt-2 text-muted">{p.text}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section class="section-pad" aria-labelledby="tools-title">
    <div class="wrap">
      <h2 id="tools-title" class="text-3xl font-bold" data-reveal>Tools and platforms we use</h2>
      <ul class="mt-8 flex flex-wrap gap-2" data-reveal>
        {technologies.map((t) => <li class="badge !px-4 !py-2 !text-sm">{t}</li>)}
      </ul>
    </div>
  </section>

  <CtaBand />
</Layout>
````

## File: src/pages/contact.astro
````astro
---
import Layout from '../layouts/Layout.astro';
import Icon from '../components/Icon.astro';
import PageHeader from '../components/PageHeader.astro';
import { site, bookingHref } from '../data/site';
import { services } from '../data/services';
---

<Layout
  title="Contact Clouditech | Book a Free Azure Assessment"
  description="Book a free Azure assessment with Clouditech or send us a message about migration, DevOps, managed cloud operations, or AI automation."
>
  <PageHeader eyebrow="Contact" title="Let’s map your next move." intro="Tell us where your platform is today and where you want it to be. You’ll get a reply from an engineer, not a sales queue, usually within one business day." />

  <section class="section-pad !pt-4" aria-label="Contact options">
    <div class="wrap grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <form class="contact-form card grid gap-5 sm:grid-cols-2" method="post" enctype="text/plain" action={`mailto:${site.email}`} novalidate data-reveal>
        <h2 class="text-2xl font-bold sm:col-span-2">Send a message</h2>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" name="name" autocomplete="name" required />
          <p class="error" id="name-error" hidden>Please enter your name.</p>
        </div>
        <div class="field">
          <label for="email">Work email</label>
          <input id="email" name="email" type="email" autocomplete="email" required />
          <p class="error" id="email-error" hidden>Please enter a valid email address.</p>
        </div>
        <div class="field">
          <label for="company">Company <span class="font-normal text-muted">(optional)</span></label>
          <input id="company" name="company" autocomplete="organization" />
        </div>
        <div class="field">
          <label for="service">I’m interested in</label>
          <select id="service" name="service">
            {services.map((s) => <option>{s.title}</option>)}
            <option>Not sure yet</option>
          </select>
        </div>
        <div class="field sm:col-span-2">
          <label for="message">How can we help?</label>
          <textarea id="message" name="message" rows="5" required></textarea>
          <p class="error" id="message-error" hidden>Please add a short message.</p>
        </div>
        <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button type="submit" class="btn btn-primary submit !min-h-12 !px-6">
            <span class="label">Send message</span>
            <span class="spinner" aria-hidden="true"></span>
            <Icon name="check" class="done !size-5" strokeWidth={2.5} />
          </button>
          <p class="text-sm text-muted" role="status" data-status>This opens your email app with the message ready to send.</p>
        </div>
      </form>

      <aside class="grid content-start gap-6" aria-label="Other ways to reach us">
        <div class="card" data-reveal="1">
          <span class="icon-tile"><Icon name="calendar" /></span>
          <h2 class="mt-5 text-xl font-bold">Book a free assessment</h2>
          <p class="mt-2 text-muted">A focused 30-minute call to understand your environment and the most useful next step.</p>
          <a href={bookingHref} class="btn btn-primary mt-6">Book a free assessment <Icon name="arrowRight" /></a>
        </div>
        <div class="card" data-reveal="2">
          <h2 class="text-xl font-bold">Reach us directly</h2>
          <ul class="mt-4 grid gap-3">
            <li><a class="inline-flex items-center gap-3 no-underline text-ink hover:text-primary" href={`mailto:${site.email}`}><span class="icon-tile !size-10"><Icon name="mail" /></span>{site.email}</a></li>
            <li><a class="inline-flex items-center gap-3 no-underline text-ink hover:text-primary" href={site.phoneHref}><span class="icon-tile !size-10"><Icon name="phone" /></span>{site.phone}</a></li>
            <li class="inline-flex items-center gap-3"><span class="icon-tile !size-10"><Icon name="mapPin" /></span>{site.location}</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</Layout>

<style>
  .field { display: grid; gap: 0.4rem; align-content: start; }
  .field label { font-size: 0.875rem; font-weight: 600; }
  .field input, .field select, .field textarea {
    width: 100%;
    min-height: 2.875rem;
    border-radius: 0.875rem;
    border: 1px solid var(--color-line);
    background: rgb(255 255 255 / 0.9);
    padding: 0.65rem 0.9rem;
    font: inherit;
    outline: none;
    transition: border-color var(--dur-fast), box-shadow var(--dur-base) var(--ease-out-expo);
  }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 4px rgb(23 105 224 / 0.15);
  }
  .field [aria-invalid='true'] { border-color: #c2412d; animation: shake 300ms var(--ease-out-expo); }
  .error { font-size: 0.8rem; color: #b4351f; }
  @keyframes shake { 25% { transform: translateX(-2px); } 75% { transform: translateX(2px); } }

  .submit { position: relative; }
  .submit .spinner, .submit .done { display: none; }
  .submit[data-state='loading'] .label, .submit[data-state='done'] .label { display: none; }
  .submit[data-state='loading'] .spinner {
    display: block;
    width: 1.1rem;
    height: 1.1rem;
    border-radius: 999px;
    border: 2px solid rgb(255 255 255 / 0.4);
    border-top-color: #fff;
    animation: spin 700ms linear infinite;
  }
  .submit[data-state='done'] { background: var(--color-cyan-text); }
  .submit[data-state='done'] .done { display: block; animation: pop var(--dur-slow) var(--ease-out-expo); }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pop { from { transform: scale(0.4); opacity: 0; } }
</style>

<script>
  import { site } from '../data/site';

  function initForm() {
    const form = document.querySelector<HTMLFormElement>('.contact-form');
    if (!form) return;
    const button = form.querySelector<HTMLButtonElement>('.submit')!;
    const status = form.querySelector<HTMLElement>('[data-status]')!;

    const validate = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const ok = el.checkValidity() && el.value.trim() !== '';
      const error = document.getElementById(`${el.id}-error`);
      el.setAttribute('aria-invalid', String(!ok));
      if (error) {
        error.hidden = ok;
        ok ? el.removeAttribute('aria-describedby') : el.setAttribute('aria-describedby', error.id);
      }
      return ok;
    };

    const required = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]'));
    required.forEach((el) => el.addEventListener('blur', () => el.value && validate(el)));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const invalid = required.filter((el) => !validate(el));
      if (invalid.length) {
        invalid[0].focus();
        status.textContent = 'Please fix the highlighted fields.';
        return;
      }
      const data = new FormData(form);
      const subject = `Website enquiry: ${data.get('service')}`;
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Company: ${data.get('company') || '-'}`,
        `Interested in: ${data.get('service')}`,
        '',
        String(data.get('message')),
      ].join('\n');

      button.dataset.state = 'loading';
      setTimeout(() => {
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        button.dataset.state = 'done';
        status.textContent = 'Your email app should now be open with the message ready to send. Thank you!';
      }, 450);
    });
  }
  document.addEventListener('astro:page-load', initForm);
</script>
````

## File: src/pages/sitemap.xml.ts
````typescript
import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { projects } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const base = site!.href.replace(/\/$/, '');
  const lastmod = new Date().toISOString().slice(0, 10);
  const paths = [
    ['/', '1.0'],
    ['/services/', '0.9'],
    ['/projects/', '0.9'],
    ['/about/', '0.7'],
    ['/contact/', '0.8'],
    ...services.map((s) => [`/services/${s.slug}/`, '0.8']),
    ...projects.map((p) => [`/projects/${p.slug}/`, '0.7']),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(([path, priority]) => `  <url><loc>${base}${path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
````

## File: src/scripts/motion.ts
````typescript
// Site-wide motion: nav state, mobile menu, scroll reveals, counters, and card tilt.
// Re-initialises on every client-side navigation (astro:page-load).

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

let cleanups: (() => void)[] = [];

function initNav() {
  const header = document.getElementById('site-nav');
  const menu = document.getElementById('nav-links');
  const button = document.getElementById('menu-button');
  if (!header || !menu || !button) return;

  const mobile = window.matchMedia('(max-width: 767.98px)');

  const setMenu = (open: boolean) => {
    const show = mobile.matches && open;
    menu.hidden = mobile.matches && !show;
    menu.inert = mobile.matches && !show;
    button.setAttribute('aria-expanded', String(show));
    button.setAttribute('aria-label', show ? 'Close navigation menu' : 'Open navigation menu');
    if (show) header.dataset.hidden = 'false';
  };

  const onButton = () => setMenu(button.getAttribute('aria-expanded') !== 'true');
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  };
  const onDocClick = (e: MouseEvent) => {
    if (button.getAttribute('aria-expanded') === 'true' && !header.contains(e.target as Node)) setMenu(false);
  };
  const onMq = () => setMenu(false);

  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.dataset.scrolled = String(y > 24);
      const menuOpen = button.getAttribute('aria-expanded') === 'true';
      // Hide on scroll down / reveal on scroll up, small screens only
      header.dataset.hidden = String(mobile.matches && !menuOpen && y > 240 && y > lastY);
      lastY = y;
      ticking = false;
    });
  };

  button.addEventListener('click', onButton);
  document.addEventListener('keydown', onKey);
  document.addEventListener('click', onDocClick);
  mobile.addEventListener('change', onMq);
  window.addEventListener('scroll', onScroll, { passive: true });
  setMenu(false);
  onScroll();

  cleanups.push(() => {
    button.removeEventListener('click', onButton);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onDocClick);
    mobile.removeEventListener('change', onMq);
    window.removeEventListener('scroll', onScroll);
  });
}

function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const decimals = Number(el.dataset.decimals ?? 0);
  const render = (v: number) => (el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`);
  if (reduceMotion()) return render(target);

  const duration = 1200;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    render(target * easeOutExpo(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const counters = document.querySelectorAll<HTMLElement>('[data-count]');

  items.forEach((el) => {
    const i = el.dataset.reveal;
    if (i) el.style.setProperty('--i', i);
  });

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const pending = new Set<HTMLElement>();
  const reveal = (el: HTMLElement) => {
    if (!pending.delete(el)) return;
    el.classList.add('is-visible');
    if (el.dataset.count) animateCount(el);
    io.unobserve(el);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Also reveal anything already above the viewport (e.g. restored scroll position)
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) reveal(entry.target as HTMLElement);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  // Fast jumps (End key, anchor links) can skip elements without an intersection; sweep those up.
  let sweepQueued = false;
  const onScroll = () => {
    if (sweepQueued || pending.size === 0) return;
    sweepQueued = true;
    requestAnimationFrame(() => {
      pending.forEach((el) => el.getBoundingClientRect().bottom <= 0 && reveal(el));
      sweepQueued = false;
    });
  };

  items.forEach((el) => {
    pending.add(el);
    io.observe(el);
  });
  counters.forEach((el) => {
    if (!reduceMotion()) el.textContent = `${el.dataset.prefix ?? ''}0${el.dataset.suffix ?? ''}`;
    pending.add(el);
    io.observe(el);
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanups.push(() => {
    io.disconnect();
    window.removeEventListener('scroll', onScroll);
  });
}

function initTilt() {
  if (reduceMotion() || !finePointer()) return;
  const MAX = 6;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * MAX}deg) rotateY(${(x - 0.5) * MAX}deg) translateY(-4px)`;
        card.style.setProperty('--gx', `${x * 100}%`);
        card.style.setProperty('--gy', `${y * 100}%`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      card.style.transform = '';
    };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    });
  });
}

document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
});
document.addEventListener('astro:page-load', () => {
  initNav();
  initReveal();
  initTilt();
});
````

## File: src/styles/global.css
````css
@import "tailwindcss";
@import "@fontsource-variable/inter";
@import "@fontsource-variable/plus-jakarta-sans";
@import "@fontsource-variable/jetbrains-mono";

/* Design tokens: "Liquid Glass Cloud" */
@theme {
  --color-canvas: #f5f8fc;
  --color-surface: #ffffff;
  --color-ink: #0e1e36;
  --color-muted: #5a6b80;
  --color-line: #dce4ee;
  --color-primary: #1769e0;
  --color-primary-dark: #0f55bb;
  --color-cyan: #0b8f83;
  --color-cyan-text: #08766d;
  --color-sky: #7cc4ff;

  --font-display: "Plus Jakarta Sans Variable", "Inter Variable", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter Variable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, "Cascadia Code", monospace;

  --radius-card: 1.25rem;
  --shadow-glass: 0 1px 0 rgb(255 255 255 / 0.7) inset, 0 12px 40px -12px rgb(14 30 54 / 0.18);
  --shadow-lift: 0 1px 0 rgb(255 255 255 / 0.7) inset, 0 24px 60px -18px rgb(23 105 224 / 0.35);

  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out-smooth: cubic-bezier(0.65, 0, 0.35, 1);
}

:root {
  --dur-fast: 150ms;
  --dur-base: 300ms;
  --dur-slow: 600ms;
  --dur-hero: 1000ms;
  --stagger: 70ms;
  --glass-bg: rgb(255 255 255 / 0.62);
  --glass-border: rgb(255 255 255 / 0.75);
  color-scheme: light;
}

@layer base {
  html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }
  body {
    background: var(--color-canvas);
    color: var(--color-ink);
    font-family: var(--font-sans);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, h4 { font-family: var(--font-display); color: var(--color-ink); letter-spacing: -0.02em; line-height: 1.12; text-wrap: balance; }
  p { text-wrap: pretty; }
  :focus-visible { outline: 3px solid var(--color-primary); outline-offset: 3px; border-radius: 6px; }
  ::selection { background: rgb(23 105 224 / 0.18); }
}

@utility wrap { margin-inline: auto; width: 100%; max-width: 80rem; padding-inline: 1.25rem; @media (width >= 40rem) { padding-inline: 2rem; } }
@utility section-pad { padding-block: 5rem; @media (width >= 40rem) { padding-block: 7rem; } }

@utility glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-glass);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
}

@utility text-gradient {
  background: linear-gradient(100deg, var(--color-primary) 10%, var(--color-cyan) 90%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@utility bg-aurora {
  background:
    radial-gradient(60rem 30rem at 85% -10%, rgb(124 196 255 / 0.35), transparent 60%),
    radial-gradient(40rem 26rem at -10% 20%, rgb(11 143 131 / 0.14), transparent 60%),
    var(--color-canvas);
}

@layer components {
  .eyebrow {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.14em; color: var(--color-cyan-text);
  }
  .eyebrow::before {
    content: ""; width: 0.5rem; height: 0.5rem; border-radius: 999px;
    background: var(--color-cyan); box-shadow: 0 0 0 4px rgb(11 143 131 / 0.15);
  }

  .btn {
    display: inline-flex; min-height: 2.75rem; align-items: center; justify-content: center; gap: 0.5rem;
    border-radius: 999px; padding: 0.625rem 1.25rem; font-size: 0.9rem; font-weight: 600; text-decoration: none;
    transition: transform var(--dur-fast) var(--ease-out-expo), background-color var(--dur-fast), box-shadow var(--dur-base) var(--ease-out-expo), color var(--dur-fast);
  }
  .btn svg { width: 1rem; height: 1rem; flex-shrink: 0; transition: transform var(--dur-base) var(--ease-out-expo); }
  .btn:hover svg { transform: translateX(3px); }
  .btn:active { transform: scale(0.97); }
  .btn-primary { background: var(--color-primary); color: #fff; box-shadow: 0 8px 24px -10px rgb(23 105 224 / 0.7); }
  .btn-primary:hover { background: var(--color-primary-dark); box-shadow: 0 14px 32px -12px rgb(23 105 224 / 0.8); }
  .btn-secondary {
    background: var(--glass-bg); border: 1px solid var(--color-line); color: var(--color-ink);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .btn-secondary:hover { color: var(--color-primary); border-color: rgb(23 105 224 / 0.35); }
  .btn-light { background: #fff; color: var(--color-ink); }
  .btn-light:hover { color: var(--color-primary); }

  .badge {
    display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid var(--color-line);
    background: rgb(255 255 255 / 0.85); padding: 0.2rem 0.65rem;
    font-family: var(--font-mono); font-size: 0.7rem; font-weight: 500; color: var(--color-muted);
  }
  .chip-metric {
    display: inline-flex; align-items: center; gap: 0.375rem; border-radius: 999px;
    background: rgb(11 143 131 / 0.1); padding: 0.25rem 0.75rem;
    font-size: 0.75rem; font-weight: 600; color: var(--color-cyan-text);
  }

  .card {
    position: relative; border-radius: var(--radius-card); padding: 1.75rem;
    background: var(--glass-bg); border: 1px solid var(--glass-border); box-shadow: var(--shadow-glass);
    backdrop-filter: blur(18px) saturate(1.4); -webkit-backdrop-filter: blur(18px) saturate(1.4);
    transition: transform var(--dur-base) var(--ease-out-expo), box-shadow var(--dur-base) var(--ease-out-expo), border-color var(--dur-base);
  }
  .card-hover:hover { transform: translateY(-4px); box-shadow: var(--shadow-lift); border-color: rgb(23 105 224 / 0.25); }

  .icon-tile {
    display: grid; place-items: center; width: 3rem; height: 3rem; border-radius: 1rem; color: var(--color-primary);
    background: linear-gradient(140deg, rgb(23 105 224 / 0.14), rgb(11 143 131 / 0.12));
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.8);
  }
  .icon-tile svg { width: 1.5rem; height: 1.5rem; }
  .card-hover:hover .icon-tile svg, .icon-anim:hover .icon-tile svg { animation: icon-pop var(--dur-slow) var(--ease-out-expo); }

  .prose-ct p { color: var(--color-muted); margin-top: 1rem; }
  .prose-ct ul { margin-top: 1rem; display: grid; gap: 0.6rem; }
  .prose-ct li { position: relative; padding-left: 1.5rem; color: var(--color-muted); }
  .prose-ct li::before {
    content: ""; position: absolute; left: 0.25rem; top: 0.6em; width: 0.45rem; height: 0.45rem;
    border-radius: 999px; background: var(--color-cyan);
  }
}

@keyframes icon-pop {
  0% { transform: scale(1) rotate(0); }
  40% { transform: scale(1.15) rotate(-6deg); }
  100% { transform: scale(1) rotate(0); }
}

/* Scroll reveal: content is hidden only when JS runs, so it stays visible without JS */
.js [data-reveal] {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity var(--dur-slow) var(--ease-out-expo), transform var(--dur-slow) var(--ease-out-expo);
  transition-delay: calc(var(--i, 0) * var(--stagger));
}
.js [data-reveal].is-visible { opacity: 1; transform: none; }

/* Logo marquee */
.marquee { mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.marquee-track { animation: marquee 40s linear infinite; }
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }

/* Skeleton shimmer for loading states */
.skeleton { background: linear-gradient(90deg, #e8eef5 25%, #f4f7fb 50%, #e8eef5 75%); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { to { background-position: -200% 0; } }

/* Page transitions */
::view-transition-old(root) { animation: vt-out 200ms var(--ease-in-out-smooth) both; }
::view-transition-new(root) { animation: vt-in 300ms var(--ease-out-expo) both; }
@keyframes vt-out { to { opacity: 0; transform: translateY(-8px); } }
@keyframes vt-in { from { opacity: 0; transform: translateY(8px); } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
  .js [data-reveal] { opacity: 1; transform: none; }
  .marquee { mask-image: none; }
  .marquee-track { animation: none; flex-wrap: wrap; justify-content: center; width: 100% !important; }
  .marquee-track [data-clone] { display: none; }
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
}

@media (prefers-reduced-transparency: reduce) {
  :root { --glass-bg: #ffffff; }
  .card, .btn-secondary, .glass { backdrop-filter: none; -webkit-backdrop-filter: none; }
}
````

## File: astro.config.mjs
````javascript
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://clouditechsolution.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
````

## File: package.json
````json
{
  "name": "clouditech-website",
  "type": "module",
  "version": "2.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "check": "astro check"
  },
  "dependencies": {
    "@fontsource-variable/inter": "^5.3.0",
    "@fontsource-variable/jetbrains-mono": "^5.3.0",
    "@fontsource-variable/plus-jakarta-sans": "^5.3.0",
    "@tailwindcss/vite": "^4.3.4",
    "astro": "^7.4.5",
    "tailwindcss": "^4.3.4"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.12",
    "typescript": "^6.0.3"
  }
}
````

## File: tsconfig.json
````json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
````

## File: .github/workflows/azure-static-web-apps-mango-mushroom-0ce333100.yml
````yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: true
          lfs: false
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - name: Install and build
        run: |
          npm ci
          npm run build
      - name: Build And Deploy
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN_MANGO_MUSHROOM_0CE333100 }}
          repo_token: ${{ secrets.GITHUB_TOKEN }} # Used for Github integrations (i.e. PR comments)
          action: "upload"
          ###### Repository/Build Configurations - These values can be configured to match your app requirements. ######
          # For more information regarding Static Web App workflow configurations, please visit: https://aka.ms/swaworkflowconfig
          # The Astro site is built in the previous step, so the deploy action only uploads dist/.
          app_location: "dist" # Built app content directory
          api_location: "" # Api source code path - optional
          skip_app_build: true
          ###### End of Repository/Build Configurations ######

  close_pull_request_job:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request Job
    steps:
      - name: Close Pull Request
        id: closepullrequest
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN_MANGO_MUSHROOM_0CE333100 }}
          action: "close"
````

## File: src/components/Icon.astro
````astro
---
const icons = {
  cloudUp: '<path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6.5 6.5 0 0 0 5.5 11 4 4 0 0 0 6 19"/><path d="m12 12-3 3m3-3 3 3m-3-3v9"/>',
  pipeline: '<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>',
  shieldPulse: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M7 12h2.5l1.5-3 2 6 1.5-3H17"/>',
  spark: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',
  headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/>',
  dragHandle: '<path d="M9 18l-6-6 6-6M15 6l6 6-6 6"/>',
} as const;

export type IconName = keyof typeof icons;

interface Props {
  name: IconName;
  class?: string;
  strokeWidth?: number;
}

const { name, class: className = 'size-5', strokeWidth = 1.75 } = Astro.props;
---

<svg
  class={className}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width={strokeWidth}
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
  set:html={icons[name]}
/>
````

## File: src/components/ProjectCard.astro
````astro
---
import Icon from './Icon.astro';
import ProjectPreview from './ProjectPreview.astro';
import type { Project } from '../data/projects';

interface Props {
  project: Project;
  index?: number;
  headingLevel?: 'h2' | 'h3';
}
const { project: p, index = 0, headingLevel: H = 'h3' } = Astro.props;
---

<div class="h-full min-w-0" data-reveal={String(index)} data-services={p.services.join(' ')} data-search={`${p.title} ${p.category} ${p.outcome} ${p.stack.join(' ')}`.toLowerCase()}>
<article
  class="project-card card group flex h-full flex-col overflow-hidden !p-0"
  data-tilt
  style={`--accent:${p.accent}`}
>
  <ProjectPreview project={p} />
  <div class="flex flex-1 flex-col p-6">
    <span class="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted">{p.category}</span>
    <span class="chip-metric self-start"><Icon name="check" class="size-3.5" />{p.highlight}</span>
    <H class="mt-4 text-xl font-bold">
      <a href={`/projects/${p.slug}/`} class="text-ink no-underline hover:text-primary" transition:name={`project-${p.slug}`}>{p.title}</a>
    </H>
    <p class="mt-2 flex-1 text-[0.95rem] text-muted">{p.outcome}</p>
    <ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
      {p.stack.slice(0, 4).map((t) => <li class="badge">{t}</li>)}
    </ul>
    <div class="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line pt-3">
      <a href={`/projects/${p.slug}/`} class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary no-underline" aria-label={`Read the ${p.title} case study`}>
        Read case study <Icon name="arrowRight" class="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
      {p.url && (
        <a
          href={p.url}
          class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted no-underline transition-colors hover:text-primary"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit the live ${p.title} site (opens in a new tab)`}
        >
          Visit live site <Icon name="arrowUpRight" class="size-4" />
        </a>
      )}
    </div>
  </div>
</article>
</div>

<style>
  .project-card:focus-within { box-shadow: var(--shadow-lift); }
</style>
````

## File: src/pages/projects/[slug].astro
````astro
---
import Layout from '../../layouts/Layout.astro';
import Icon from '../../components/Icon.astro';
import PageHeader from '../../components/PageHeader.astro';
import BeforeAfter from '../../components/BeforeAfter.astro';
import ProjectPreview from '../../components/ProjectPreview.astro';
import CtaBand from '../../components/CtaBand.astro';
import { projects, type Project } from '../../data/projects';
import { services } from '../../data/services';

export function getStaticPaths() {
  return projects.map((project, i) => ({
    params: { slug: project.slug },
    props: { project, next: projects[(i + 1) % projects.length] },
  }));
}

interface Props {
  project: Project;
  next: Project;
}
const { project: p, next } = Astro.props;
const related = services.filter((s) => p.services.includes(s.slug));

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    description: p.outcome,
    creator: { '@type': 'Organization', name: 'Clouditech Information Technology Solutions' },
    keywords: p.stack.join(', '),
    ...(p.url ? { url: p.url } : {}),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Projects', item: 'https://clouditechsolution.com/projects/' },
      { '@type': 'ListItem', position: 2, name: p.title, item: `https://clouditechsolution.com/projects/${p.slug}/` },
    ],
  },
];
---

<Layout title={`${p.title} Case Study | Clouditech`} description={`${p.title}: ${p.outcome}`} jsonLd={jsonLd}>
  <PageHeader eyebrow={p.category} title={p.title} intro={p.outcome}>
    <a slot="before" href="/projects/" class="inline-flex items-center gap-2 text-sm font-semibold text-muted no-underline hover:text-primary"><Icon name="arrowLeft" class="size-4" />All projects</a>
    <span slot="title" transition:name={`project-${p.slug}`}>{p.title}</span>
    <dl class="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
      <div><dt class="font-mono text-xs uppercase tracking-[0.14em] text-muted">Services</dt><dd class="mt-1 font-semibold">{related.map((s) => s.title).join(' · ')}</dd></div>
      <div><dt class="font-mono text-xs uppercase tracking-[0.14em] text-muted">Highlight</dt><dd class="mt-1 font-semibold">{p.highlight}</dd></div>
    </dl>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">{p.stack.map((t) => <li class="badge">{t}</li>)}</ul>
    {p.url && (
      <a href={p.url} class="btn btn-primary mt-6" target="_blank" rel="noopener noreferrer" aria-label={`Visit the live ${p.title} site (opens in a new tab)`}>
        Visit live site <Icon name="arrowUpRight" class="size-4" />
      </a>
    )}
  </PageHeader>

  <article class="section-pad !pt-8">
    {p.image && (
      <section class="wrap mb-12" aria-labelledby="preview-title">
        <h2 id="preview-title" class="mb-5 text-2xl font-bold">Project preview</h2>
        <div class="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-line shadow-lg">
          <ProjectPreview project={p} />
        </div>
      </section>
    )}
    <div class="wrap grid gap-6 lg:grid-cols-3">
      <section class="card" data-reveal="0" aria-labelledby="problem">
        <span class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b4472b]">01 · Problem</span>
        <h2 id="problem" class="mt-3 text-2xl font-bold">The challenge</h2>
        <p class="mt-4 text-muted">{p.problem}</p>
      </section>
      <section class="card" data-reveal="1" aria-labelledby="solution">
        <span class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">02 · Solution</span>
        <h2 id="solution" class="mt-3 text-2xl font-bold">What we built</h2>
        <ul class="prose-ct">{p.solution.map((s) => <li>{s}</li>)}</ul>
      </section>
      <section class="card" data-reveal="2" aria-labelledby="result">
        <span class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan-text">03 · Result</span>
        <h2 id="result" class="mt-3 text-2xl font-bold">What changed</h2>
        <ul class="prose-ct">{p.results.map((r) => <li>{r}</li>)}</ul>
      </section>
    </div>

    {p.metrics && p.metrics.length > 0 && (
      <div class="wrap mt-6">
        <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.metrics.map((m, i) => (
            <div class="card flex flex-col text-center" data-reveal={String(i)}>
              <dt class="order-2 mt-2 text-sm text-muted">{m.label}</dt>
              <dd class="font-display text-4xl font-extrabold tabular-nums text-gradient" data-count={m.value} data-prefix={m.prefix ?? ''} data-suffix={m.suffix ?? ''}>{m.prefix}{m.value}{m.suffix}</dd>
            </div>
          ))}
        </dl>
      </div>
    )}

    <div class="wrap mt-16">
      <div class="max-w-2xl" data-reveal>
        <p class="eyebrow">Before / after</p>
        <h2 class="mt-3 text-3xl font-bold">Drag to compare.</h2>
      </div>
      <div class="mt-8" data-reveal>
        <BeforeAfter before={p.before} after={p.after} label={p.title} />
      </div>
    </div>

    <nav class="wrap mt-16" aria-label="Next project">
      <a href={`/projects/${next.slug}/`} class="card card-hover group flex items-center justify-between gap-6 no-underline" data-reveal>
        <span>
          <span class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Next project</span>
          <span class="mt-2 block font-display text-2xl font-bold text-ink">{next.title}</span>
          <span class="mt-1 block text-muted">{next.outcome}</span>
        </span>
        <span class="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:translate-x-1"><Icon name="arrowRight" /></span>
      </a>
    </nav>
  </article>

  <CtaBand title="Want results like these?" cta="Get results like these" />
</Layout>
````

## File: src/pages/index.astro
````astro
---
import Layout from '../layouts/Layout.astro';
import Icon from '../components/Icon.astro';
import HeroNetwork from '../components/HeroNetwork.astro';
import SectionHeading from '../components/SectionHeading.astro';
import ServicesExplorer from '../components/ServicesExplorer.astro';
import ProjectCard from '../components/ProjectCard.astro';
import CtaBand from '../components/CtaBand.astro';
import { bookingHref, stats, technologies, testimonials } from '../data/site';
import { projects } from '../data/projects';

const featured = projects.filter((p) => p.featured).slice(0, 4);
const headline = ['Your', 'Azure,', 'running', 'smoothly,'];

const reasons = [
  { icon: 'user', title: 'Founder-led delivery', text: 'You work directly with the engineer who designs and builds your platform. No hand-offs, no account-manager layer.' },
  { icon: 'code', title: 'Everything as code', text: 'Infrastructure, pipelines, and policies are versioned and documented, so your environment is never a black box.' },
  { icon: 'lock', title: 'Security by default', text: 'Identity, network boundaries, and guardrails are designed in from day one, not bolted on after an incident.' },
  { icon: 'gauge', title: 'Cost-aware operations', text: 'Monthly reviews keep spend visible and right-sized as your workloads and team grow.' },
] as const;

const process = [
  { title: 'Assess', text: 'Review your environment, priorities, risks, and constraints.' },
  { title: 'Design', text: 'Agree the target architecture, security approach, and cost model.' },
  { title: 'Build', text: 'Deliver in tested increments with automation and monitoring included.' },
  { title: 'Operate', text: 'Monitor, maintain, and improve as your needs evolve.' },
];
---

<Layout
  title="Clouditech | Azure Managed Services, Migration & DevOps in the Philippines"
  description="Clouditech builds, automates, and manages secure Microsoft Azure platforms for growing businesses: cloud migration, Azure DevOps, managed cloud operations, and AI automation."
  jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Clouditech', url: 'https://clouditechsolution.com' }]}
>
  <!-- Hero -->
  <section class="bg-aurora relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40" aria-labelledby="hero-title">
    <HeroNetwork />
    <div class="wrap grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p class="eyebrow hero-in" style="--d:0">Managed Microsoft Azure services</p>
        <h1 id="hero-title" class="mt-6 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
          {headline.map((word, i) => <span class="hero-word mr-[0.25em]" style={`--d:${i + 1}`}>{word}</span>)}
          <span class="hero-word text-gradient" style="--d:5">secure, and on budget.</span>
        </h1>
        <p class="hero-in mt-6 max-w-xl text-lg text-muted sm:text-xl" style="--d:6">
          Clouditech builds, automates, and operates Azure for growing businesses, so your team can ship with confidence instead of firefighting infrastructure.
        </p>
        <div class="hero-in mt-9 flex flex-wrap gap-3" style="--d:7">
          <a href={bookingHref} class="btn btn-primary !min-h-12 !px-6 !text-base">Book a free Azure assessment <Icon name="arrowRight" /></a>
          <a href="/projects/" class="btn btn-secondary !min-h-12 !px-6 !text-base">See our projects</a>
        </div>
        <ul class="hero-in mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" style="--d:8" aria-label="Highlights">
          <li class="flex items-center gap-2"><Icon name="check" class="size-4 text-cyan-text" strokeWidth={2.5} />Founder-led engineering</li>
          <li class="flex items-center gap-2"><Icon name="check" class="size-4 text-cyan-text" strokeWidth={2.5} />Infrastructure as code</li>
          <li class="flex items-center gap-2"><Icon name="check" class="size-4 text-cyan-text" strokeWidth={2.5} />Based in Makati, serving remote clients</li>
        </ul>
      </div>

      <aside class="hero-in hero-float card !p-7" style="--d:6" aria-label="Managed service overview">
        <div class="flex items-center justify-between">
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Platform status</p>
          <span class="inline-flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan-text"><span class="pulse size-2 rounded-full bg-cyan"></span>Operational</span>
        </div>
        <p class="mt-5 font-display text-xl font-bold leading-snug">One accountable partner across your cloud lifecycle.</p>
        <ul class="mt-6 grid gap-3">
          {[
            ['Platform', 'Microsoft Azure', 'layers'],
            ['Delivery', 'Infrastructure as code', 'code'],
            ['Operations', 'Monitoring & optimization', 'gauge'],
            ['Security', 'Identity-first guardrails', 'lock'],
          ].map(([k, v, icon]) => (
            <li class="flex items-center gap-3 rounded-xl border border-line/80 bg-white/70 px-4 py-3">
              <span class="icon-tile !size-9 !rounded-xl"><Icon name={icon as 'layers'} class="!size-[1.1rem]" /></span>
              <span class="text-sm text-muted">{k}</span>
              <strong class="ml-auto text-right text-sm font-semibold">{v}</strong>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  </section>

  <!-- Services -->
  <section id="services" class="section-pad" aria-labelledby="services-title">
    <div class="wrap">
      <SectionHeading id="services-title" eyebrow="What we do best" title="Everything your Azure platform needs, from first migration to daily operations." intro="Pick a service to see the outcomes, deliverables, and typical stack." />
      <ServicesExplorer />
    </div>
  </section>

  <!-- Featured projects -->
  <section id="projects" class="section-pad relative bg-white/50" aria-labelledby="projects-title">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="projects-title" eyebrow="Selected work" title="Work that solves real operating problems." intro="Each project starts with a real problem and ends with a platform the team can actually run." />
        <a href="/projects/" class="btn btn-secondary" data-reveal>View all projects <Icon name="arrowRight" /></a>
      </div>
      <div class="mt-12 grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => <ProjectCard project={p} index={i} />)}
      </div>
    </div>
  </section>

  <!-- Why Clouditech + stats -->
  <section id="why" class="section-pad" aria-labelledby="why-title">
    <div class="wrap">
      <SectionHeading id="why-title" eyebrow="Why Clouditech" title="Senior expertise, without the enterprise overhead." center />
      {stats.length > 0 && (
        <dl class="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div class="card flex flex-col text-center" data-reveal={String(i)}>
              <dt class="order-2 mt-2 text-sm text-muted">{s.label}</dt>
              <dd class="font-display text-5xl font-extrabold tabular-nums text-gradient" data-count={s.value} data-suffix={s.suffix ?? ''}>{s.value}{s.suffix}</dd>
            </div>
          ))}
        </dl>
      )}
      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <div data-reveal={String(i)}>
            <article class="card card-hover h-full">
              <span class="icon-tile"><Icon name={r.icon} /></span>
              <h3 class="mt-5 text-lg font-bold">{r.title}</h3>
              <p class="mt-2 text-[0.95rem] text-muted">{r.text}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  </section>

  <!-- Process -->
  <section id="process" class="section-pad bg-white/50" aria-labelledby="process-title">
    <div class="wrap">
      <SectionHeading id="process-title" eyebrow="How we work" title="A predictable path from assessment to operation." intro="Every engagement makes decisions visible, reduces delivery risk, and leaves your platform easier to run." />
      <ol class="process relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
        <span class="process-line" data-reveal aria-hidden="true"></span>
        {process.map((step, i) => (
          <li class="relative max-md:grid max-md:grid-cols-[3rem_1fr] max-md:gap-x-5" data-reveal={String(i + 1)}>
            <span class="relative z-10 grid size-12 place-items-center rounded-full bg-primary font-mono text-sm font-bold text-white shadow-[0_0_0_8px_rgb(23_105_224/0.12)] max-md:row-span-2">0{i + 1}</span>
            <h3 class="text-xl font-bold max-md:self-end md:mt-5">{step.title}</h3>
            <p class="mt-2 text-muted max-md:col-start-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>

  <!-- Technologies -->
  <section id="technology" class="section-pad !pb-12" aria-labelledby="tech-title">
    <div class="wrap">
      <SectionHeading id="tech-title" eyebrow="Technology" title="Built on platforms you already trust." center />
    </div>
    <div class="marquee mt-12 overflow-hidden" data-reveal>
      <ul class="marquee-track flex w-max gap-4">
        {[...technologies, ...technologies].map((t, i) => (
          <li data-clone={i >= technologies.length ? '' : undefined} aria-hidden={i >= technologies.length ? 'true' : undefined} class="whitespace-nowrap rounded-full border border-line bg-white/80 px-6 py-3 font-display text-base font-semibold text-muted transition-colors hover:border-primary/30 hover:text-primary">{t}</li>
        ))}
      </ul>
    </div>
  </section>

  {testimonials.length > 0 && (
    <section id="testimonials" class="section-pad" aria-labelledby="testimonials-title">
      <div class="wrap">
        <SectionHeading id="testimonials-title" eyebrow="Client voices" title="What teams say after working with us." center />
        <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure class="card" data-reveal={String(i)}>
              <Icon name="quote" class="size-8 text-primary/40" />
              <blockquote class="mt-4 text-ink">{t.quote}</blockquote>
              <figcaption class="mt-6 text-sm"><strong class="block">{t.name}</strong><span class="text-muted">{t.role}, {t.company}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )}

  <CtaBand />
</Layout>

<style>
  .hero-word, .hero-in {
    display: inline-block;
    animation: hero-rise var(--dur-hero) var(--ease-out-expo) both;
    animation-delay: calc(var(--d) * 80ms);
  }
  .hero-in { display: block; }
  .hero-in.flex { display: flex; }
  .hero-in.eyebrow { display: inline-flex; }
  @keyframes hero-rise { from { opacity: 0; transform: translateY(18px); } }

  .hero-float { animation: hero-rise var(--dur-hero) var(--ease-out-expo) both, float 6s ease-in-out 1.2s infinite; animation-delay: 480ms, 1.2s; }
  @keyframes float { 50% { translate: 0 -8px; } }

  .pulse { box-shadow: 0 0 0 0 rgb(11 143 131 / 0.5); animation: pulse 2s infinite; }
  @keyframes pulse { 70% { box-shadow: 0 0 0 8px rgb(11 143 131 / 0); } 100% { box-shadow: 0 0 0 0 rgb(11 143 131 / 0); } }

  .process-line {
    position: absolute;
    left: 1.5rem;
    top: 1.5rem;
    bottom: 1.5rem;
    width: 2px;
    background: linear-gradient(180deg, var(--color-primary), var(--color-cyan));
    transform-origin: top;
  }
  @media (min-width: 768px) {
    .process-line { left: 1.5rem; right: 1.5rem; top: 1.5rem; bottom: auto; width: auto; height: 2px; background: linear-gradient(90deg, var(--color-primary), var(--color-cyan)); transform-origin: left; }
  }
  :global(.js) .process-line[data-reveal] { opacity: 1; transform: scaleY(0); transition: transform 1.4s var(--ease-in-out-smooth); }
  :global(.js) .process-line[data-reveal].is-visible { transform: none; }
  @media (min-width: 768px) {
    :global(.js) .process-line[data-reveal] { transform: scaleX(0); }
    :global(.js) .process-line[data-reveal].is-visible { transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-float { animation: none; }
    :global(.js) .process-line[data-reveal] { transform: none; }
  }
</style>
````

## File: .gitignore
````
.copilot-azure/
node_modules/
dist/
.astro/
repomix-output.*
````

## File: src/data/projects.ts
````typescript
export interface ProjectMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  services: string[];
  outcome: string;
  highlight: string;
  stack: string[];
  problem: string;
  solution: string[];
  results: string[];
  before: string[];
  after: string[];
  // Add only verified figures. Metric tiles render only when this array has entries.
  metrics?: ProjectMetric[];
  // Live deployment of the project. Rendered as a "Visit live site" link when present.
  url?: string;
  // Preview image shown as the card cover. Falls back to a generated SVG when absent.
  image?: string;
  previewLabel?: string;
  featured: boolean;
  accent: string;
}

export const projects: Project[] = [
  {
    slug: 'request-hub',
    title: 'Request Hub',
    category: 'Internal platform',
    services: ['azure-devops', 'managed-it'],
    outcome: 'A single place to raise, route, and track requests, with live dashboards for every role.',
    highlight: 'Real-time dashboards',
    stack: ['Azure App Service', 'Static Web Apps', 'Role-based access', 'Dashboards'],
    problem:
      'Requests arrived through email threads and chat messages. Nobody had a reliable view of what was open, who owned it, or how long it had been waiting.',
    solution: [
      'Designed a ticketing and request-management platform with role-based workflows',
      'Hosted on Azure App Service and Static Web Apps with automated deployments',
      'Built real-time dashboards so leads can see workload and bottlenecks at a glance',
    ],
    results: [
      'One source of truth for every request',
      'Clear ownership and status at each step',
      'Managers see workload and ageing in real time',
    ],
    before: ['Requests scattered across email and chat', 'No ownership or status tracking', 'Reporting compiled manually'],
    after: ['Single request portal with routing', 'Role-based workflow with clear owners', 'Live dashboards, no manual reports'],
    url: 'https://esgrequesthub.com/',
    image: '/assets/projects/request-hub.webp',
    featured: true,
    accent: '#1769e0',
  },
  {
    slug: 'azure-csp-calculator',
    title: 'Azure CSP Calculator',
    category: 'Pricing tool',
    services: ['managed-it'],
    outcome: 'Consistent Cloud Solution Provider quotes without spreadsheet back-and-forth.',
    highlight: 'Consistent quoting',
    stack: ['Pricing engine', 'CSP workflow', 'Azure'],
    problem:
      'CSP licensing quotes were assembled by hand in spreadsheets, so the same request could produce different numbers depending on who prepared it.',
    solution: [
      'Built a cost-estimation engine for Cloud Solution Provider licensing',
      'Standardized pricing inputs and margin rules in one place',
      'Produced clean, shareable quote outputs',
    ],
    results: ['Repeatable quotes from shared pricing rules', 'Less manual spreadsheet work', 'Faster turnaround on licensing requests'],
    before: ['Spreadsheet-based quoting', 'Inconsistent numbers between preparers', 'Slow turnaround'],
    after: ['Central pricing engine', 'Same inputs → same quote', 'Faster quote preparation'],
    url: 'https://azurecsp.clouditechsolution.com/',
    image: '/assets/projects/azure-csp-calculator.webp',
    featured: true,
    accent: '#0b8f83',
  },
  {
    slug: 'learning-portal',
    title: 'Learning & Development Portal',
    category: 'Learning platform',
    services: ['support', 'azure-devops'],
    outcome: 'Structured learning paths with progress tracking and rich content delivery.',
    highlight: 'Tracked learning paths',
    stack: ['Learning platform', 'Progress tracking', 'Azure'],
    problem:
      'Training material lived in shared folders with no structure, and there was no way to see who had completed what.',
    solution: [
      'Built a learning platform with structured paths and modules',
      'Added progress tracking for learners and managers',
      'Delivered rich content in a consistent, accessible format',
    ],
    results: ['Clear learning paths instead of loose files', 'Visible progress for learners and leads', 'Easier onboarding for new team members'],
    before: ['Files in shared folders', 'No completion visibility', 'Ad-hoc onboarding'],
    after: ['Structured learning paths', 'Progress tracking per learner', 'Repeatable onboarding'],
    url: 'https://ldp.clouditechsolution.com/',
    image: '/assets/projects/learning-portal.svg',
    previewLabel: 'Illustrative preview',
    featured: true,
    accent: '#6e56cf',
  },
  {
    slug: 'putocopy',
    title: 'PutoCopy',
    category: 'Productivity utility',
    services: ['ai-automation'],
    outcome: 'A focused utility that removes repetitive document-copy steps from everyday workflows.',
    highlight: 'Fewer manual steps',
    stack: ['Productivity', 'Workflow automation'],
    problem: 'Copying and reformatting content between documents was a repetitive, error-prone daily task.',
    solution: [
      'Designed a single-purpose utility around the exact repetitive workflow',
      'Kept the interface minimal so it is usable without training',
    ],
    results: ['Repetitive copy steps reduced to a single action', 'Fewer formatting mistakes'],
    before: ['Manual copy and reformat', 'Frequent formatting errors'],
    after: ['One-step content copy', 'Consistent output every time'],
    featured: false,
    accent: '#ff8a4c',
  },
  {
    slug: 'seller-development-request-form',
    title: 'Seller Development Request Form',
    category: 'Request workflow',
    services: ['azure-devops', 'managed-it'],
    outcome: 'A guided intake form that captures seller development requests in one place and routes them for approval.',
    highlight: 'Guided intake & approval',
    stack: ['Intake form', 'Approval workflow', 'Azure hosting'],
    problem:
      'Seller development requests arrived through email and chat with missing details, so the team chased information and rebuilt the same request by hand before anything could be actioned.',
    solution: [
      'Designed a step-by-step request form with required fields and validation',
      'Built a submission workflow with status tracking and an admin review view',
      'Hosted the app on Azure with automated deployments from source control',
    ],
    results: [
      'Every request captured with complete, consistent details',
      'Requests triaged and approved from one dashboard',
      'Less back-and-forth chasing missing information',
    ],
    before: [
      'Requests sent by email and chat',
      'Missing details and manual rework',
      'No visibility of approval status',
    ],
    after: [
      'Guided form with required fields',
      'Structured review and approval flow',
      'Clear status for every request',
    ],
    url: 'https://sellerdevelopmentrf.clouditechsolution.com/',
    image: '/assets/projects/seller-development-request-form.webp',
    featured: true,
    accent: '#c2410c',
  },
  {
    slug: 'pesopath',
    title: 'PesoPath',
    category: 'Personal finance app',
    services: ['azure-devops'],
    outcome: 'Track spending, manage installments, and plan debt payments in one app that works offline.',
    highlight: 'Offline budgeting & debt planning',
    stack: ['JavaScript', 'Progressive Web App', 'Browser storage', 'Azure Static Web Apps'],
    problem:
      'When spending, bills, and debts are tracked separately, it is hard to see what is left to spend or decide which debt to pay first.',
    solution: [
      'Combined transactions, monthly budgets, upcoming bills, and installments in one dashboard',
      'Added debt payoff projections for the snowball and avalanche methods',
      'Made the app installable and usable offline, with financial records stored in the browser',
    ],
    results: [
      'Monthly spending and upcoming payments are visible together',
      'Users can compare payoff timelines before deciding which debt to prioritize',
      'Financial records can be reviewed offline without uploading them',
    ],
    before: ['Separate spending and bill records', 'Manual checks for installment due dates', 'Rough payoff estimates'],
    after: ['One dashboard for spending and bills', 'Upcoming installment payments at a glance', 'Payoff projections by strategy'],
    url: 'https://pesopath.clouditechsolution.com/',
    image: '/assets/projects/pesopath.webp',
    featured: false,
    accent: '#15803d',
  },
];
````

## File: README.md
````markdown
# Clouditech Website

Marketing site for **Clouditech Information Technology Solutions**, a founder-led Azure managed services provider. It is built with [Astro](https://astro.build) and Tailwind CSS v4 and deployed to Azure Static Web Apps.

## Getting started

Requires **Node.js 22.23 or later**.

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # astro check (types) + static build to dist/
npm run preview   # serve the production build
```

## Structure

- `src/pages/`: routes (home, services + `[slug]`, projects + `[slug]`, about, contact, 404, `sitemap.xml`)
- `src/layouts/Layout.astro`: SEO/OG meta, JSON-LD, view transitions, skip link
- `src/components/`: Nav, Footer, HeroNetwork (canvas), ServicesExplorer (tabs), ProjectCard, BeforeAfter, CtaBand, PageHeader, Icon
- `src/data/`: **content source of truth**. Edit these files rather than the markup:
  - `site.ts`: contact details, `schedulerUrl`, nav, stats, testimonials, technologies
  - `services.ts`: the five service lines and the delivery journey
  - `projects.ts`: case studies (problem, solution, results, before/after, optional `metrics`)
- `src/scripts/motion.ts`: nav state, scroll reveals, counters, card tilt
- `src/styles/global.css`: design tokens (`@theme`), utilities, motion system
- `public/`: static assets, `staticwebapp.config.json` (CSP, headers, 404), logos, icons

## Project previews

Project URLs, preview images, and featured visibility are configured in `src/data/projects.ts`. The homepage shows up to four featured projects; all projects remain searchable on the portfolio page. Previews and “Visit live site” links open the configured URL in a new tab, while case-study links stay on this site.

`ProjectPreview.astro` shares an uncropped, responsive browser-style preview between cards and case studies. Store screenshots in `public/assets/projects/` at 1440 × 1000 pixels, capturing only public pages without credentials or private data. Optimize delivery images as WebP; PNG captures can be kept as originals. Use `previewLabel: 'Illustrative preview'` for concept artwork instead of a real screenshot. The Learning & Development Portal uses a labeled illustration because its live URL returned “403 — web app stopped” when checked on November 5, 2026; replace it with an approved screenshot when available.

## Brand and design system ("Liquid Glass Cloud")

- Canvas `#f5f8fc`, ink `#0e1e36`, primary blue `#1769e0`, operational cyan `#0b8f83` (use `#08766d` for cyan text to meet WCAG AA)
- Type: Plus Jakarta Sans (display), Inter (body), JetBrains Mono (labels). All fonts are self-hosted via Fontsource.
- `assets/logo-mark.svg` is the source of truth for the C-path mark. Keep it readable at 16px and allow clear space of at least one terminal-node diameter.

## Motion and accessibility

- Motion uses CSS, IntersectionObserver, and a lightweight canvas, with no animation libraries. Durations come from `--dur-*` tokens and use expo-out easing.
- `prefers-reduced-motion` turns off reveals, tilt, parallax, and counters (content shows immediately), and the hero canvas renders as a static frame.
- `prefers-reduced-transparency` replaces glass blur with solid surfaces.
- Includes a skip link, semantic landmarks, ARIA tabs with arrow-key support, visible focus, 44px targets, and an accessible mobile menu with Escape support. Pages were checked with axe (WCAG 2.1 AA) at 375px.

## Deployment

`.github/workflows/azure-static-web-apps-*.yml` runs `npm ci && npm run build` and uploads `dist/` (`skip_app_build: true`). Pushes to `main` deploy to production, and pull requests get a preview environment.

## Before production launch

1. Set `schedulerUrl` in `src/data/site.ts` (Microsoft Bookings, Calendly, etc.). Until it is set, booking CTAs fall back to email.
2. Add real, approved numbers to `metrics` in `src/data/projects.ts` and quotes to `testimonials` in `src/data/site.ts`. The testimonials section stays hidden while that list is empty.
3. Confirm certifications, registrations, service coverage, and availability claims.
4. Contact form: it currently opens a pre-filled email. To capture submissions server-side, add an Azure Functions API, then update `form-action`/`connect-src` in the CSP.
5. Submit `/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

© 2026 Clouditech Information Technology Solutions
````
