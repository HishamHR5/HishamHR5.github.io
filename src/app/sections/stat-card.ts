import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Stat } from '../data/resume';

@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': "'s3 card stat intro d' + (index() + 3)",
  },
  template: `
    <span class="value num">{{ stat().value }}</span>
    <span class="label">{{ stat().label }}</span>
  `,
  styles: `
    :host {
      border-radius: var(--radius-md);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .value { font-family: var(--display); font-size: 38px; font-weight: 600; letter-spacing: -0.03em; color: var(--text-strong); white-space: nowrap; }
    @media (max-width: 900px) { :host { padding: 20px; } .value { font-size: 30px; } }
    .label { font-size: 13px; line-height: 1.45; color: var(--subtle); }
  `,
})
export class StatCard {
  readonly stat = input.required<Stat>();
  readonly index = input(0);
}
