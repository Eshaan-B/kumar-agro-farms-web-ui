import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../config/site.config';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found',
  template: `
    <section class="not-found">
      <div class="container">
        <p class="eyebrow">Error 404</p>
        <h1 class="display-title">This page has gone back to the fields.</h1>
        <p class="lead-text">The page you were looking for doesn't exist or may have moved.</p>
        <a class="btn-farm btn-farm--solid" href="/">Return to {{ name }}</a>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      display: flex;
      align-items: center;
      min-height: 100svh;
      padding: calc(var(--header-height) + 3rem) 0 4rem;
      background: var(--cream);
    }
    .display-title {
      max-width: 18ch;
      margin-bottom: 1.25rem;
    }
    .lead-text {
      margin-bottom: 2rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  protected readonly name = SITE.name;

  constructor() {
    inject(SeoService).update({
      title: `Page not found — ${SITE.name}`,
      description: 'The page you were looking for could not be found.',
      path: '',
      noindex: true,
    });
  }
}
