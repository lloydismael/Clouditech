import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { contentUpdated } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site!.href.replace(/\/$/, '');
  // Real per-page dates from src/data, so search engines only recrawl pages that changed.
  const latest = (dates: (string | undefined)[]) => dates.filter((d): d is string => Boolean(d)).sort().at(-1) ?? contentUpdated;
  const paths: [string, string, string][] = [
    ['/', '1.0', contentUpdated],
    ['/services/', '0.9', latest(services.map((s) => s.updated))],
    ['/projects/', '0.9', latest(projects.map((p) => p.updated))],
    ['/about/', '0.7', contentUpdated],
    ['/contact/', '0.8', contentUpdated],
    ...services.map((s): [string, string, string] => [`/services/${s.slug}/`, '0.8', s.updated ?? contentUpdated]),
    ...projects.map((p): [string, string, string] => [`/projects/${p.slug}/`, '0.7', p.updated ?? contentUpdated]),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(([path, priority, lastmod]) => `  <url><loc>${base}${path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
