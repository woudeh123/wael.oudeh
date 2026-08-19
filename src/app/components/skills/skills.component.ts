import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { skillGroups } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section" aria-labelledby="skills-title">
      <div class="container">
        <span class="section__eyebrow">03 &mdash; Skills</span>
        <h2 id="skills-title" class="section__title">What I can build for you</h2>

        <div class="skills-grid">
          <article class="card skill-card" *ngFor="let g of groups">
            <h3 class="skill-card__title">{{ g.category }}</h3>
            <ul class="skill-card__list">
              <li *ngFor="let item of g.items">{{ item }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .skills-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: var(--space-4);
      }

      .skill-card {
        padding: var(--space-4) var(--space-6);
      }

      .skill-card__title {
        margin: 0 0 var(--space-3);
        font-family: var(--font-mono);
        font-size: 0.75rem;
        color: var(--color-accent);
        text-transform: uppercase;
        letter-spacing: 0.1em;
      }

      .skill-card__list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.375rem;

        li {
          display: inline-block;
          padding: 0.25rem 0.625rem;
          background: var(--color-surface-2);
          border: 1px solid var(--color-border);
          border-radius: 6px;
          font-size: 0.8125rem;
          color: var(--color-text);
        }
      }
    `,
  ],
})
export class SkillsComponent {
  readonly groups = skillGroups;
}
