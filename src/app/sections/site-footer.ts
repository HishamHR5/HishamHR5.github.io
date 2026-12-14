import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../data/resume';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's12', role: 'contentinfo' },
  template: `
    <span>{{ profile.name }} · {{ profile.location }}</span>
    <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 24px 8px 0;
      font-size: 13px;
      color: var(--subtle);
    }
  `,
})
export class SiteFooter {
  protected readonly profile = profile;
}
