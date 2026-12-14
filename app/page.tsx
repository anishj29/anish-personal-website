import Nav from "./components/nav";
import Intro from "./components/intro";
import Education from "./components/education";
import Experience from "./components/experience";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Footer from "./components/footer";
import Volunteer from "./components/volunteer";
import PortfolioChat from "./components/portfolio-chat";
import ChatTrigger from "./components/chat-trigger";
import introData from "./data/intro.json";
import type { IntroData } from "./types/content";

const intro = introData as IntroData;

const PHOTO_URL =
  "https://anish-jha-personal-site.s3.us-east-1.amazonaws.com/1784083668224.png";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Nav />

      <section
        id="hero"
        aria-label="Introduction"
        className="relative flex min-h-[min(88svh,820px)] w-full items-center bg-[var(--hero-bg)] pt-16"
      >
        <div className="container-page grid grid-cols-1 items-center gap-10 py-12 sm:gap-12 sm:py-16 md:grid-cols-[1.2fr_0.8fr] md:gap-16 lg:py-24">
          <div>
            <p className="hero-animate section-label text-[var(--accent-on-dark)]">
              Rutgers CS · Graduating {intro.graduation}
            </p>
            <h1 className="hero-animate-delay font-display text-5xl font-light leading-[1.03] tracking-[-0.025em] text-[var(--hero-ink)] sm:text-6xl md:text-7xl">
              {intro.name}
            </h1>
            <p className="hero-animate-delay-2 mt-6 max-w-xl text-lg font-light leading-relaxed text-[var(--hero-muted)] sm:text-xl">
              Full-stack engineer building reliable product and data systems.
              Most recently a SWE Intern at Wells Fargo on AI-driven workforce
              forecasting. Seeking full-time software engineering roles.
            </p>
            <div className="hero-animate-delay-2 mt-8 grid grid-cols-1 gap-2 min-[400px]:flex min-[400px]:flex-wrap sm:mt-9">
              <a href="#experience" className="btn-primary">
                View experience
              </a>
              <a
                href={intro.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark"
              >
                Download resume
              </a>
            </div>
            <div className="hero-animate-delay-2 mt-6 flex flex-wrap gap-x-6 gap-y-1 sm:gap-y-2">
              <a
                href={intro.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-chevron text-[var(--hero-muted)] hover:text-[var(--hero-ink)]"
              >
                GitHub
              </a>
              <a
                href={intro.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-chevron text-[var(--hero-muted)] hover:text-[var(--hero-ink)]"
              >
                LinkedIn
              </a>
              <ChatTrigger className="link-chevron text-[var(--hero-muted)] hover:text-[var(--hero-ink)]">
                Ask my AI clone about my experience
              </ChatTrigger>
            </div>
          </div>

          <div className="hero-animate-delay-2 mx-auto w-full max-w-[18rem] sm:max-w-sm md:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PHOTO_URL}
              alt="Anish Jha"
              className="aspect-[4/5] w-full border border-[var(--hero-border)] object-cover object-center"
            />
          </div>
        </div>
      </section>

      <main>
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Intro />
        <Volunteer />
      </main>
      <PortfolioChat />
      <Footer />
    </div>
  );
}
