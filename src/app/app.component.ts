import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { FunFactsComponent } from './components/fun-facts/fun-facts.component';
import { HobbiesComponent } from './components/hobbies/hobbies.component';
import { SkillsComponent } from './components/skills/skills.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { LanguagesComponent } from './components/languages/languages.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    FunFactsComponent,
    HobbiesComponent,
    SkillsComponent,
    CertificationsComponent,
    ProjectsComponent,
    EducationComponent,
    LanguagesComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-nav />
    <main id="main">
      <app-hero />
      <app-about />
      <app-experience />
      <app-fun-facts />
      <app-hobbies />
      <app-skills />
      <app-certifications />
      <app-projects />
      <app-education />
      <app-languages />
      <app-contact />
    </main>
    <app-footer />
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .skip-link {
        position: absolute;
        top: -100px;
        left: 1rem;
        z-index: 1000;
        padding: 0.5rem 1rem;
        background: var(--color-accent);
        color: #0b0f19;
        border-radius: var(--radius-sm);
        font-weight: 600;
        transition: top 150ms ease;

        &:focus {
          top: 1rem;
        }
      }
    `,
  ],
})
export class AppComponent {}
