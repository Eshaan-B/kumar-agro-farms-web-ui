import {
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  Injectable,
  OnDestroy,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * One shared IntersectionObserver for every `[appReveal]` element.
 *
 * Progressive enhancement: elements are only hidden ("armed") once the browser has
 * confirmed they are below the fold. Server-rendered HTML, no-JS visitors, crawlers and
 * reduced-motion users therefore always see the full content.
 */
@Injectable({ providedIn: 'root' })
export class RevealService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;

  observe(element: HTMLElement): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.observer ??= new IntersectionObserver((entries) => this.onIntersect(entries), {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.05,
    });
    this.observer.observe(element);
  }

  unobserve(element: HTMLElement): void {
    this.observer?.unobserve(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private onIntersect(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        element.classList.add('is-revealed');
        this.observer?.unobserve(element);
      } else if (!element.classList.contains('reveal-armed')) {
        if (entry.boundingClientRect.top < window.innerHeight) {
          // Already on screen (or scrolled past) at load: leave it visible.
          this.observer?.unobserve(element);
        } else {
          element.classList.add('reveal-armed');
        }
      }
    }
  }
}

export type RevealVariant = 'up' | 'fade' | 'image' | 'left' | 'right';

@Directive({
  selector: '[appReveal]',
  host: {
    '[class]': '"reveal reveal--" + (appReveal() || "up")',
    '[style.--reveal-delay.ms]': 'revealDelay()',
  },
})
export class RevealDirective implements OnDestroy {
  readonly appReveal = input<RevealVariant | ''>('up');
  readonly revealDelay = input(0);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly service = inject(RevealService);

  constructor() {
    afterNextRender(() => this.service.observe(this.element));
  }

  ngOnDestroy(): void {
    this.service.unobserve(this.element);
  }
}
