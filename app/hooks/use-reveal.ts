"use client";

import { useEffect } from "react";

/** Observes elements matching `selector` and adds `.visible` when they enter the viewport. */
export function useReveal(selector: string) {
  useEffect(() => {
    const nodes = document.querySelectorAll(selector);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // threshold 0 + a bottom inset (instead of a % threshold) so very tall
      // entries still reveal on short phone screens, just as they come into view.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [selector]);
}
