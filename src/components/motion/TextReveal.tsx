"use client";

import { m, useReducedMotion } from "motion/react";
import { STUDIO_EASE } from "./MotionProvider";

type TextElement = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface TextRevealProps {
  text: string;
  className?: string;
  itemClassName?: string;
  as?: TextElement;
  /** "word" splits on whitespace; "line" splits on newline ("\n") characters. */
  mode?: "word" | "line";
  /** "view" triggers when scrolled into viewport; "mount" animates on initial render. */
  trigger?: "view" | "mount";
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}

/**
 * Masked line or word kinetic typography reveal.
 * Preserves screen-reader text intact while animating GPU-friendly y transforms.
 */
export function TextReveal({
  text,
  className,
  itemClassName,
  as = "p",
  mode = "word",
  trigger = "view",
  delay = 0,
  stagger = 0.04,
  duration = 0.65,
  once = true,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;

  const segments =
    mode === "line" ? text.split("\n") : text.split(/\s+/).filter(Boolean);

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {mode === "line"
          ? segments.map((line, i) => (
              <span key={`${line}-${i}`} className="block">
                {line}
              </span>
            ))
          : text}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={text}>
      {segments.map((segment, index) => {
        const segmentDelay = delay + index * stagger;
        const motionProps =
          trigger === "mount"
            ? {
                initial: { y: "105%", opacity: 0.001 },
                animate: { y: "0%", opacity: 1 },
              }
            : {
                initial: { y: "105%", opacity: 0.001 },
                whileInView: { y: "0%", opacity: 1 },
                viewport: { once, amount: "some" as const },
              };

        return (
          <span
            key={`${segment}-${index}`}
            aria-hidden="true"
            className={
              mode === "line"
                ? "block overflow-hidden pb-[0.06em]"
                : "inline-block overflow-hidden align-top pb-[0.06em] mr-[0.26em] last:mr-0"
            }
          >
            <m.span
              {...motionProps}
              transition={{
                duration,
                delay: segmentDelay,
                ease: STUDIO_EASE,
              }}
              className={`inline-block will-change-transform ${itemClassName ?? ""}`}
            >
              {segment}
            </m.span>
          </span>
        );
      })}
    </Tag>
  );
}
