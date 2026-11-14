/**
 * Static hosts (GitHub Pages, Netlify, Cloudflare Pages, S3 + CDN...) serve `/404.html` for unknown URLs.
 * The prerendered "/404" route lives in `404/index.html`, so copy it to the expected location.
 */
import { copyFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const browser = new URL('../dist/kumar-agro-farm/browser/', import.meta.url);
const source = fileURLToPath(new URL('404/index.html', browser));
const target = fileURLToPath(new URL('404.html', browser));

try {
  await access(source);
  await copyFile(source, target);
  console.log('Created dist/kumar-agro-farm/browser/404.html');
} catch {
  console.warn('Prerendered 404 page not found; skipping 404.html');
}
