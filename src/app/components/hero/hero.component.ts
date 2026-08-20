import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="top" class="hero section">
      <div class="container hero__inner">
        <div class="hero__content">
          <p class="hero__eyebrow">
            <span class="hero__dot"></span>
            Available to fix your problems
          </p>

          <h1 class="hero__name">
            <span class="hero__hi">Hi, I'm</span>
            <span class="hero__gradient">{{ name }}.</span>
          </h1>

          <h2 class="hero__title">{{ title }}</h2>

          <p class="hero__tagline">
            <code>{{ tagline }}</code>
          </p>

          <p class="hero__blurb">
            I build practical digital solutions for businesses: AI-powered video
            content from your images, automated AI receptionists, websites,
            online shops, SaaS products, and reliable cloud infrastructure.
          </p>

          <div class="hero__meta">
            <span class="hero__meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Düsseldorf, Germany
            </span>
          </div>

          <div class="hero__actions">
            <a class="btn btn--primary" href="#contact">Let's work together</a>
            <a class="btn btn--ghost" [href]="cvHref" download>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </a>
          </div>
        </div>

        <figure class="hero__portrait">
          <img src="images/wael-portrait.jpg" alt="Wael Oudeh in a suit" width="400" height="400" fetchpriority="high" />
        </figure>
      </div>
    </section>
  `,
  styles: [
    `
      .hero {
        min-height: 100vh;
        display: flex;
        align-items: center;
        padding-top: 120px;
        padding-bottom: var(--space-24);
      }

      .hero__inner {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 300px;
        align-items: center;
        gap: var(--space-16);
      }

      .hero__portrait {
        width: 100%;
        max-width: 300px;
        margin: 0;
        justify-self: end;
        border: 1px solid var(--color-border-strong);
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
        transform: rotate(2deg);
      }

      .hero__portrait img {
        display: block;
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
      }

      .hero__eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.375rem 0.875rem;
        border-radius: 999px;
        border: 1px solid var(--color-border-strong);
        background: var(--color-surface);
        color: var(--color-text);
        font-family: var(--font-mono);
        font-size: 0.75rem;
        font-weight: 500;
        margin: 0 0 var(--space-6);
      }

      .hero__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--color-success);
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18);
      }

      .hero__name {
        margin-bottom: var(--space-3);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .hero__hi {
        font-size: 1.125rem;
        font-weight: 500;
        color: var(--color-text-muted);
        letter-spacing: 0;
      }

      .hero__gradient {
        background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .hero__title {
        font-size: clamp(1.5rem, 3vw, 2rem);
        color: var(--color-accent);
        margin-bottom: var(--space-6);
        font-weight: 600;
      }

      .hero__tagline {
        margin-bottom: var(--space-6);

        code {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          color: var(--color-text-muted);
          padding: 0.375rem 0.75rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          display: inline-block;
        }
      }

      .hero__blurb {
        font-size: 1.0625rem;
        color: var(--color-text-muted);
        max-width: 640px;
        margin-bottom: var(--space-8);
        line-height: 1.7;
      }

      .hero__meta {
        display: flex;
        gap: 1.5rem;
        flex-wrap: wrap;
        margin-bottom: var(--space-8);
      }

      .hero__meta-item {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--color-text-muted);
        font-size: 0.9375rem;

        svg {
          color: var(--color-accent);
        }
      }

      .hero__actions {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
      }

      @media (max-width: 760px) {
        .hero__inner {
          grid-template-columns: 1fr;
          gap: var(--space-10);
        }

        .hero__portrait {
          order: -1;
          justify-self: start;
          width: min(100%, 240px);
        }
      }
    `,
  ],
})
export class HeroComponent {
  readonly name = profile.name;
  readonly title = profile.title;
  readonly tagline = profile.tagline;
  readonly cvHref = profile.cvPath;
}
