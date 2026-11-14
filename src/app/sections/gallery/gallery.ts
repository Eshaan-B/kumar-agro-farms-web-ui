import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { GALLERY } from '../../config/content';
import { IMAGES, imageSrcset, imageUrl } from '../../config/images';
import { RevealDirective } from '../../core/reveal.directive';
import { Icon } from '../../shared/icon/icon';
import { Picture } from '../../shared/picture/picture';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-gallery',
  imports: [Picture, Icon, SectionHeading, RevealDirective],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery {
  protected readonly content = GALLERY;
  protected readonly images = IMAGES;
  protected readonly current = signal<number | null>(null);

  protected readonly active = computed(() => {
    const index = this.current();
    if (index === null) return null;
    const item = this.content.items[index];
    const asset = IMAGES[item.image];
    return {
      asset,
      caption: item.caption,
      position: index + 1,
      avif: imageSrcset(asset, 'avif'),
      webp: imageSrcset(asset, 'webp'),
      src: imageUrl(asset, 1200, 'webp'),
    };
  });

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly doc = inject(DOCUMENT);
  private touchStartX = 0;

  protected sizesFor(cols: string): string {
    const wide = /col-md-(7|8)\b/.test(cols);
    const full = cols.includes('col-12');
    const mobile = full ? '100vw' : '50vw';
    return `(min-width: 768px) ${wide ? '60vw' : '40vw'}, ${mobile}`;
  }

  protected open(index: number): void {
    this.current.set(index);
    const dialog = this.dialog()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      this.doc.body.classList.add('lightbox-open');
    }
  }

  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected onClosed(): void {
    this.current.set(null);
    this.doc.body.classList.remove('lightbox-open');
  }

  protected step(direction: 1 | -1): void {
    const index = this.current();
    if (index === null) return;
    const total = this.content.items.length;
    this.current.set((index + direction + total) % total);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.step(-1);
    }
  }

  protected onStageClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('lightbox__stage')) this.close();
  }

  protected onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].clientX;
  }

  protected onTouchEnd(event: TouchEvent): void {
    const delta = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(delta) > 50) this.step(delta < 0 ? 1 : -1);
  }
}
