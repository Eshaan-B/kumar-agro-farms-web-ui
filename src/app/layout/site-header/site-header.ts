import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NAV_ITEMS } from '../../config/content';
import { Icon } from '../../shared/icon/icon';
import { Logo } from '../../shared/logo/logo';

@Component({
  selector: 'app-site-header',
  imports: [Icon, Logo],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class SiteHeader {
  protected readonly items = NAV_ITEMS;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly activeId = signal('home');

  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toggler = viewChild<ElementRef<HTMLButtonElement>>('toggler');

  constructor() {
    afterNextRender(() => {
      const win = this.doc.defaultView;
      if (!win) return;

      const update = () => this.scrolled.set(win.scrollY > 24);
      const onResize = () => {
        if (win.innerWidth >= 992 && this.menuOpen()) this.setMenu(false);
      };
      update();
      win.addEventListener('scroll', update, { passive: true });
      win.addEventListener('resize', onResize, { passive: true });

      const sections = NAV_ITEMS.map((item) => this.doc.getElementById(item.id)).filter(
        (el): el is HTMLElement => !!el,
      );
      const spy =
        typeof IntersectionObserver === 'undefined'
          ? undefined
          : new IntersectionObserver(
              (entries) => {
                for (const entry of entries) {
                  if (entry.isIntersecting) this.activeId.set(entry.target.id);
                }
              },
              { rootMargin: '-45% 0px -50% 0px' },
            );
      sections.forEach((section) => spy?.observe(section));

      this.destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', update);
        win.removeEventListener('resize', onResize);
        spy?.disconnect();
        this.doc.body.classList.remove('menu-open');
      });
    });
  }

  protected toggle(): void {
    this.setMenu(!this.menuOpen());
  }

  protected close(): void {
    this.setMenu(false);
  }

  protected onEscape(): void {
    if (!this.menuOpen()) return;
    this.setMenu(false);
    this.toggler()?.nativeElement.focus();
  }

  private setMenu(open: boolean): void {
    this.menuOpen.set(open);
    this.doc.body.classList.toggle('menu-open', open);
  }
}
