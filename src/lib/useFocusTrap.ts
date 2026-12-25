"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

interface UseFocusTrapOptions {
  isOpen: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  /** Optional explicit trigger ref to restore focus to when closed. */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Accessible dialog hook:
 * - Locks body scroll while open.
 * - Moves focus into the dialog on open.
 * - Traps Tab / Shift+Tab cycling within visible focusable elements.
 * - Closes on Escape key.
 * - Restores focus to the triggering element on close.
 */
export function useFocusTrap({
  isOpen,
  containerRef,
  onClose,
  returnFocusRef,
}: UseFocusTrapOptions) {
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      const container = containerRef.current;
      if (!container) return [];
      return Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter(
        (el) =>
          !el.hasAttribute("disabled") &&
          el.getAttribute("aria-hidden") !== "true" &&
          el.offsetParent !== null
      );
    };

    const focusTimer = window.requestAnimationFrame(() => {
      const items = getFocusable();
      if (items.length > 0) {
        items[0].focus();
      } else {
        containerRef.current?.focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !containerRef.current?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !containerRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;

      const restoreTarget = returnFocusRef?.current ?? previouslyFocused;
      if (restoreTarget && document.contains(restoreTarget)) {
        window.requestAnimationFrame(() => {
          restoreTarget.focus();
        });
      }
    };
  }, [isOpen, containerRef, onClose, returnFocusRef]);
}
