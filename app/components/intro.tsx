"use client";

import type { MouseEvent } from "react";
import introData from "../data/intro.json";
import type { IntroData } from "../types/content";

const intro = introData as IntroData;

export default function Intro() {
  const handleDownloadResume = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = intro.resume.url;
    link.download = intro.resume.filename;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="intro-section section">
      <div className="container-page">
        <header className="section-header">
          <p className="section-label">About</p>
          <h2 className="section-title">Get to know me</h2>
          <p className="section-lead">
            A bit more about how I work, and what I do outside of it.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <aside className="space-y-6">
            <div>
              <h3 className="item-title">{intro.name}</h3>
              <p className="meta mt-2">
                {intro.title}
              </p>
            </div>

            <ul className="space-y-1 border-t border-[var(--border)] pt-4 text-base sm:space-y-3 sm:pt-6">
              <li>
                <a
                  href={`mailto:${intro.email}`}
                  className="link-accent max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {intro.email}
                </a>
              </li>
              <li>
                <a
                  href={intro.linkedin.url}
                  className="link-accent max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {intro.linkedin.label}
                </a>
              </li>
              <li>
                <a
                  href={intro.github.url}
                  className="link-accent max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {intro.github.label}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="link-accent cursor-pointer text-left max-sm:min-h-[44px]"
                >
                  {intro.resume.label}
                </button>
              </li>
            </ul>
          </aside>

          <div className="space-y-10">
            <div>
              <h3 className="item-title mb-4 border-b border-[var(--border)] pb-3">
                {intro.aboutMe.title}
              </h3>
              <div className="space-y-4">
                {intro.aboutMe.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="prose-block">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="item-title mb-4 border-b border-[var(--border)] pb-3">
                {intro.beyondTheCode.title}
              </h3>
              <div className="space-y-4">
                {intro.beyondTheCode.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="prose-block">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
