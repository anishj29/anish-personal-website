"use client";

import experienceData from "../data/experience.json";
import type { ExperienceEntry } from "../types/content";
import { useReveal } from "../hooks/use-reveal";
import TechChips from "./tech-chips";

const experienceEntries = experienceData as ExperienceEntry[];
const featured = experienceEntries.filter((e) => e.featured);
const earlier = experienceEntries.filter((e) => !e.featured);

function bulletsFor(entry: ExperienceEntry): string[] {
  return [
    entry.description,
    entry.additionalDescription,
    entry.thirdDescription,
    entry.fourthDescription,
    entry.fifthDescription,
    entry.sixthDescription,
  ].filter((b): b is string => Boolean(b));
}

function ExperienceDetails({ entry }: { entry: ExperienceEntry }) {
  return (
    <>
      <ul className="bullet-list">
        {bulletsFor(entry).map((bullet) => (
          <li key={bullet.slice(0, 48)}>{bullet}</li>
        ))}
      </ul>
      {entry.techStack && (
        <div className="mt-5">
          <TechChips items={entry.techStack} />
        </div>
      )}
    </>
  );
}

/** Older roles: one scannable row each, expandable for the full bullets. */
function EarlierRole({ entry }: { entry: ExperienceEntry }) {
  return (
    <details className="group border-b border-[var(--border)]">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-start gap-4 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] [&::-webkit-details-marker]:hidden">
        <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span>
            <span className="text-[var(--ink)]">{entry.company}</span>
            <span className="block text-[var(--muted)] sm:ml-3 sm:inline">
              {entry.position}
            </span>
          </span>
          <span className="meta shrink-0">{entry.period}</span>
        </span>
        <span
          aria-hidden
          className="text-xl leading-6 text-[var(--accent)] transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="pb-6 [&>.bullet-list]:mt-1">
        <ExperienceDetails entry={entry} />
      </div>
    </details>
  );
}

export default function Experience() {
  useReveal(".experience-box");

  return (
    <section id="experience" className="experience-section section">
      <div className="container-page">
        <header className="section-header">
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I&apos;ve worked</h2>
          <p className="section-lead">
            Internships and early-stage roles across enterprise finance, energy,
            and startups.
          </p>
        </header>

        <div className="timeline max-w-4xl">
          {featured.map((experience) => (
            <article
              key={experience.id}
              className="experience-box reveal-item timeline-item"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <time className="meta">{experience.period}</time>
                <span className="chip w-fit">{experience.category}</span>
              </div>
              <h3 className="item-title mt-3">{experience.company}</h3>
              <p className="mt-1 text-[var(--ink)]/80">{experience.position}</p>
              <ExperienceDetails entry={experience} />
            </article>
          ))}
        </div>

        {earlier.length > 0 && (
          <div className="mt-14 max-w-4xl sm:mt-16">
            <h3 className="meta border-b border-[var(--border)] pb-4">
              Earlier experience
            </h3>
            {earlier.map((entry) => (
              <EarlierRole key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
