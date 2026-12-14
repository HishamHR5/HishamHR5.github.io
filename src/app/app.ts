import { ChangeDetectionStrategy, Component } from '@angular/core';
import { stats } from './data/resume';
import { EducationRecognition } from './sections/education-recognition';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { ProfileCard } from './sections/profile-card';
import { Projects } from './sections/projects';
import { SiteFooter } from './sections/site-footer';
import { Skills } from './sections/skills';
import { Stack } from './sections/stack';
import { StatCard } from './sections/stat-card';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
    ProfileCard,
    StatCard,
    Experience,
    Stack,
    Projects,
    EducationRecognition,
    Skills,
    SiteFooter,
  ],
  templateUrl: './app.html',
})
export class App {
  protected readonly stats = stats;
}
