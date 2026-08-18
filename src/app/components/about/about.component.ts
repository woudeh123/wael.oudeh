import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { about } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container about">
        <div class="about__intro">
          <span class="section__eyebrow">01 &mdash; About</span>
          <h2 id="about-title" class="section__title">{{ headline }}</h2>
        </div>

        <div class="about__body">
          <p *ngFor="let p of paragraphs">{{ p }}</p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .about {
        display: grid;
        grid-template-columns: 1fr 1.6fr;
        gap: var(--space-16);

        @media (max-width: 900px) {
          grid-template-columns: 1fr;
          gap: var(--space-8);
        }
      }

      .about__intro .section__title {
        font-size: clamp(1.5rem, 2.5vw, 2rem);
        margin-bottom: 0;
      }

      .about__body p {
        font-size: 1.0625rem;
        color: var(--color-text-muted);
        line-height: 1.75;
      }

      .about__body p:last-child {
        margin-bottom: 0;
      }
    `,
  ],
})
export class AboutComponent {
  readonly headline = about.headline;
  readonly paragraphs = about.paragraphs;
}
