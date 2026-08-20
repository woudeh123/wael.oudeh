import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { languages } from '../../data/portfolio.data';

@Component({
  selector: 'app-languages',
  standalone: true,
  imports: [NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="languages" class="section" aria-labelledby="lang-title">
      <div class="container">
        <span class="section__eyebrow">07 &mdash; Languages</span>
        <h2 id="lang-title" class="section__title">Languages</h2>

        <div class="lang-grid">
          <div class="lang-card" *ngFor="let l of items">
            <span class="lang-card__lang">{{ l.language }}</span>
            <span class="lang-card__level">{{ l.level }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .lang-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: var(--space-3);
        max-width: 720px;
      }

      .lang-card {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: var(--space-4);
        padding: var(--space-4) var(--space-6);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
      }

      .lang-card__lang {
        font-weight: 600;
        color: var(--color-text);
      }

      .lang-card__level {
        flex: 0 0 auto;
        font-family: var(--font-mono);
        font-size: 0.8125rem;
        color: var(--color-accent);
        white-space: nowrap;
      }
    `,
  ],
})
export class LanguagesComponent {
  readonly items = languages;
}
