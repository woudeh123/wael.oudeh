import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer" role="contentinfo">
      <div class="container footer__inner">
        <div class="footer__left">
          <div class="footer__brand">{{ name }}</div>
          <div class="footer__sub">{{ title }} &middot; {{ year }}</div>
        </div>

        <div class="footer__right">
          <a [href]="'mailto:' + email">Email</a>
          <a [href]="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a [href]="github" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .footer {
        border-top: 1px solid var(--color-border);
        padding: var(--space-8) 0 var(--space-12);
        margin-top: var(--space-16);
      }

      .footer__inner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
      }

      .footer__brand {
        font-weight: 700;
        color: var(--color-text);
        font-size: 0.9375rem;
      }

      .footer__sub {
        color: var(--color-text-dim);
        font-size: 0.8125rem;
        margin-top: 0.125rem;
        font-family: var(--font-mono);
      }

      .footer__right {
        display: flex;
        gap: 1.25rem;
        flex-wrap: wrap;
      }

      .footer__right a {
        font-size: 0.875rem;
        color: var(--color-text-muted);

        &:hover {
          color: var(--color-accent);
        }
      }
    `,
  ],
})
export class FooterComponent {
  readonly name = profile.name;
  readonly title = profile.title;
  readonly email = profile.email;
  readonly linkedin = profile.linkedin;
  readonly github = profile.github;
  readonly year = new Date().getFullYear();
}
