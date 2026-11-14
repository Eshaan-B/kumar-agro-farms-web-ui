import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Kumar Agro Farms mark: a sprouting stem with two leaves over a low horizon line. */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" stroke-width="1.4" />
      <path d="M24 34V19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      <path d="M24 24c0-5.2-3.6-8.4-9.2-8.6 0 5.4 3.8 8.6 9.2 8.6Z" fill="currentColor" />
      <path d="M24 19.5c0-4.6 3.2-7.7 8.2-8-.1 5-3.4 8-8.2 8Z" fill="currentColor" opacity=".72" />
      <path d="M13.5 34.5c3.6-1.4 7-1.4 10.5 0s6.9 1.4 10.5 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    @if (withName()) {
      <span class="logo__name">Kumar <em>Agro</em> Farms</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: inherit;
    }
    .logo__name {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 500;
      letter-spacing: 0.01em;
      line-height: 1;
      white-space: nowrap;
    }
    em {
      font-style: italic;
      font-weight: 400;
    }
  `,
})
export class Logo {
  readonly withName = input(true);
}
