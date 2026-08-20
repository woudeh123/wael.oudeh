import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { navSections, profile } from '../../data/portfolio.data';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [NgClass, NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="nav" [ngClass]="{ 'nav--scrolled': scrolled() }" role="banner">
      <div class="container nav__inner">
        <a class="nav__brand" href="#top" aria-label="Wael Oudeh — home">
          <span class="nav__brand-mark">WO</span>
          <span class="nav__brand-text">{{ name }}</span>
        </a>

        <nav class="nav__links" aria-label="Primary">
          <a *ngFor="let s of sections" [href]="'#' + s.id" class="nav__link">
            {{ s.label }}
          </a>
        </nav>

        <a
          class="btn btn--primary nav__cta"
          [href]="cvHref"
          download
          aria-label="Download CV as PDF"
        >
          Download CV
        </a>

        <button
          class="nav__toggle"
          type="button"
          (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span class="nav__toggle-bar" [ngClass]="{ open: menuOpen() }"></span>
          <span class="nav__toggle-bar" [ngClass]="{ open: menuOpen() }"></span>
          <span class="nav__toggle-bar" [ngClass]="{ open: menuOpen() }"></span>
        </button>
      </div>

      @if (menuOpen()) {
        <div class="nav__mobile" id="mobile-menu">
          <a
            *ngFor="let s of sections"
            [href]="'#' + s.id"
            class="nav__mobile-link"
            (click)="menuOpen.set(false)"
          >
            {{ s.label }}
          </a>
          <a
            class="btn btn--primary"
            [href]="cvHref"
            download
            (click)="menuOpen.set(false)"
          >
            Download CV
          </a>
        </div>
      }
    </header>
  `,
  styles: [
    `
      .nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        background: rgba(11, 15, 25, 0.6);
        backdrop-filter: saturate(180%) blur(14px);
        -webkit-backdrop-filter: saturate(180%) blur(14px);
        border-bottom: 1px solid transparent;
        transition: background 220ms ease, border-color 220ms ease;
      }

      .nav--scrolled {
        background: rgba(11, 15, 25, 0.85);
        border-bottom-color: var(--color-border);
      }

      .nav__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 68px;
        gap: 1rem;
      }

      .nav__brand {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        color: var(--color-text);
        font-weight: 700;
        font-size: 0.9375rem;

        &:hover {
          color: var(--color-accent);
        }
      }

      .nav__brand-mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: linear-gradient(135deg, var(--color-accent), #6366f1);
        color: #0b0f19;
        font-family: var(--font-mono);
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.02em;
      }

      .nav__links {
        display: flex;
        gap: 0.25rem;
        align-items: center;
        margin-left: auto;
        margin-right: 1rem;
      }

      .nav__link {
        color: var(--color-text-muted);
        padding: 0.5rem 0.875rem;
        border-radius: 6px;
        font-size: 0.9375rem;
        font-weight: 500;
        white-space: nowrap;
        transition: color 200ms ease, background 200ms ease;

        &:hover {
          color: var(--color-text);
          background: var(--color-surface);
        }
      }

      .nav__cta {
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
      }

      .nav__toggle {
        display: none;
        flex-direction: column;
        gap: 5px;
        width: 40px;
        height: 40px;
        padding: 10px 9px;
        border-radius: 8px;

        &:hover {
          background: var(--color-surface);
        }
      }

      .nav__toggle-bar {
        display: block;
        height: 2px;
        background: var(--color-text);
        border-radius: 2px;
        transition: transform 220ms ease, opacity 220ms ease;
      }

      .nav__mobile {
        display: none;
        flex-direction: column;
        gap: 0.25rem;
        padding: 1rem 1.5rem 1.5rem;
        background: var(--color-bg);
        border-top: 1px solid var(--color-border);
      }

      .nav__mobile-link {
        display: block;
        padding: 0.875rem 0.5rem;
        color: var(--color-text);
        font-weight: 500;
        border-bottom: 1px solid var(--color-border);
      }

      @media (max-width: 900px) {
        .nav__links,
        .nav__cta {
          display: none;
        }
        .nav__toggle {
          display: flex;
        }
        .nav__mobile {
          display: flex;
        }
      }
    `,
  ],
})
export class NavComponent {
  readonly sections = navSections;
  readonly name = profile.name;
  readonly cvHref = profile.cvPath;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }
}
