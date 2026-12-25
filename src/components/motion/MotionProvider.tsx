"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domMax } from "motion/react";

/**
 * Shared studio motion curve (crisp architectural ease-out).
 * Reused across motion primitives for cohesive feel.
 */
export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const STUDIO_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
  mass: 0.7,
};

export const STUDIO_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

/**
 * Root motion provider for Next.js App Router.
 * - Uses LazyMotion + domMax in strict mode so `layoutId` shared-element
 *   transitions (active navbar indicator, filters, tabs) work smoothly while
 *   still enforcing lightweight `m.*` imports everywhere.
 * - Honors OS/browser `prefers-reduced-motion` globally via MotionConfig.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: STUDIO_EASE }}>
      <LazyMotion features={domMax} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
