"use client";

import { useRef, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  /** Total travel in px from start (-offset) to end (+offset). Default 24. */
  offset?: number;
  axis?: "y" | "x";
  /** Optional scale interpolation across the scroll range, e.g. [0.98, 1.02]. */
  scaleRange?: [number, number];
}

/**
 * Lightweight scroll-linked transform wrapper.
 * Drives GPU-composited transform directly via Motion scroll progress
 * with zero React re-renders while scrolling.
 */
export function ParallaxFrame({
  children,
  className,
  offset = 24,
  axis = "y",
  scaleRange,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const translate = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    scaleRange ?? [1, 1]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <m.div
        style={{
          ...(axis === "x" ? { x: translate } : { y: translate }),
          ...(scaleRange ? { scale } : {}),
        }}
        className="will-change-transform"
      >
        {children}
      </m.div>
    </div>
  );
}
