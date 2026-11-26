"use client";

import experienceData from "../data/experience.json";
import type { ExperienceEntry } from "../types/content";
import { useReveal } from "../hooks/use-reveal";

const experienceEntries = experienceData as ExperienceEntry[];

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
          {experienceEntries.map((experience) => (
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

              <ul className="bullet-list">
                {bulletsFor(experience).map((bullet) => (
                  <li key={bullet.slice(0, 48)}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
