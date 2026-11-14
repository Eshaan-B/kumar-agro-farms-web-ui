import {
  Directive,
  ElementRef,
  Injectable,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface ParallaxItem {
  readonly element: HTMLElement;
  readonly container: HTMLElement;
  readonly speed: () => number;
  visible: boolean;
}

/**
 * Gentle parallax driven by a single passive scroll listener and one rAF per frame.
 * Only elements currently near the viewport are updated; reads are batched before writes.
 */
@Injectable({ providedIn: 'root' })
export class ParallaxService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly items = new Map<HTMLElement, ParallaxItem>();
  private observer?: IntersectionObserver;
  private frame = 0;
  private enabled = false;
  private readonly onScroll = () => this.schedule();

  register(item: ParallaxItem): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (!this.enabled) {
      this.enabled = true;
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const found = this.items.get(entry.target as HTMLElement);
            if (found) found.visible = entry.isIntersecting;
          }
          this.schedule();
        },
        { rootMargin: '20% 0px 20% 0px' },
      );
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    }

    this.items.set(item.container, item);
    this.observer?.observe(item.container);
  }

  unregister(container: HTMLElement): void {
    const item = this.items.get(container);
    if (item) item.element.style.transform = '';
    this.items.delete(container);
    this.observer?.unobserve(container);
  }

  ngOnDestroy(): void {
    if (!this.enabled) return;
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  private schedule(): void {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  }

  private update(): void {
    const viewport = window.innerHeight;
    const writes: Array<[HTMLElement, number]> = [];

    for (const item of this.items.values()) {
      if (!item.visible) continue;
      const rect = item.container.getBoundingClientRect();
      const distanceFromCentre = rect.top + rect.height / 2 - viewport / 2;
      writes.push([item.element, distanceFromCentre * -item.speed()]);
    }

    for (const [element, offset] of writes) {
      element.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
  }
}

/**
 * Moves the host vertically at a fraction of the scroll speed. The host should be
 * oversized (see `.parallax-layer`) so the shift never reveals an edge.
 */
@Directive({
  selector: '[appParallax]',
  host: { class: 'parallax-layer' },
})
export class ParallaxDirective implements OnDestroy {
  readonly appParallax = input(0.08);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly service = inject(ParallaxService);
  private container?: HTMLElement;

  constructor() {
    afterNextRender(() => {
      this.container = this.element.parentElement ?? undefined;
      if (!this.container) return;
      this.service.register({
        element: this.element,
        container: this.container,
        speed: () => this.appParallax(),
        visible: true,
      });
    });
  }

  ngOnDestroy(): void {
    if (this.container) this.service.unregister(this.container);
  }
}
