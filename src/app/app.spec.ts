import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { experience, profile, stack } from './data/resume';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('creates the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it.each([
    { clipboard: 'allowed', label: 'Email copied' },
    { clipboard: 'blocked', label: profile.email },
  ])('"Email me" shows "$label" when the clipboard is $clipboard', async ({ clipboard, label }) => {
    const writeText =
      clipboard === 'allowed' ? vi.fn().mockResolvedValue(undefined) : vi.fn().mockRejectedValue(new Error('blocked'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    try {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('.btn-main')!;
      expect(button.getAttribute('href')).toBe('mailto:' + profile.email);

      button.addEventListener('click', (event) => event.preventDefault());
      button.click();
      await fixture.whenStable();

      expect(writeText).toHaveBeenCalledWith(profile.email);
      expect(button.textContent).toContain(label);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('renders the headline, every role and every stack item', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toContain(profile.headline);
    expect(root.querySelectorAll('app-experience h3').length).toBe(experience.length);
    expect(root.querySelectorAll('app-stack li').length).toBe(stack.length);
  });
});
