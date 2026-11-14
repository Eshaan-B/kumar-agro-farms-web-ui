import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ImageAsset, imageSrcset, imageUrl } from '../../config/images';

/**
 * Responsive `<picture>` (AVIF → WebP) with intrinsic dimensions to prevent layout shift.
 * The host fills its container; give the container an aspect-ratio or a height.
 */
@Component({
  selector: 'app-picture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <picture>
      <source type="image/avif" [attr.srcset]="avif()" [attr.sizes]="sizes()" />
      <source type="image/webp" [attr.srcset]="webp()" [attr.sizes]="sizes()" />
      <img
        [src]="fallback()"
        [attr.width]="image().width"
        [attr.height]="image().height"
        [alt]="alt() ?? image().alt"
        [attr.loading]="priority() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="priority() ? 'high' : null"
        decoding="async"
        [style.object-position]="position()"
      />
    </picture>
  `,
  styles: `
    :host,
    picture,
    img {
      display: block;
      width: 100%;
      height: 100%;
    }
    img {
      object-fit: cover;
    }
  `,
})
export class Picture {
  readonly image = input.required<ImageAsset>();
  readonly sizes = input('100vw');
  readonly priority = input(false);
  /** Overrides the registry alt text; pass an empty string for decorative images. */
  readonly alt = input<string>();
  readonly position = input('center');

  protected readonly avif = computed(() => imageSrcset(this.image(), 'avif'));
  protected readonly webp = computed(() => imageSrcset(this.image(), 'webp'));
  protected readonly fallback = computed(() => imageUrl(this.image(), 800, 'webp'));
}
