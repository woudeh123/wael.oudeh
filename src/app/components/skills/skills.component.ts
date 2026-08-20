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
        display: block;
      }

      .skill-card {
        width: 100%;
        padding: var(--space-6);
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
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.625rem;

        li {
          display: flex;
          align-items: center;
          min-height: 3rem;
          padding: 0.625rem 0.875rem;
          background: var(--color-surface-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          color: var(--color-text);
          line-height: 1.35;
        }
      }

      @media (max-width: 760px) {
        .skill-card__list {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 480px) {
        .skill-card {
          padding: var(--space-4);
        }

        .skill-card__list {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class SkillsComponent {
  readonly groups = skillGroups;
}
