import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="heading" [class.heading--center]="centered()" [class.heading--light]="light()">
      <p class="eyebrow" appReveal="fade">{{ eyebrow() }}</p>
      <h2 class="display-title" appReveal [revealDelay]="80" [id]="headingId()">
        {{ title() }}
      </h2>
      @if (text()) {
        <p class="lead-text" appReveal [revealDelay]="160">{{ text() }}</p>
      }
    </div>
  `,
  styles: `
    .heading {
      max-width: 44rem;
    }
    .heading--center {
      margin-inline: auto;
      text-align: center;
    }
    .heading--light .eyebrow {
      color: var(--pearl);
    }
    .heading--light .display-title {
      color: var(--ivory);
    }
    .heading--light .lead-text {
      color: rgb(250 249 244 / 78%);
    }
    .lead-text {
      margin-top: 1.25rem;
      margin-bottom: 0;
    }
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input<string>();
  readonly headingId = input<string>();
  readonly centered = input(false);
  readonly light = input(false);
}
