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
          <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--hero-muted)] sm:leading-6">
            Software engineer focused on reliable product and data systems.
            Open to SWE roles and interesting problems.
          </p>
        </div>

        <div>
          <h4 className="text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-[var(--accent)] sm:text-xs">
            Elsewhere
          </h4>
          <ul className="mt-3 sm:mt-4 sm:space-y-2.5">
            <li>
              <a href={intro.github.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)] active:text-[var(--hero-ink)] max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:text-base">
                GitHub
              </a>
            </li>
            <li>
              <a href={intro.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)] active:text-[var(--hero-ink)] max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:text-base">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={intro.resume.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)] active:text-[var(--hero-ink)] max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:text-base">
                Resume
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-[var(--accent)] sm:text-xs">
            Get in touch
          </h4>
          <ul className="mt-3 sm:mt-4 sm:space-y-2.5">
            <li>
              <a href={`mailto:${intro.email}`} className="text-sm text-[var(--hero-muted)] transition-colors hover:text-[var(--hero-ink)] active:text-[var(--hero-ink)] max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center max-sm:text-base">
                {intro.email}
              </a>
            </li>
            <li className="py-2.5 text-base text-[var(--hero-muted)] sm:py-0 sm:text-sm">New Jersey, USA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--hero-border)]">
        <p className="container-page pb-24 pt-6 text-[0.8125rem] text-[var(--hero-muted)] sm:pb-6 sm:text-xs">
          © {new Date().getFullYear()} {intro.name}
        </p>
      </div>
    </footer>
  );
}
