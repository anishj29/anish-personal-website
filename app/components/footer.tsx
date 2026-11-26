import introData from "../data/intro.json";
import type { IntroData } from "../types/content";

const intro = introData as IntroData;

export default function Footer() {
  return (
    <footer className="footer-section w-full bg-[var(--hero-bg)] text-[var(--hero-ink)]">
      <div className="container-page grid grid-cols-1 gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr] sm:py-20">
        <div>
          <h3 className="font-display text-2xl font-light tracking-[-0.02em]">
            {intro.name}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--hero-muted)] sm:text-base">
            Software engineer focused on reliable product and data systems.
            Open to SWE roles and interesting problems.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            Elsewhere
          </h4>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={intro.github.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)]">
                GitHub
              </a>
            </li>
            <li>
              <a href={intro.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)]">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={intro.resume.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)]">
                Resume
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${intro.email}`} className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)]">
                {intro.email}
              </a>
            </li>
            <li className="text-sm text-[var(--hero-muted)]">New Jersey, USA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--hero-border)]">
        <p className="container-page py-6 text-xs text-[var(--hero-muted)]">
          © {new Date().getFullYear()} {intro.name}
        </p>
      </div>
    </footer>
  );
}
