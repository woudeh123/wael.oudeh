import { ChangeDetectionStrategy, Component } from '@angular/core';
import { hobbies } from '../../data/portfolio.data';

@Component({
  selector: 'app-hobbies',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hobbies" class="section" aria-labelledby="hobbies-title">
      <div class="container hobbies">
        <div class="hobbies__intro">
          <span class="section__eyebrow">04 &mdash; Hobbies</span>
          <h2 id="hobbies-title" class="section__title">Outside of work</h2>
          <p class="hobbies__copy">{{ description }}</p>
        </div>

        <div class="hobbies__body">
          <figure class="hobbies__image">
            <img src="images/wael-hobbies.jpg" alt="Wael enjoying time outdoors while traveling" width="500" height="667" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hobbies {
        display: grid;
        grid-template-columns: minmax(0, 1.25fr) minmax(240px, 0.75fr);
        align-items: center;
        gap: var(--space-16);
      }

      .hobbies__intro .section__title {
        margin-bottom: 0;
      }

      .hobbies__copy {
        max-width: 620px;
        margin: var(--space-8) 0 0;
        color: var(--color-text-muted);
        font-size: 1.1rem;
        line-height: 1.75;
      }

      .hobbies__body {
        display: flex;
        justify-content: flex-end;
      }

      .hobbies__image {
        width: min(100%, 300px);
        margin: 0;
        border-radius: var(--radius-sm);
        overflow: hidden;
        border: 1px solid var(--color-border);
      }

      .hobbies__image img {
        display: block;
        width: 100%;
        height: auto;
      }

      @media (max-width: 900px) {
        .hobbies {
          grid-template-columns: 1fr;
          gap: var(--space-8);
        }

        .hobbies__body {
          justify-content: flex-start;
        }
      }

      @media (max-width: 560px) {
        .hobbies__image {
          max-width: 220px;
        }
      }
    `,
  ],
})
export class HobbiesComponent {
  readonly description = hobbies;
}