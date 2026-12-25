"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal controller.
 * - Elements stay visible by default until JS runs and marks <html> as `reveal-ready`.
 * - Observes existing AND dynamically mounted `.reveal-item` elements via MutationObserver
 *   so client-side UI changes can never leave content permanently stuck at opacity: 0.
 * - Immediately reveals any element already inside or above the viewport trigger line.
 */
export function ScrollRevealInit() {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealAll = () => {
      document.querySelectorAll<HTMLElement>(".reveal-item").forEach((el) => {
        el.classList.add("is-visible");
      });
    };

    if (
      prefersReduced ||
      typeof IntersectionObserver === "undefined"
    ) {
      revealAll();
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    const registerElement = (el: HTMLElement) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      // Reveal immediately if already in or above the viewport
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
        return;
      }
      observer.observe(el);
    };

    document.querySelectorAll<HTMLElement>(".reveal-item").forEach(registerElement);

    // Narrow MutationObserver to <main> instead of the entire document.body
    const mainEl = document.getElementById("main-content");
    let mutationObserver: MutationObserver | null = null;

    if (mainEl) {
      mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            if (node.classList.contains("reveal-item")) {
              registerElement(node);
            }
            if (node.firstElementChild) {
              node.querySelectorAll<HTMLElement>(".reveal-item").forEach(registerElement);
            }
          });
        }
      });

      mutationObserver.observe(mainEl, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return null;
}
