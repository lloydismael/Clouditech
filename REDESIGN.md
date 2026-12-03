# Clouditech v3 redesign: "Signal / Noir"

## Install (VS Code terminal, project root)

```powershell
git checkout -b redesign-v3
# 1. Extract this ZIP over the project root (replace files when asked)
# 2. Remove components the new design no longer uses
Remove-Item src/components/HeroNetwork.astro, src/components/ServicesExplorer.astro, src/components/SectionHeading.astro, src/components/ProjectPreview.astro, src/components/CtaBand.astro, src/components/ThemeToggle.astro -ErrorAction SilentlyContinue
# 3. Install the new fonts and UPDATE package-lock.json (CI uses `npm ci`, so commit the lockfile)
npm install
npm run dev
npm run build
```

If `npm install` cannot resolve a font package version, run `npm i <package>@latest` for that package.

## What changed

| Area | Before | Now |
|---|---|---|
| Look | Blue glass cards | Editorial "Signal / Noir": paper + ink, volt accent, blueprint grid, film grain |
| Fonts | Plus Jakarta / Inter / JetBrains Mono | Unbounded / Space Grotesk / EB Garamond Italic / IBM Plex Mono |
| Logo + favicon | Blue "C" mark | New "stack" mark (layers + blinking cursor) |
| Nav | Full-width bar | iOS liquid-glass pill (desktop) + floating glass tab dock (mobile) |
| Services | Tabs | Huge numbered rows, volt wipe, cursor-following detail card |
| Work | Card grid | Sticky stacked case-study cards that recede as you scroll |
| Motion | Fade-ups | Word-mask reveals, scrubbed text, velocity marquee, magnetic, cursor, page wipes |

## Your action items

- Commit the updated `package-lock.json` after `npm install`.
- Add 2880 × 2000 screenshots to `src/assets/projects/` (same names as in `projects.ts`).
- `public/assets/logo-mark.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` under `public/assets/` are no longer referenced. Delete them once you are happy.
- Re-run `npm run og` after content edits (needs the four fonts installed on your machine for exact typography).

## QA checklist

- [ ] Light / dark / system on every page
- [ ] 375 / 768 / 1440 px; iOS Safari dock + safe areas
- [ ] Keyboard: nav, theme switch (arrows), filters, before/after slider
- [ ] Reduced motion + reduced transparency
- [ ] `npm run build` passes; Lighthouse mobile ≥ 95
