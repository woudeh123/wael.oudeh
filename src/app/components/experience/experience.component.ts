import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { experiences } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgClass, NgFor, NgIf],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="section" aria-labelledby="experience-title">
      <div class="container">
        <span class="section__eyebrow">02 &mdash; Experience</span>
        <h2 id="experience-title" class="section__title">Work history</h2>

        <ol class="timeline" role="list">
          <li *ngFor="let exp of items" class="timeline__item">
            <div class="timeline__marker" [ngClass]="{ 'timeline__marker--current': exp.current }"></div>

            <article class="card timeline__card">
              <header class="timeline__header">
                <div>
                  <h3 class="timeline__role">{{ exp.role }}</h3>
                  <div class="timeline__company">
                    <span>{{ exp.company }}</span>
                    <ng-container *ngIf="exp.client"> &middot; Client: {{ exp.client }}</ng-container>
                  </div>
                </div>
                <div class="timeline__meta">
                  <span class="timeline__period">{{ exp.period }}</span>
                  <span class="timeline__location">{{ exp.location }}</span>
                </div>
              </header>

              <ul class="timeline__bullets">
                <li *ngFor="let b of exp.bullets">{{ b }}</li>
              </ul>

              <div class="timeline__stack" *ngIf="exp.stack?.length">
                <span class="chip" *ngFor="let s of exp.stack">{{ s }}</span>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </section>
  `,
  styles: [
    `
      .timeline {
        list-style: none;
        padding: 0;
        margin: 0;
        position: relative;

        &::before {
          content: '';
          position: absolute;
          top: 6px;
          bottom: 6px;
          left: 6px;
          width: 1px;
          background: var(--color-border);
        }
      }

      .timeline__item {
        position: relative;
        padding-left: 40px;
        margin-bottom: var(--space-8);

        &:last-child {
          margin-bottom: 0;
        }
      }

      .timeline__marker {
        position: absolute;
        left: 0;
        top: 24px;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: var(--color-surface);
        border: 2px solid var(--color-border-strong);
      }

      .timeline__marker--current {
        background: var(--color-accent);
        border-color: var(--color-accent);
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.15);
      }

      .timeline__card {
        padding: var(--space-6);
      }

      .timeline__header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: var(--space-6);
        margin-bottom: var(--space-4);
        flex-wrap: wrap;
      }

      .timeline__role {
        margin-bottom: 0.25rem;
        font-size: 1.1875rem;
        color: var(--color-text);
      }

      .timeline__company {
        color: var(--color-accent);
        font-size: 0.9375rem;
        font-weight: 500;
      }

      .timeline__meta {
        text-align: right;
        display: flex;
        flex-direction: column;
        gap: 0.125rem;

        @media (max-width: 640px) {
          text-align: left;
        }
      }

      .timeline__period {
        font-family: var(--font-mono);
        font-size: 0.8125rem;
        color: var(--color-text);
      }

      .timeline__location {
        font-size: 0.8125rem;
        color: var(--color-text-dim);
      }

      .timeline__bullets {
        margin: 0 0 var(--space-4);
        padding-left: 1.25rem;

        li {
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
          line-height: 1.6;

          &::marker {
            color: var(--color-accent);
          }
        }
      }

      .timeline__stack {
        display: flex;
        flex-wrap: wrap;
        gap: 0.375rem;
        margin-top: var(--space-4);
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
    `,
  ],
})
export class ExperienceComponent {
  readonly items = experiences;
}
