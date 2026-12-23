"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/content";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processSteps[activeIndex];

  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-border-dark bg-ink bg-dark-grid py-20 sm:py-28 text-canvas"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="reveal-item mb-14 flex flex-col gap-6 border-b border-border-dark pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent-bright">
              04 / Development Process
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-canvas">
              A clear, predictable path from{" "}
              <span className="font-serif italic font-normal text-accent-bright">
                idea to launch
              </span>
              .
            </h2>
          </div>
          <p className="max-w-[390px] text-[15.5px] leading-[1.65] text-canvas/65">
            Select any stage below to see what happens during each milestone and
            what you receive at the end of it.
          </p>
        </div>

        {/* Interactive Timeline Rail (Desktop + Tablet) */}
        <div className="reveal-item mb-10 grid grid-cols-1 gap-3 md:grid-cols-5">
          {processSteps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-accent-bright bg-[#1A1917] text-canvas"
                    : "border-border-dark bg-transparent text-canvas/70 hover:border-canvas/30 hover:text-canvas"
                }`}
              >
                <div className="mb-4 flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-[12px] font-medium ${
                      isActive ? "text-accent-bright" : "text-canvas/45"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-accent-bright" : "bg-canvas/20"
                    }`}
                  />
                </div>
                <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-canvas/60">
                  {step.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Spotlight */}
        <div className="reveal-item rounded-2xl border border-border-dark bg-[#181816] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-bright">
                Selected Stage
              </p>
              <p className="mt-2 font-serif text-[72px] leading-none text-canvas/90">
                {current.step}
              </p>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-canvas">
                {current.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-canvas/75">
                {current.details}
              </p>
            </div>

            <div className="lg:col-span-3 lg:border-l lg:border-border-dark lg:pl-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-canvas/45">
                Milestone Output
              </p>
              <p className="mt-2 text-[14.5px] font-semibold text-canvas">
                {current.deliverable}
              </p>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % processSteps.length)
                }
                className="mt-5 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-accent-bright transition-transform hover:translate-x-0.5 cursor-pointer"
              >
                <span>
                  {activeIndex < processSteps.length - 1
                    ? `Next: ${processSteps[activeIndex + 1].title}`
                    : "Back to Discovery"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
