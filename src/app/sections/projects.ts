import { ChangeDetectionStrategy, Component } from '@angular/core';
import { projects } from '../data/resume';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's8 card card-pad reveal' },
  template: `
    <h2 class="eyebrow">Selected projects</h2>
    <div class="list">
      @for (project of items; track project.name) {
        <article>
          <div class="shot">
            @if (project.image) {
              <img [src]="project.image" [alt]="project.name + ' screenshot'" width="640" height="400" loading="lazy" />
            } @else {
              <span aria-hidden="true">{{ project.name }}</span>
            }
          </div>
          <div class="body">
            <header>
              <h3>{{ project.name }}</h3>
              <span class="meta">
                @if (project.year) {
                  <span class="year num">{{ project.year }}</span>
                }
                @if (project.link) {
                  <a [href]="project.link.href" target="_blank" rel="noopener">{{ project.link.label }} ↗</a>
                }
              </span>
            </header>
            <p>{{ project.description }}</p>
            <span class="tags">{{ project.tags.join(' · ') }}</span>
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 28px; }
    .list { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
    article {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 12px 12px 20px;
      border-radius: 20px;
      background: var(--card-2);
      border: 1px solid #222226;
      transition: translate 0.3s var(--ease), border-color 0.3s ease;
    }
    article:hover { translate: 0 -3px; border-color: var(--line-hover); }
    .shot {
      aspect-ratio: 16 / 10;
      border-radius: 12px;
      background: #1d1d21;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      color: #4a4a52;
    }
    .shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .body { display: flex; flex-direction: column; gap: 8px; padding: 0 8px; }
    header { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    h3 { margin: 0; font-family: var(--display); font-size: 18px; font-weight: 600; color: var(--text-strong); }
    .meta { display: flex; gap: 10px; white-space: nowrap; }
    header a, .year { font-size: 13px; }
    .year { color: var(--subtle); }
    p { margin: 0; font-size: 14px; line-height: 1.55; color: var(--muted); }
    .tags { font-size: 12px; color: var(--subtle); }
  `,
})
export class Projects {
  protected readonly items = projects;
}
