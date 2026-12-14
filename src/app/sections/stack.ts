import { ChangeDetectionStrategy, Component } from '@angular/core';
import { stack } from '../data/resume';

@Component({
  selector: 'app-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's4 card card-pad-sm reveal' },
  template: `
    <h2 class="eyebrow">Stack</h2>
    <ul>
      @for (item of items; track item.name) {
        <li>
          <span class="icon">
            @if (item.icon) {
              <img [src]="item.icon" alt="" width="28" height="28" />
            } @else {
              <span class="mono" aria-hidden="true">{{ item.name.slice(0, 2) }}</span>
            }
          </span>
          <span class="name">{{ item.name }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 24px; }
    ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px 8px; }
    li {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      transition: translate 0.25s var(--ease);
    }
    li:hover { translate: 0 -3px; }
    .icon {
      width: 52px;
      height: 52px;
      border-radius: var(--radius-sm);
      background: var(--well);
      border: 1px solid var(--line-2);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .icon img { width: 28px; height: 28px; object-fit: contain; }
    .mono { font-size: 14px; font-weight: 600; color: var(--subtle); }
    .name { font-size: 12px; line-height: 1.3; color: var(--muted); text-align: center; }
  `,
})
export class Stack {
  protected readonly items = stack;
}
