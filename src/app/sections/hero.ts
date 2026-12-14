import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { profile } from '../data/resume';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 's8 card hero intro' },
  template: `
    <div class="copy">
      <p class="eyebrow">{{ profile.eyebrow }}</p>
      <h1 class="focus-in">{{ profile.headline }}</h1>
      <p class="intro-text">{{ profile.intro }}</p>
    </div>
    <div class="actions">
      <a class="btn btn-main" [href]="'mailto:' + profile.email" (click)="copyEmail()">
        <span aria-live="polite">{{ emailLabel() }}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12h14" /><path d="M13 6l6 6-6 6" />
        </svg>
      </a>
      @for (link of profile.links; track link.href) {
        <a class="btn btn-ghost" [href]="link.href" target="_blank" rel="noopener">{{ link.label }}</a>
      }
    </div>
  `,
  styles: `
    :host {
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 40px;
    }
    .copy { display: flex; flex-direction: column; gap: 20px; }
    h1 {
      margin: 0;
      max-width: 680px;
      font-family: var(--display);
      font-size: 50px;
      line-height: 1.08;
      font-weight: 500;
      letter-spacing: -0.035em;
      color: var(--text-strong);
      text-wrap: balance;
    }
    .intro-text {
      margin: 0;
      max-width: 600px;
      font-size: 17px;
      line-height: 1.6;
      color: var(--muted);
    }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 18px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 500;
      transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }
    .btn-main { padding: 0 20px; background: var(--accent); color: var(--bg); font-weight: 600; }
    .btn-main svg { transition: translate 0.25s var(--ease); }
    .btn-main:hover svg { translate: 4px 0; }
    .btn-main:hover { background: var(--accent-hover); color: var(--bg); }
    .btn-ghost { border: 1px solid var(--line-2); color: #d4d4d8; }
    .btn-ghost:hover { background: #1c1c1f; border-color: #34343a; color: var(--text-strong); }
    @media (max-width: 900px) {
      :host { padding: 28px 24px; }
      h1 { font-size: 32px; }
    }
  `,
})
export class Hero {
  protected readonly profile = profile;
  protected readonly emailLabel = signal('Email me');
  private resetTimer?: ReturnType<typeof setTimeout>;

  /** The link opens the visitor's email app. Also copy the address, for people who have no email app. */
  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Clipboard blocked: show the address itself, and leave it there to read
      clearTimeout(this.resetTimer);
      this.emailLabel.set(profile.email);
      return;
    }
    this.emailLabel.set('Email copied');
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.emailLabel.set('Email me'), 2500);
  }
}
