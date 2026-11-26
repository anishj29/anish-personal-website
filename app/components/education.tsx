"use client";

import educationData from "../data/education.json";
import type { EducationEntry } from "../types/content";
import { useReveal } from "../hooks/use-reveal";

const educationEntries = educationData as EducationEntry[];

function ChipGroup({ label, items }: { label: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <p className="meta mb-2">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Education() {
  useReveal(".education-box");

  return (
    <section id="education" className="education-section section">
      <div className="container-page">
        <header className="section-header">
          <p className="section-label">Education</p>
          <h2 className="section-title">Where I studied</h2>
          <p className="section-lead">
            Computer Science at Rutgers, with minors in Data Science and
            Business Administration.
          </p>
        </header>

        <div className="timeline max-w-4xl">
          {educationEntries.map((education) => (
            <article
              key={education.id}
              className="education-box reveal-item timeline-item"
            >
              <time className="meta">{education.period}</time>
              <h3 className="item-title mt-3">{education.institution}</h3>
              <p className="mt-1 text-[var(--ink)]/80">{education.degree}</p>

              <div className="mt-6 space-y-5">
                <ChipGroup label="Majors" items={education.majors} />
                <ChipGroup label="Minors" items={education.minors} />
                <ChipGroup
                  label="Relevant coursework"
                  items={education.relevantCoursework}
                />
                <ChipGroup
                  label="Awards & activities"
                  items={education.awardsAndActivities}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
