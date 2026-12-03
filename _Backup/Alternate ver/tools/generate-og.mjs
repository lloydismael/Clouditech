// Generates 1200x630 Open Graph images for every page from src/data.
//   npm run og
// Needs Node 22.18+ (reads src/data/*.ts directly) and, for exact typography, the fonts
// Unbounded, Space Grotesk, IBM Plex Mono and EB Garamond installed on your system.
// Output: public/og-image.png, public/og/*.png, public/og/projects/<slug>.png, public/og/services/<slug>.png
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { projects } = await import(resolve(root, 'src/data/projects.ts'));
const { services } = await import(resolve(root, 'src/data/services.ts'));

const DISPLAY = "'Unbounded', 'Arial Black', sans-serif";
const SANS = "'Space Grotesk', 'Space Grotesk Light', 'Segoe UI', Arial, sans-serif";
const SERIF = "'EB Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', Consolas, monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const w of String(text).split(/\s+/)) {
    if ((line + ' ' + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

const mark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 64})"><rect x="1" y="1" width="62" height="62" rx="15" fill="#121210"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#fff" stroke-opacity=".14"/><rect x="13" y="17" width="38" height="8" rx="4" fill="#c6f432"/><rect x="13" y="28" width="27" height="8" rx="4" fill="#c6f432"/><rect x="13" y="39" width="15" height="8" rx="4" fill="#c6f432"/><rect x="32" y="39" width="8" height="8" rx="1.5" fill="#ff4f1f"/></g>`;

function card({ eyebrow, title, accent, subtitle, color = '#c6f432', tags = [] }) {
  const lines = wrap(title, 22).slice(0, 3);
  const size = lines.length > 2 ? 62 : 74;
  const top = 245;
  const subY = top + lines.length * size * 1.02 + 34;
  const maxSub = lines.length > 2 ? 1 : 2;
  const allSub = wrap(subtitle ?? '', 64);
  const sub = allSub.slice(0, maxSub);
  if (allSub.length > maxSub) sub[maxSub - 1] = sub[maxSub - 1].replace(/[,.;:]?$/, '…');
  const renderLine = (l) => {
    if (!accent || !l.includes(accent)) return esc(l);
    const [a, b] = l.split(accent);
    return `${esc(a)}<tspan font-family="${SERIF}" font-style="italic" font-size="${size * 1.12}" fill="${color}">${esc(accent)}</tspan>${esc(b)}`;
  };
  let x = 64;
  const chips = [];
  for (const t of tags.slice(0, 4)) {
    const w = 28 + t.length * 11.2;
    if (x + w > 860) break;
    chips.push(`<rect x="${x}" y="532" width="${w}" height="40" rx="20" fill="none" stroke="#efede6" stroke-opacity=".28"/><text x="${x + w / 2}" y="558" text-anchor="middle" font-family="${MONO}" font-size="17" fill="#c9c6bc">${esc(t)}</text>`);
    x += w + 10;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="85%" cy="15%" r="55%"><stop offset="0" stop-color="${color}" stop-opacity=".38"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
    <pattern id="cols" width="300" height="630" patternUnits="userSpaceOnUse"><rect width="1" height="630" fill="#fff" fill-opacity=".05"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="#0d0d0c"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#cols)"/>
  ${mark(64, 58, 52)}
  <text x="132" y="94" font-family="${DISPLAY}" font-size="28" letter-spacing="-1.2" fill="#efede6">clouditech</text>
  <circle cx="${1136 - eyebrow.length * 12.4 - 16}" cy="88" r="5" fill="#ff4f1f"/>
  <text x="1136" y="94" text-anchor="end" font-family="${MONO}" font-size="18" letter-spacing="1.5" fill="#efede6">${esc(eyebrow.toUpperCase())}</text>
  <rect x="64" y="128" width="1072" height="1" fill="#efede6" fill-opacity=".18"/>
  ${lines.map((l, i) => `<text x="62" y="${top + i * size * 1.02}" font-family="${DISPLAY}" font-size="${size}" letter-spacing="${-size * 0.045}" fill="#efede6">${renderLine(l)}</text>`).join('\n  ')}
  ${sub.map((l, i) => `<text x="64" y="${subY + i * 36}" font-family="${SANS}" font-size="26" fill="#9d9a90">${esc(l)}</text>`).join('\n  ')}
  ${chips.join('\n  ')}
  <text x="1136" y="558" text-anchor="end" font-family="${MONO}" font-size="17" fill="#9d9a90">clouditechsolution.com</text>
</svg>`;
}

const jobs = [
  ['og-image.png', { eyebrow: 'Managed Azure', title: 'Azure, quietly handled.', accent: 'quietly', subtitle: 'Migration, DevOps, managed cloud operations, and AI automation for growing businesses.', tags: ['Azure', 'DevOps', 'IaC', 'FinOps'] }],
  ['og/projects.png', { eyebrow: 'Selected work', title: 'Work that moved real operations forward.', accent: 'real', subtitle: 'Case studies: problem, solution, and results.', tags: ['Case studies', 'Azure'] }],
  ['og/services.png', { eyebrow: 'Services', title: 'One partner for your whole Azure journey.', accent: 'whole', subtitle: 'From first migration to daily operations.', tags: services.slice(0, 4).map((s) => s.short) }],
  ['og/about.png', { eyebrow: 'About', title: 'Direct expertise. Long-term accountability.', accent: 'Long-term', subtitle: 'Founder-led Azure managed services from Makati City.', tags: ['Founder-led', 'Makati'] }],
  ['og/contact.png', { eyebrow: 'Contact', title: 'Let’s map your next move.', accent: 'next', subtitle: 'Book a free Azure assessment with an engineer.', tags: ['Free assessment'] }],
  ...projects.map((p) => [`og/projects/${p.slug}.png`, { eyebrow: p.category, title: p.title, subtitle: p.outcome, color: p.accent, tags: p.stack }]),
  ...services.map((s) => [`og/services/${s.slug}.png`, { eyebrow: s.title, title: s.headline, subtitle: s.summary, tags: s.stack }]),
];

await mkdir(resolve(root, 'public/og/projects'), { recursive: true });
await mkdir(resolve(root, 'public/og/services'), { recursive: true });
for (const [file, data] of jobs) await sharp(Buffer.from(card(data))).png({ compressionLevel: 9 }).toFile(resolve(root, 'public', file));
console.log(`Generated ${jobs.length} Open Graph images.`);
