import { ChangeDetectionStrategy, Component } from '@angular/core';
import { APPROACH } from '../../config/content';
import { RevealDirective } from '../../core/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-approach',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './approach.html',
  styleUrl: './approach.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Approach {
  protected readonly content = APPROACH;
}
