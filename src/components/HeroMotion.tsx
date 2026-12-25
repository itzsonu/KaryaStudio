"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { STUDIO_EASE } from "@/components/motion/MotionProvider";

/**
 * Monumental full-width editorial poster H1 reveal.
 * Preserves exact Karya Studio headline copy and Instrument Serif italic accent.
 */
export function HeroHeadline() {
  const shouldReduceMotion = useReducedMotion();

  const lines: Array<{ key: string; content: ReactNode; delay: number; align?: string }> = [
    { key: "line-1", content: "Your Business", delay: 0.05 },
    {
      key: "line-2",
      content: (
        <>
          Deserves{" "}
          <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.025em] text-accent">
            More Than
          </span>
        </>
      ),
      delay: 0.14,
      align: "lg:pl-[8%]",
    },
    {
      key: "line-3",
      content: "Just a Website.",
      delay: 0.23,
      align: "lg:pl-[3%]",
    },
  ];

  if (shouldReduceMotion) {
    return (
      <h1 className="text-[clamp(3rem,8.4vw,7.75rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-ink">
        <span className="block">Your Business</span>
        <span className="block lg:pl-[8%]">
          Deserves{" "}
          <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.025em] text-accent">
            More Than
          </span>
        </span>
        <span className="block lg:pl-[3%]">Just a Website.</span>
      </h1>
    );
  }

  return (
    <h1
      className="text-[clamp(3rem,8.4vw,7.75rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-ink"
      aria-label="Your Business Deserves More Than Just a Website."
    >
      {lines.map((line, i) => (
        <span
          key={line.key}
          aria-hidden="true"
          className={`block overflow-hidden pb-[0.09em] pr-[0.07em] -mb-[0.06em] ${
            line.align ?? ""
          }`}
        >
          <m.span
            initial={{ y: "108%", opacity: 0.001 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.78,
              delay: line.delay,
              ease: STUDIO_EASE,
            }}
            className="inline-block will-change-transform"
          >
            {line.content}
            {i < lines.length - 1 ? " " : null}
          </m.span>
        </span>
      ))}
    </h1>
  );
}

/**
 * Coordinated mount entrance helper for supporting Hero elements.
 */
export function HeroEntrance({
  children,
  delay = 0,
  y = 14,
  duration = 0.58,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/**
 * Subtle staggered typographic audience strip.
 */
export function HeroAudienceTags({ tags }: { tags: readonly string[] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      {tags.map((tag, index) => (
        <m.span
          key={tag}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.44,
            delay: shouldReduceMotion ? 0 : 0.48 + index * 0.03,
            ease: STUDIO_EASE,
          }}
          className="inline-flex items-center gap-3 text-[12.5px] font-medium text-ink-soft"
        >
          <span>{tag}</span>
          {index < tags.length - 1 && (
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/65" />
          )}
        </m.span>
      ))}
    </div>
  );
}

/**
 * Dark exhibition showcase stage with scroll-linked differential parallax
 * between the browser composition, floating phone frame, and craft badge.
 * Starts at exact 0px offset at scrollY = 0.
 */
export function HeroVisualStage({
  browser,
  phone,
  badge,
}: {
  browser: ReactNode;
  phone: ReactNode;
  badge: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const browserY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  const parallaxActive = isDesktop && !shouldReduceMotion;

  return (
    <div
      ref={stageRef}
      className="relative rounded-2xl border border-border-dark bg-ink bg-dark-grid p-5 sm:p-8 lg:p-10 pb-12 sm:pb-14 shadow-[0_40px_90px_-38px_rgba(17,17,16,0.52)]"
    >
      {/* Subtle architectural corner index */}
      <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/45">
        <span>KARYA / LIVE PREVIEW</span>
        <span className="inline-flex items-center gap-1.5 text-accent-bright">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
          EXHIBITION PLATE 01
        </span>
      </div>

      <div className="relative mx-auto max-w-[640px] lg:max-w-none">
        {/* Main Browser Frame */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: STUDIO_EASE }}
        >
          <m.div
            style={parallaxActive ? { y: browserY } : undefined}
            className="will-change-transform"
          >
            {browser}
          </m.div>
        </m.div>

        {/* Floating Mobile Preview Frame */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.36, ease: STUDIO_EASE }}
          className="absolute -bottom-8 -left-2 sm:-left-6 w-[144px] sm:w-[168px]"
        >
          <m.div
            style={parallaxActive ? { y: phoneY } : undefined}
            className="will-change-transform"
          >
            {phone}
          </m.div>
        </m.div>

        {/* Floating Craft Tag */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.44, ease: STUDIO_EASE }}
          className="hidden sm:block absolute -top-4 -right-3"
        >
          <m.div
            style={parallaxActive ? { y: badgeY } : undefined}
            className="will-change-transform"
          >
            {badge}
          </m.div>
        </m.div>
      </div>
    </div>
  );
}
