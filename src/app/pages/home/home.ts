import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../config/site.config';
import { SeoService } from '../../core/seo.service';
import { buildStructuredData } from '../../core/structured-data';
import { About } from '../../sections/about/about';
import { Approach } from '../../sections/approach/approach';
import { Contact } from '../../sections/contact/contact';
import { Gallery } from '../../sections/gallery/gallery';
import { Hero } from '../../sections/hero/hero';
import { Products } from '../../sections/products/products';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Products, Approach, Gallery, Contact],
  template: `
    <app-hero />
    <app-about />
    <app-products />
    <app-approach />
    <app-gallery />
    <app-contact />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    seo.update({
      title: `${SITE.name} — Kesar, Mushrooms, Wheat, Corn & Pearls`,
      description: SITE.description,
      path: '',
      imageAlt: 'Green farm fields at sunrise — Kumar Agro Farms',
    });
    seo.setJsonLd('structured-data', buildStructuredData());
  }
}
