import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { profile } from '../data/resume';

@Component({
  selector: 'app-profile-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's4 card profile intro d2' },
  template: `
    <div class="photo">
      @if (profile.photo) {
        <img [src]="profile.photo" [alt]="'Photo of ' + profile.name" width="400" height="400" />
      } @else {
        <span class="initials" aria-hidden="true">{{ initials() }}</span>
      }
    </div>
    <div class="meta">
      <span class="name">{{ profile.name }}</span>
      <span class="role"><span class="live-dot" aria-hidden="true"></span>{{ profile.role }}</span>
    </div>
  `,
  styles: `
    :host { padding: 12px; display: flex; flex-direction: column; gap: 16px; }
    .photo {
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 20px;
      background: var(--well);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: scale 0.5s var(--ease); }
    :host(:hover) .photo img { scale: 1.04; }
    .initials { font-family: var(--display); font-size: 56px; font-weight: 500; letter-spacing: -0.03em; color: #3a3a40; }
    .meta { display: flex; flex-direction: column; gap: 6px; padding: 0 12px 12px; }
    .name { font-family: var(--display); font-size: 24px; font-weight: 600; letter-spacing: -0.02em; color: var(--text-strong); }
    .role { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: var(--muted); }

    /* On small screens: a small round photo beside the name, at the top of the page */
    @media (max-width: 900px) {
      :host { order: -1; flex-direction: row; align-items: center; padding: 20px; }
      .photo { width: 72px; height: 72px; aspect-ratio: auto; border-radius: 50%; flex-shrink: 0; }
      .initials { font-size: 22px; }
      .meta { padding: 0; }
    }
  `,
})
export class ProfileCard {
  protected readonly profile = profile;
  protected readonly initials = computed(() =>
    profile.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join(''),
  );
}
