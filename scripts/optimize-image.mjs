/**
 * Converts a source photograph into the responsive AVIF + WebP set used by the site.
 *
 *   npm run image -- path/to/photo.jpg wheat-ears
 *
 * Writes public/images/<name>-<480|800|1200|1800>.<avif|webp> (never upscaling) and prints
 * the intrinsic size to copy into src/app/config/images.ts.
 */
import { mkdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200, 1800];
const [source, name] = process.argv.slice(2);

if (!source || !name) {
  console.error('Usage: npm run image -- <source-file> <image-name>');
  process.exit(1);
}

const outDir = fileURLToPath(new URL('../public/images/', import.meta.url));
await mkdir(outDir, { recursive: true });

const { width, height } = await sharp(source).rotate().metadata();
for (const target of WIDTHS) {
  const pipeline = sharp(source).rotate().resize({ width: target, withoutEnlargement: true });
  await pipeline.clone().webp({ quality: 76 }).toFile(join(outDir, `${name}-${target}.webp`));
  await pipeline.clone().avif({ quality: 50, effort: 4 }).toFile(join(outDir, `${name}-${target}.avif`));
}

console.log(`${basename(source)} -> ${name}: ${width}x${height}`);
console.log(`image('${name}', ${width}, ${height}, 'Describe the photograph for screen readers'),`);
