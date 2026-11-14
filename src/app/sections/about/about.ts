import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT, PRODUCTS } from '../../config/content';
import { IMAGES } from '../../config/images';
import { RevealDirective } from '../../core/reveal.directive';
import { ParallaxDirective } from '../../core/parallax.directive';
import { Icon } from '../../shared/icon/icon';
import { Picture } from '../../shared/picture/picture';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [Picture, Icon, SectionHeading, RevealDirective, ParallaxDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly content = ABOUT;
  protected readonly products = PRODUCTS;
  protected readonly main = IMAGES.aboutFarm;
  protected readonly inset = IMAGES.aboutHarvest;
}
