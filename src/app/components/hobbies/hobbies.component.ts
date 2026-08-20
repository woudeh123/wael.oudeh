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
        </div>

        <p class="hobbies__copy">{{ description }}</p>
      </div>
    </section>
  `,
  styles: [
    `
      .hobbies {
        display: grid;
        grid-template-columns: 1fr 1.6fr;
        gap: var(--space-16);
      }

      .hobbies__intro .section__title {
        margin-bottom: 0;
      }

      .hobbies__copy {
        align-self: center;
        margin: 0;
        color: var(--color-text-muted);
        font-size: 1.2rem;
        line-height: 1.8;
      }

      @media (max-width: 900px) {
        .hobbies {
          grid-template-columns: 1fr;
          gap: var(--space-8);
        }
      }
    `,
  ],
})
export class HobbiesComponent {
  readonly description = hobbies;
}