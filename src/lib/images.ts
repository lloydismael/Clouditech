import type { ImageMetadata } from 'astro';

// High-fidelity screenshots dropped into src/assets/projects/ are optimised at build time
// (AVIF + WebP, responsive srcset). Files are matched to project data by file name, so
// '/assets/projects/request-hub.webp' in projects.ts picks up 'src/assets/projects/request-hub.png'.
// When no local source exists, components fall back to the original /public URL.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

const baseName = (p: string) => (p.split('/').pop() ?? '').replace(/\.[^.]+$/, '').toLowerCase();
const byName = new Map(Object.entries(files).map(([path, mod]) => [baseName(path), mod.default]));

export function findLocalImage(publicPath?: string): ImageMetadata | undefined {
  if (!publicPath || publicPath.endsWith('.svg')) return undefined;
  return byName.get(baseName(publicPath));
}

const WIDTHS = [480, 720, 960, 1280, 1600, 2160, 2880];
export function widthsFor(img: ImageMetadata): number[] {
  const list = WIDTHS.filter((w) => w <= img.width);
  return list.length ? list : [img.width];
}
