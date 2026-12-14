import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience } from '../data/resume';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's8 card card-pad reveal' },
  template: `
    <h2 class="eyebrow">Experience</h2>
    @for (role of roles; track role.title; let last = $last) {
      <article class="role">
        <header>
          <h3>
            {{ role.title }}
            @if (role.current) {
              <span class="badge"><span class="live-dot" aria-hidden="true"></span>Now</span>
            }
          </h3>
          <span class="dates num">{{ role.start }} — {{ role.end }}</span>
        </header>
        <ul>
          @for (point of role.points; track $index) {
            <li>{{ point }}</li>
          }
        </ul>
      </article>
      @if (!last) {
        <hr />
      }
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 32px; }
    .role { display: flex; flex-direction: column; gap: 14px; }
    header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px 16px;
    }
    h3 {
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 18px;
      font-weight: 600;
      color: var(--text-strong);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent-hover);
    }
    .dates { font-size: 13px; color: var(--subtle); }
    ul { display: flex; flex-direction: column; gap: 8px; font-size: 15px; line-height: 1.55; color: var(--muted); }
    li { position: relative; padding-left: 20px; }
    li::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 11px;
      width: 8px;
      height: 1px;
      background: #55555c;
    }
    hr { width: 100%; margin: 0; border: 0; height: 1px; background: var(--line); }
  `,
})
export class Experience {
  protected readonly roles = experience;
}
