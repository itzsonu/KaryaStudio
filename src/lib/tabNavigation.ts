import type { KeyboardEvent } from "react";

/**
 * Handles WCAG APG roving keyboard navigation for horizontal tablists:
 * ArrowRight / ArrowLeft cycle tabs, Home / End jump to first / last,
 * and focus moves automatically to the newly active tab button.
 */
export function handleRovingTabKeyDown<T extends string>(
  event: KeyboardEvent<HTMLButtonElement>,
  items: readonly T[],
  current: T,
  onSelect: (value: T) => void,
  tabIdPrefix: string
): void {
  const index = items.indexOf(current);
  if (index === -1) return;

  let nextIndex = -1;
  switch (event.key) {
    case "ArrowRight":
      nextIndex = (index + 1) % items.length;
      break;
    case "ArrowLeft":
      nextIndex = (index - 1 + items.length) % items.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = items.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  const nextValue = items[nextIndex];
  onSelect(nextValue);

  const nextId = `${tabIdPrefix}-tab-${nextValue.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  window.requestAnimationFrame(() => {
    document.getElementById(nextId)?.focus();
  });
}

export function makeTabId(prefix: string, value: string): string {
  return `${prefix}-tab-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
