# Image credits & licensing

All photographs are sourced from [Pexels](https://www.pexels.com) and used under the
[Pexels License](https://www.pexels.com/license/) (free for commercial and non-commercial use; attribution is
appreciated but not required). Each image was visually checked for subject relevance and downloaded into
`public/images` (AVIF + WebP, 480/800/1200/1800 px). Open the link to see the photographer and original.

| Registry key (`src/app/config/images.ts`) | Used for | Pexels page |
|---|---|---|
| `heroFields` | Hero, Open Graph image | https://www.pexels.com/photo/6474843/ |
| `aboutFarm` | About | https://www.pexels.com/photo/2042161/ |
| `aboutHarvest` | About | https://www.pexels.com/photo/6412598/ |
| `saffronThreads` | Kesar feature | https://www.pexels.com/photo/10487658/ |
| `saffronPetals` | Kesar feature, gallery | https://www.pexels.com/photo/14411011/ |
| `saffronHarvest` | Gallery | https://www.pexels.com/photo/19029722/ |
| `mushroomHarvest` | Mushrooms, gallery | https://www.pexels.com/photo/2478421/ |
| `mushroomFarm` | Gallery | https://www.pexels.com/photo/31243424/ |
| `wheatEars` | Wheat | https://www.pexels.com/photo/7891849/ |
| `wheatField` | Gallery | https://www.pexels.com/photo/9298428/ |
| `cornCobs` | Corn | https://www.pexels.com/photo/13094647/ |
| `cornSunset` | Corn, gallery | https://www.pexels.com/photo/1382102/ |
| `pearlsShell` | Pearls | https://www.pexels.com/photo/36229128/ |
| `pearlsOysters` | Gallery | https://www.pexels.com/photo/31186058/ |
| `pearlsStrands` | Gallery | https://www.pexels.com/photo/5357486/ |
| `pearlsOysterHand` | Pearls | https://www.pexels.com/photo/7454171/ |
| `farmGoldenHour` | Gallery | https://www.pexels.com/photo/259857/ |

## Replacing photographs with your own

1. `npm run image -- path/to/your-photo.jpg new-name` (creates all eight files in `public/images`).
2. Add or edit the entry in `src/app/config/images.ts` (dimensions and alt text are printed / required).
3. Point the section at it in `src/app/config/content.ts` (products, gallery) or the section component.

Icons are inlined path data from [Bootstrap Icons](https://icons.getbootstrap.com) (MIT). Fonts (Playfair Display,
DM Sans) are self-hosted via `@fontsource-variable` (SIL Open Font License).
