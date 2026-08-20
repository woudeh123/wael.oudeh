import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { education } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section" aria-labelledby="education-title">
      <div class="container">
        <span class="section__eyebrow">06 &mdash; Education</span>
        <h2 id="education-title" class="section__title">Education</h2>

        <div class="edu-grid">
          <article class="card edu-card" *ngFor="let e of items">
            <div class="edu-card__period">{{ e.period }}</div>
            <h3 class="edu-card__qualification">{{ e.qualification }}</h3>
            @if (e.institution) {
              <p class="edu-card__institution">{{ e.institution }}</p>
            }
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .edu-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: var(--space-4);
      }

      .edu-card {
        padding: var(--space-6);
      }

      .edu-card__period {
        font-family: var(--font-mono);
        font-size: 0.75rem;
        color: var(--color-accent);
        margin-bottom: 0.5rem;
        letter-spacing: 0.05em;
      }

      .edu-card__qualification {
        margin: 0 0 0.25rem;
        font-size: 1.0625rem;
        color: var(--color-text);
      }

      .edu-card__institution {
        margin: 0;
        color: var(--color-text-muted);
        font-size: 0.9375rem;
      }
    `,
  ],
})
export class EducationComponent {
  readonly items = education;
}
