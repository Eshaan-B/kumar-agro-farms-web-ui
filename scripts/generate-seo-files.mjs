/**
 * Generates public/sitemap.xml and public/robots.txt from the site URL in
 * src/app/config/site.config.ts. Runs automatically before `npm run build`.
 *
 * Reading a .ts file directly relies on Node's built-in type stripping (Node 22.18+ / 24+);
 * site.config.ts is intentionally free of imports and non-erasable syntax for this reason.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const { SITE } = await import('../src/app/config/site.config.ts');
const origin = SITE.url.replace(/\/$/, '');
const publicDir = new URL('../public/', import.meta.url);
const today = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

await writeFile(fileURLToPath(new URL('sitemap.xml', publicDir)), sitemap);
await writeFile(fileURLToPath(new URL('robots.txt', publicDir)), robots);
console.log(`SEO files written for ${origin}`);
