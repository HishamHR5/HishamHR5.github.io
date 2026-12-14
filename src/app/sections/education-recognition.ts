import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, recognition } from '../data/resume';

@Component({
  selector: 'app-education-recognition',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's4' },
  template: `
    <section class="card card-pad-sm reveal edu">
      <h2 class="eyebrow">Education</h2>
      @for (degree of degrees; track degree.title) {
        <div class="degree">
          <span class="title">{{ degree.title }}</span>
          <span class="sub num">
            {{ degree.school }} · {{ degree.years }}
            @if (degree.note) {
              <span> · {{ degree.note }}</span>
            }
          </span>
        </div>
      }
    </section>
    <section class="card card-pad-sm reveal rec">
      <h2 class="eyebrow">Recognition</h2>
      <ul>
        @for (item of awards; track item.title) {
          <li><span>{{ item.title }}</span><span class="detail num">{{ item.detail }}</span></li>
        }
      </ul>
    </section>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 16px; }
    section { display: flex; flex-direction: column; gap: 22px; }
    .rec { flex-grow: 1; gap: 18px; }
    .degree { display: flex; flex-direction: column; gap: 4px; }
    .title { font-size: 15px; font-weight: 500; line-height: 1.4; color: var(--text-strong); }
    .sub { font-size: 13px; color: var(--subtle); }
    ul { display: flex; flex-direction: column; gap: 18px; }
    li { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; color: var(--text); }
    .detail { color: var(--subtle); text-align: right; }
  `,
})
export class EducationRecognition {
  protected readonly degrees = education;
  protected readonly awards = recognition;
}
