"use client";

import { useReveal } from "../hooks/use-reveal";

export default function Volunteer() {
  useReveal(".volunteer-box");

  return (
    <section id="volunteer" className="volunteer-section section">
      <div className="container-page">
        <header className="section-header">
          <p className="section-label">Volunteer</p>
          <h2 className="section-title">Giving back</h2>
          <p className="section-lead">
            Technology work for a nonprofit I&apos;ve supported since high
            school.
          </p>
        </header>

        <div className="timeline max-w-4xl">
          <article className="volunteer-box reveal-item timeline-item">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <time className="meta">September 2020 - Present</time>
              <span className="chip w-fit">Leadership</span>
            </div>
            <h3 className="item-title mt-3">Snuggles for Children</h3>
            <p className="mt-1 text-[var(--ink)]/80">
              Director of Technology and Policy
            </p>

            <ul className="bullet-list">
              <li>
                Built a donation website using Squarespace, CSS, and HTML to
                support initiatives such as sending care packages, distributing
                books and clothes, and awarding college scholarships.
              </li>
              <li>
                Increased website traffic by 300% via the Google Ad Grant
                program, winning $120,000 in ad credits.
              </li>
            </ul>

            <a
              href="https://snugglesforchildren.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-chevron mt-6"
            >
              Visit Snuggles for Children
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
