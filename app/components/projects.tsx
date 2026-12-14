import projectsData from "../data/projects.json";
import introData from "../data/intro.json";
import awardsData from "../data/awards.json";
import type { AwardEntry, IntroData, ProjectEntry } from "../types/content";
import ChatTrigger from "./chat-trigger";
import TechChips from "./tech-chips";

const projects = projectsData as ProjectEntry[];
const intro = introData as IntroData;
const awards = awardsData as AwardEntry[];

const featured = projects.find((p) => p.featured);
const others = projects.filter((p) => !p.featured);

/**
 * Screenshot strip for the featured project. Set `image` on the featured
 * project in data/projects.json to replace the placeholder. The image sits
 * flush with the card's bottom edge, like a product UI peeking out.
 */
function ShowcaseVisual({ project }: { project: ProjectEntry }) {
  if (project.image) {
    return (
      <div className="overflow-hidden border border-b-0 border-[var(--border)] bg-[#f5f3ed]">
        {/* Phones: centered 4:3 crop keeps the UI legible. sm+: full image, with overscan trimming a thin capture artifact on its side edges. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          loading="lazy"
          className="block aspect-[4/3] w-full object-cover object-center sm:-ml-[0.8%] sm:aspect-auto sm:w-[101.6%] sm:max-w-none"
        />
      </div>
    );
  }

  const host = new URL(project.url).hostname.replace(/^www\./, "");
  return (
    <div
      className="flex aspect-[2/1] w-full items-center justify-center border border-b-0 border-[var(--border)] bg-[var(--bg-elevated)]"
      aria-hidden
    >
      <span className="rounded border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]">
        {host}
      </span>
    </div>
  );
}

function FeaturedProject({ project }: { project: ProjectEntry }) {
  return (
    <article className="overflow-hidden rounded border border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="grid grid-cols-1 gap-8 p-5 sm:gap-10 sm:p-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {project.name}
          </h3>
          {project.tagline && (
            <p className="mt-4 text-lg leading-snug text-[var(--ink)]/80 sm:text-xl">
              {project.tagline}
            </p>
          )}
          <p className="prose-block mt-5">{project.description}</p>
        </div>

        <div className="flex flex-col justify-end">
          {project.highlights && (
            <dl className="grid grid-cols-1 border-t border-[var(--border)] sm:grid-cols-3">
              {project.highlights.map((h) => (
                <div
                  key={h.label}
                  className="border-b border-[var(--border)] py-4 sm:border-b-0 sm:pr-4 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-4"
                >
                  <dt className="meta">{h.label}</dt>
                  <dd className="mt-1.5 font-display text-xl font-light leading-snug tracking-[-0.01em] text-[var(--ink)] sm:text-2xl">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6">
            <TechChips items={project.techStack} />
          </div>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit {project.name}
            </a>
            <ChatTrigger className="btn-ghost">Ask my AI clone about it</ChatTrigger>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--bg)] px-5 pt-5 sm:px-10 sm:pt-10">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          className="block"
        >
          <ShowcaseVisual project={project} />
        </a>
      </div>
    </article>
  );
}

function ProjectItem({ project }: { project: ProjectEntry }) {
  return (
    <article className="flex flex-col border-t border-[var(--border)] pt-6">
      <h4 className="item-title">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-200 hover:text-[var(--accent)] max-sm:inline-flex max-sm:min-h-[44px] max-sm:items-center"
        >
          {project.name}
        </a>
      </h4>
      <p className="mt-1 flex-1 text-base leading-relaxed text-[var(--muted)] sm:mt-3 sm:leading-6">
        {project.description}
      </p>
      <div className="mt-5">
        <TechChips items={project.techStack} />
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 sm:mt-5 sm:gap-y-2">
        {project.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-chevron"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section section">
      <div className="container-page">
        <header className="section-header">
          <p className="section-label">Projects</p>
          <h2 className="section-title">Built and shipped</h2>
          <p className="section-lead">
            Products I&apos;ve built solo and with teams, from AI-powered web apps
            to mobile AR.
          </p>
        </header>

        {featured && <FeaturedProject project={featured} />}

        {awards.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h3 className="meta mb-8">Awards</h3>
            {awards.map((award) => (
              <article
                key={award.title}
                className="grid grid-cols-1 gap-4 border-l-2 border-[var(--accent)] pl-5 sm:pl-8 md:grid-cols-[1fr_1.4fr] md:gap-10"
              >
                <h4 className="item-title">{award.title}</h4>
                <div>
                  <p className="text-base leading-relaxed text-[var(--muted)] sm:leading-6">
                    {award.description}
                  </p>
                  <div className="mt-4">
                    <TechChips items={award.techStack} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h3 className="meta mb-8">More projects</h3>
            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {others.map((project) => (
                <ProjectItem key={project.name} project={project} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 sm:mt-16">
          <a
            href={intro.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
