import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { certifications } from '../../data/portfolio.data';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [NgFor, NgIf],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="certifications" class="section" aria-labelledby="certs-title">
      <div class="container">
        <span class="section__eyebrow">04 &mdash; Certifications</span>
        <h2 id="certs-title" class="section__title">Certifications</h2>

        <div class="cert-grid">
          <article class="card cert-card" *ngFor="let c of items">
            <div class="cert-card__badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
            </div>
            <div class="cert-card__body">
              <h3 class="cert-card__name">{{ c.name }}</h3>
              <p class="cert-card__issuer">{{ c.issuer }}</p>
              <a
                *ngIf="c.verificationUrl"
                [href]="c.verificationUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="cert-card__verify"
              >
                Verify &rarr;
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .cert-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: var(--space-4);
      }

      .cert-card {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: var(--space-6);
      }

      .cert-card__badge {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border-radius: 10px;
        background: var(--color-accent-soft);
        color: var(--color-accent);
        flex-shrink: 0;
      }

      .cert-card__body {
        flex: 1;
        min-width: 0;
      }

      .cert-card__name {
        margin: 0 0 0.25rem;
        font-size: 0.9375rem;
        line-height: 1.4;
        color: var(--color-text);
      }

      .cert-card__issuer {
        margin: 0;
        font-size: 0.8125rem;
        color: var(--color-text-dim);
      }

      .cert-card__verify {
        display: inline-block;
        margin-top: 0.5rem;
        font-size: 0.8125rem;
        font-family: var(--font-mono);
      }
    `,
  ],
})
export class CertificationsComponent {
  readonly items = certifications;
}
