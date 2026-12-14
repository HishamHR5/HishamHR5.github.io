import { ChangeDetectionStrategy, Component } from '@angular/core';
import { skills } from '../data/resume';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's12 card card-pad reveal' },
  template: `
    <h2 class="eyebrow">Skills</h2>
    <div class="groups">
      @for (group of groups; track group.name) {
        <div class="group">
          <h3>{{ group.name }}</h3>
          <p>{{ group.items.join(', ') }}</p>
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 24px; }
    .groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px 32px; }
    .group { display: flex; flex-direction: column; gap: 8px; }
    h3 { margin: 0; font-size: 15px; font-weight: 500; color: var(--text-strong); }
    p { margin: 0; font-size: 14px; line-height: 1.6; color: var(--muted); }
  `,
})
export class Skills {
  protected readonly groups = skills;
}
