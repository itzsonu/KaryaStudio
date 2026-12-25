"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { STUDIO_EASE } from "./MotionProvider";

type RevealDirection = "up" | "down" | "left" | "right" | "none";
type RevealElement = "div" | "article" | "section" | "li" | "span";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: "some" | "all" | number;
  as?: RevealElement;
}

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
      return { x: 0, y: 0 };
  }
}

/**
 * Reusable viewport-triggered entrance wrapper using GPU-composited
 * transform + opacity only. Uses `amount: "some"` by default so tall
 * elements on short mobile viewports never remain stuck hidden.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  distance = 20,
  delay = 0,
  duration = 0.65,
  once = true,
  amount = "some",
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const offset = getOffset(direction, distance);
  const Component = m[as];

  if (shouldReduceMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: STUDIO_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
