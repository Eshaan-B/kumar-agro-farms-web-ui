import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HERO } from '../../config/content';
import { IMAGES } from '../../config/images';
import { ParallaxDirective } from '../../core/parallax.directive';
import { Icon } from '../../shared/icon/icon';
import { Picture } from '../../shared/picture/picture';

@Component({
  selector: 'app-hero',
  imports: [Picture, Icon, ParallaxDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly content = HERO;
  protected readonly image = IMAGES.heroFields;
}
