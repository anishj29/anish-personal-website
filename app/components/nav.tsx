"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import introData from "../data/intro.json";
import type { IntroData } from "../types/content";

const intro = introData as IntroData;

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

const MENU_ID = "mobile-nav-menu";

export default function Nav() {
  const [onLight, setOnLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When the hero no longer covers the top of the viewport, switch to light nav
        setOnLight(!entry.isIntersecting);
      },
      {
        // Account for sticky nav height so the swap happens as light sections begin
        rootMargin: "-64px 0px 0px 0px",
        threshold: 0,
      }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Mobile menu: close on Escape, outside tap, or when the viewport grows to the desktop nav.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => desktop.matches && setMenuOpen(false);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  /**
   * In-page jump for menu links. Instead of letting the browser follow the
   * hash (which on mobile can fire while the menu's scroll lock is still on and
   * snap the page like a reload), close the menu, wait for the lock to lift,
   * then smooth-scroll and update the URL without a navigation.
   */
  const goToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return; // fall back to the browser's default behavior
    e.preventDefault();
    setMenuOpen(false);

    // Two frames: React commits the close and its effect cleanup restores scrolling.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", href);
      })
    );
  };

  const linkTone = onLight
    ? "text-[var(--muted)] hover:text-[var(--ink)]"
    : "text-[var(--hero-muted)] hover:text-[var(--hero-ink)]";

  const resumeTone = onLight
    ? "border-[var(--accent-border)] text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] active:bg-[var(--accent-soft)]"
    : "border-[var(--accent-border)] text-[var(--hero-ink)] hover:border-[var(--accent)] hover:bg-white/5 active:bg-white/5";

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        onLight
          ? "border-b border-[var(--border)] bg-[var(--bg-elevated)]"
          : "border-b border-[var(--hero-border)] bg-[var(--hero-bg)]"
      }`}
    >
      <nav className="container-page flex h-16 items-center gap-4">
        <a
          href="#top"
          onClick={(e) => goToSection(e, "#top")}
          className={`font-display shrink-0 text-lg font-normal tracking-[-0.01em] transition-colors duration-200 hover:opacity-80 max-md:inline-flex max-md:min-h-[44px] max-md:items-center ${
            onLight ? "text-[var(--ink)]" : "text-[var(--hero-ink)]"
          }`}
        >
          Anish Jha
        </a>

        {/* Tablet and desktop: inline links */}
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <div className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`shrink-0 rounded px-2.5 py-1.5 text-sm transition-colors duration-200 ${linkTone}`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={intro.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-1 inline-flex h-9 shrink-0 items-center rounded border px-3.5 text-sm transition-colors duration-200 ${resumeTone}`}
          >
            Resume
          </a>
        </div>

        {/* Phones: menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
          className={`-mr-2 ml-auto inline-flex h-11 items-center gap-2 rounded px-2 text-[0.9375rem] transition-colors duration-200 md:hidden ${
            onLight ? "text-[var(--ink)]" : "text-[var(--hero-ink)]"
          }`}
        >
          {menuOpen ? "Close" : "Menu"}
          <span className="relative block h-3 w-4" aria-hidden>
            <span
              className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "top-1.5 rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "top-1.5 -rotate-45" : "top-2.5"
              }`}
            />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          id={MENU_ID}
          className={`menu-animate border-t md:hidden ${
            onLight
              ? "border-[var(--border)] bg-[var(--bg-elevated)]"
              : "border-[var(--hero-border)] bg-[var(--hero-bg)]"
          }`}
        >
          <ul className="container-page py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => goToSection(e, link.href)}
                  className={`flex min-h-[52px] items-center border-b text-lg transition-colors duration-200 ${
                    onLight
                      ? "border-[var(--border)] text-[var(--ink)] active:text-[var(--accent)]"
                      : "border-[var(--hero-border)] text-[var(--hero-ink)] active:text-[var(--accent-on-dark)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-page pb-5 pt-3">
            <a
              href={intro.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className={`flex h-12 w-full items-center justify-center rounded border text-[0.9375rem] transition-colors duration-200 ${resumeTone}`}
            >
              Download resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
