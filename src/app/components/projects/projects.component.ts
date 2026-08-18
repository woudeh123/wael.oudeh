import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { projects } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgClass, NgFor, NgIf],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="container">
        <span class="section__eyebrow">05 &mdash; Projects</span>
        <h2 id="projects-title" class="section__title">Selected projects</h2>

        <div class="project-grid">
          <article
            class="card project-card"
            [ngClass]="{ 'project-card--featured': p.featured }"
            *ngFor="let p of items"
          >
            <div class="project-card__head">
              <h3 class="project-card__name">{{ p.name }}</h3>
              <span *ngIf="p.featured" class="project-card__badge">Featured</span>
            </div>

            <p class="project-card__tagline">{{ p.tagline }}</p>
            <p class="project-card__desc">{{ p.description }}</p>

            <div class="project-card__stack" *ngIf="p.stack.length">
              <span class="chip" *ngFor="let s of p.stack">{{ s }}</span>
            </div>

            <div class="project-card__actions" *ngIf="p.url">
              <a
                [href]="p.url"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--ghost project-card__cta"
              >
                Visit project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7"/>
                  <path d="M7 7h10v10"/>
                </svg>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .project-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: var(--space-6);
      }

      .project-card {
        display: flex;
        flex-direction: column;
        padding: var(--space-8);
      }

      .project-card--featured {
        border-color: var(--color-border-strong);
        background:
          linear-gradient(180deg, var(--color-accent-soft) 0%, transparent 24%),
          var(--color-surface);
      }

      .project-card__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
      }

      .project-card__name {
        margin: 0;
        font-size: 1.25rem;
        color: var(--color-text);
      }

      .project-card__badge {
        padding: 0.125rem 0.5rem;
        border-radius: 4px;
        background: var(--color-accent-soft);
        color: var(--color-accent);
        font-family: var(--font-mono);
        font-size: 0.6875rem;
        font-weight: 500;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      .project-card__tagline {
        margin: 0 0 var(--space-3);
        color: var(--color-accent);
        font-size: 0.9375rem;
        font-weight: 500;
      }

      .project-card__desc {
        color: var(--color-text-muted);
        margin-bottom: var(--space-6);
        line-height: 1.6;
        flex: 1;
      }

      .project-card__stack {
        display: flex;
        flex-wrap: wrap;
        gap: 0.375rem;
        margin-bottom: var(--space-6);
      }

      .chip {
        display: inline-block;
        padding: 0.25rem 0.625rem;
        background: var(--color-surface-2);
        border: 1px solid var(--color-border);
        border-radius: 999px;
        font-family: var(--font-mono);
        font-size: 0.75rem;
        color: var(--color-text-muted);
      }

      .project-card__actions {
        margin-top: auto;
      }

      .project-card__cta {
        font-size: 0.875rem;
        padding: 0.5rem 1rem;
      }
    `,
  ],
})
export class ProjectsComponent {
  readonly items = projects;
}
