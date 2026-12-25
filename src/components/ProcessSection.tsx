"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { processSteps } from "@/data/content";
import { Reveal } from "./motion/Reveal";
import { STUDIO_EASE, STUDIO_SPRING } from "./motion/MotionProvider";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = processSteps[activeIndex];
  const progressFraction = (activeIndex + 1) / processSteps.length;

  const goPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + processSteps.length) % processSteps.length
    );
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % processSteps.length);

  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-border-dark bg-ink bg-dark-grid py-24 sm:py-32 text-canvas"
    >
      {/* Monumental Ghosted Serif Watermark Numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 select-none overflow-hidden hidden sm:block"
      >
        <AnimatePresence mode="wait">
          <m.p
            key={`wm-${current.step}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="font-serif italic text-[clamp(14rem,28vw,25rem)] leading-none text-canvas/[0.045]"
          >
            {current.step}
          </m.p>
        </AnimatePresence>
      </div>

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Bold Asymmetric Header */}
        <Reveal className="mb-14 grid gap-6 border-b border-border-dark pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent-bright">
              04 / Development Process
            </p>
            <h2 className="text-[clamp(2.4rem,5.2vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-canvas">
              A clear, predictable path from{" "}
              <span className="font-serif italic font-normal text-accent-bright">
                idea to launch
              </span>
              .
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-[15.5px] leading-[1.68] text-canvas/65">
              Step through all five stages to see what happens during each
              milestone and what you receive at the end of it.
            </p>
          </div>
        </Reveal>

        {/* Continuous Chapter Scrub Rail (Desktop) */}
        <div
          aria-hidden="true"
          className="relative mb-5 hidden h-[2px] w-full overflow-hidden rounded-full bg-border-dark md:block"
        >
          <m.div
            initial={false}
            animate={{ scaleX: progressFraction }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.48, ease: STUDIO_EASE }
            }
            className="h-full w-full origin-left bg-accent-bright will-change-transform"
          />
        </div>

        {/* Interactive Chapter Selector */}
        <div className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-5">
          {processSteps.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <m.button
                key={step.step}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.05,
                  ease: STUDIO_EASE,
                }}
                className={`group relative flex flex-col items-start rounded-xl border p-5 text-left transition-[border-color,color,transform] duration-250 cursor-pointer active:scale-[0.99] ${
                  isActive
                    ? "border-transparent text-canvas"
                    : "border-border-dark bg-transparent text-canvas/65 hover:border-canvas/30 hover:text-canvas"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="process-active-stage"
                    transition={STUDIO_SPRING}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-accent-bright bg-[#1A1917]"
                  />
                )}

                <div className="relative z-10 mb-4 flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-[11.5px] font-medium transition-colors duration-200 ${
                      isActive || isCompleted
                        ? "text-accent-bright"
                        : "text-canvas/45 group-hover:text-canvas/75"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-[background-color,transform] duration-250 ${
                      isActive
                        ? "scale-125 bg-accent-bright"
                        : isCompleted
                        ? "bg-accent-bright/55"
                        : "bg-canvas/20 group-hover:bg-canvas/45"
                    }`}
                  />
                </div>
                <h3 className="relative z-10 text-[17px] font-semibold tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="relative z-10 mt-1.5 text-[12.5px] leading-[1.5] text-canvas/58">
                  {step.summary}
                </p>
              </m.button>
            );
          })}
        </div>

        {/* Exhibition Storyboard Stage Spotlight */}
        <div
          aria-live="polite"
          className="relative overflow-hidden rounded-2xl border border-border-dark bg-[#181816]/92 p-7 sm:p-12 backdrop-blur-xs"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={current.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: STUDIO_EASE }}
              className="grid gap-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright">
                  Stage {current.step} / 05
                </p>
                <div className="overflow-hidden mt-2">
                  <m.p
                    initial={
                      shouldReduceMotion ? false : { y: "28%", opacity: 0.001 }
                    }
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.42, ease: STUDIO_EASE }}
                    className="font-serif italic text-[86px] sm:text-[104px] leading-[0.88] text-canvas will-change-transform"
                  >
                    {current.step}
                  </m.p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <m.h3
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: 0.04, ease: STUDIO_EASE }}
                  className="text-[28px] sm:text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-canvas"
                >
                  {current.title}
                </m.h3>
                <m.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.09, ease: STUDIO_EASE }}
                  className="mt-4 text-[16px] leading-[1.72] text-canvas/75 max-w-[54ch]"
                >
                  {current.details}
                </m.p>
              </div>

              <m.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.14, ease: STUDIO_EASE }}
                className="lg:col-span-3 lg:border-l lg:border-border-dark lg:pl-8 space-y-6"
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-canvas/45">
                    Milestone Output
                  </p>
                  <p className="mt-2 text-[15px] font-semibold text-canvas">
                    {current.deliverable}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous process stage"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-dark text-canvas/80 transition-[border-color,color,transform] duration-200 hover:border-canvas hover:text-canvas active:scale-95 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    data-cursor="NEXT"
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-canvas px-4 text-[12px] font-semibold text-ink transition-colors duration-200 hover:bg-accent-bright hover:text-canvas cursor-pointer"
                  >
                    <span>
                      {activeIndex < processSteps.length - 1
                        ? processSteps[activeIndex + 1].title
                        : "Discovery"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </m.div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
