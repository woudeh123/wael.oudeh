import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { funFacts } from '../../data/portfolio.data';

@Component({
  selector: 'app-fun-facts',
  standalone: true,
  imports: [NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="fun-facts" class="section section--alt" aria-labelledby="fun-facts-title">
      <div class="container fun-facts">
        <div class="fun-facts__intro">
          <span class="section__eyebrow">03 &mdash; Fun facts</span>
          <h2 id="fun-facts-title" class="section__title">A few things about me</h2>
        </div>

        <ol class="fun-facts__list">
          <li *ngFor="let fact of facts; let i = index" class="fun-facts__item">
            <span class="fun-facts__number">{{ (i + 1).toString().padStart(2, '0') }}</span>
            <span>{{ fact.text }}</span>
          </li>
        </ol>
      </div>
    </section>
  `,
  styles: [
    `
      .fun-facts {
        display: grid;
        grid-template-columns: 1fr 1.6fr;
        gap: var(--space-16);
      }

      .fun-facts__intro .section__title {
        margin-bottom: 0;
      }

      .fun-facts__list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .fun-facts__item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        min-height: 8rem;
        padding: 1.25rem;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        color: var(--color-text-muted);
        line-height: 1.6;
      }

      .fun-facts__number {
        flex: 0 0 auto;
        color: var(--color-accent);
        font-family: var(--font-mono);
        font-size: 0.8rem;
        font-weight: 700;
      }

      @media (max-width: 900px) {
        .fun-facts {
          grid-template-columns: 1fr;
          gap: var(--space-8);
        }
      }

      @media (max-width: 560px) {
        .fun-facts__list {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class FunFactsComponent {
  readonly facts = funFacts;
}