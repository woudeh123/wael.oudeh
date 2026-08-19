import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="container contact">
        <span class="section__eyebrow">08 &mdash; Contact</span>
        <h2 id="contact-title" class="section__title">Let's build something reliable.</h2>
        <p class="contact__lead">
          Interested in a Cloud DevOps engagement, freelance work, or just want
          to say hello? The fastest way to reach me is by email or LinkedIn.
        </p>

        <div class="contact__grid">
          <a class="contact__card" [href]="'mailto:' + email">
            <div class="contact__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-10 5L2 7"/>
              </svg>
            </div>
            <div>
              <div class="contact__label">Email</div>
              <div class="contact__value">{{ email }}</div>
            </div>
          </a>

          <a class="contact__card" [href]="linkedin" target="_blank" rel="noopener noreferrer">
            <div class="contact__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.85-3.037-1.851 0-2.135 1.445-2.135 2.939v5.667H9.354V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
            <div>
              <div class="contact__label">LinkedIn</div>
              <div class="contact__value">linkedin.com/in/wael-oudeh</div>
            </div>
          </a>

          <a class="contact__card" [href]="github" target="_blank" rel="noopener noreferrer">
            <div class="contact__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </div>
            <div>
              <div class="contact__label">GitHub</div>
              <div class="contact__value">github.com/{{ githubHandle }}</div>
            </div>
          </a>

          <a class="contact__card" [href]="phoneHref">
            <div class="contact__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <div class="contact__label">Phone</div>
              <div class="contact__value">{{ phone }}</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .contact__lead {
        max-width: 640px;
        color: var(--color-text-muted);
        font-size: 1.0625rem;
        margin-bottom: var(--space-8);
      }

      .contact__grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: var(--space-4);
      }

      .contact__card {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: var(--space-6);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        color: var(--color-text);
        transition: all 220ms ease;

        &:hover {
          border-color: var(--color-accent);
          transform: translateY(-2px);
          color: var(--color-text);
        }
      }

      .contact__icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 10px;
        background: var(--color-accent-soft);
        color: var(--color-accent);
        flex-shrink: 0;
      }

      .contact__label {
        font-family: var(--font-mono);
        font-size: 0.6875rem;
        color: var(--color-text-dim);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 0.25rem;
      }

      .contact__value {
        font-size: 0.9375rem;
        color: var(--color-text);
        word-break: break-all;
      }
    `,
  ],
})
export class ContactComponent {
  readonly email = profile.email;
  readonly phone = profile.phone;
  // Regex literals are not valid in Angular template expressions — build the
  // dialable href here instead.
  readonly phoneHref = 'tel:' + profile.phone.replace(/\s/g, '');
  readonly linkedin = profile.linkedin;
  readonly github = profile.github;
  readonly githubHandle = profile.githubHandle;
}
