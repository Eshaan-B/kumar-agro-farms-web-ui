/**
 * Centralised image registry.
 *
 * Every photograph lives in `public/images` as `<name>-<width>.avif|webp`
 * (480 / 800 / 1200 / 1800 px wide). To swap in a real farm photograph:
 *   1. Run `npm run image -- <source-file> <name>` (see scripts/optimize-image.mjs); it writes
 *      all eight files and prints the dimensions, or export the same files yourself.
 *   2. Update `width`, `height` and `alt` for the entry below.
 *
 * Photo sources and licences are listed in IMAGE-CREDITS.md (all from Pexels).
 */
export interface ImageAsset {
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export const IMAGE_WIDTHS = [480, 800, 1200, 1800] as const;

const image = (name: string, width: number, height: number, alt: string): ImageAsset => ({
  name,
  width,
  height,
  alt,
});

export const IMAGES = {
  heroFields: image(
    'hero-fields',
    2400,
    2344,
    'Rows of young green crops stretching toward a golden sunrise sky over farmland',
  ),
  aboutFarm: image(
    'about-farm',
    2400,
    1603,
    'Green pasture with a white barn and long shadows in soft morning sunlight',
  ),
  aboutHarvest: image(
    'about-harvest',
    2400,
    1600,
    'Hands holding freshly harvested ears of grain in a golden field',
  ),

  saffronThreads: image(
    'saffron-threads',
    2400,
    1600,
    'Deep red saffron threads resting in a wooden spoon',
  ),
  saffronPetals: image(
    'saffron-petals',
    2400,
    3200,
    'A heap of freshly picked purple saffron crocus flowers with orange-red stigmas',
  ),
  saffronHarvest: image(
    'saffron-harvest',
    2400,
    1600,
    'Cupped hands holding freshly picked saffron crocus flowers above the soil',
  ),
  mushroomHarvest: image(
    'mushroom-harvest',
    2400,
    1600,
    'Hands lifting a cluster of white oyster mushrooms growing from a cultivation bag',
  ),
  mushroomFarm: image(
    'mushroom-farm',
    2400,
    3600,
    'Beds of brown button mushrooms growing in an indoor mushroom farm',
  ),
  wheatEars: image(
    'wheat-ears',
    2400,
    1607,
    'Close view of golden wheat ears ripening in the field',
  ),
  wheatField: image(
    'wheat-field',
    2400,
    1600,
    'A wide golden wheat field rolling toward green farmland under a bright cloudy sky',
  ),

  cornCobs: image(
    'corn-cobs',
    2400,
    1600,
    'Three bright yellow corn cobs with husks laid out on dry straw',
  ),
  cornSunset: image(
    'corn-sunset',
    2400,
    1600,
    'A tall green cornfield lit by low golden sunlight',
  ),
  pearlsShell: image(
    'pearls-shell',
    2400,
    3200,
    'Strands of pearls draped over a mother-of-pearl shell on ivory fabric',
  ),
  pearlsOysters: image(
    'pearls-oysters',
    2400,
    3600,
    'Loose pearls resting among opened oyster shells',
  ),
  pearlsStrands: image(
    'pearls-strands',
    2400,
    1706,
    'A loose strand of cream pearls on a clean white surface',
  ),
  pearlsOysterHand: image(
    'pearls-oyster-hand',
    2400,
    1787,
    'A hand holding an opened pearl oyster with a pearl visible inside',
  ),

  farmGoldenHour: image(
    'farm-golden-hour',
    2199,
    1234,
    'A farm field and old barn lit by low golden-hour sunlight',
  ),
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;

/** Builds a relative asset URL so the document `<base href>` is respected. */
export const imageUrl = (asset: ImageAsset, width: number, format: 'avif' | 'webp'): string =>
  `images/${asset.name}-${width}.${format}`;

export const imageSrcset = (asset: ImageAsset, format: 'avif' | 'webp'): string =>
  IMAGE_WIDTHS.map((w) => `${imageUrl(asset, w, format)} ${w}w`).join(', ');
