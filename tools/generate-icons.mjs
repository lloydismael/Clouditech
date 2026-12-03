// Generates the favicon set from public/favicon.svg (or a path you pass).
//   npm run icons
// Output (public/): favicon.ico (16/32/48), apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png
// sharp ships with Astro, so no extra dependency is needed.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const svg = await readFile(resolve(root, process.argv[2] ?? 'public/favicon.svg'));
const out = (f) => resolve(root, 'public', f);
const png = (size) => sharp(svg, { density: Math.max(72, Math.ceil((size / 64) * 144)) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size, o);
    dir.writeUInt8(size, o + 1);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((im) => im.data)]);
}

await writeFile(out('favicon.ico'), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size) })))));
// iOS applies its own mask; fill the corners so no transparent edge shows
await sharp(await png(180)).flatten({ background: '#121210' }).png().toFile(out('apple-touch-icon.png'));
await writeFile(out('icon-192.png'), await png(192));
await writeFile(out('icon-512.png'), await png(512));
// Maskable: mark inside the 80% safe zone on a full-bleed background
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#121210' } })
  .composite([{ input: await png(400), top: 56, left: 56 }])
  .png()
  .toFile(out('icon-maskable-512.png'));
console.log('Icons generated.');
