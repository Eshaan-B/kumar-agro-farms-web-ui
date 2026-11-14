import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PRODUCTS, PRODUCTS_INTRO, Product } from '../../config/content';
import { IMAGES } from '../../config/images';
import { RevealDirective } from '../../core/reveal.directive';
import { Icon } from '../../shared/icon/icon';
import { Picture } from '../../shared/picture/picture';
import { SectionHeading } from '../../shared/section-heading/section-heading';

const find = (id: string): Product => {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product "${id}" – check PRODUCTS in config/content.ts`);
  return product;
};

@Component({
  selector: 'app-products',
  imports: [Picture, Icon, SectionHeading, RevealDirective],
  templateUrl: './products.html',
  styleUrl: './products.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  protected readonly intro = PRODUCTS_INTRO;
  protected readonly images = IMAGES;

  protected readonly kesar = find('kesar');
  protected readonly mushrooms = find('mushrooms');
  protected readonly wheat = find('wheat');
  protected readonly corn = find('corn');
  protected readonly pearls = find('pearls');
}
