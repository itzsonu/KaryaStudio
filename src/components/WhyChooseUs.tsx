"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { whyChooseUs } from "@/data/content";
import { HairlineDivider, StickyProgressWrapper } from "./EditorialMotion";
import { Reveal } from "./motion/Reveal";
import { StudioMascot, type MascotMood } from "./StudioMascot";

const INDEX_TO_MOOD: Record<string, MascotMood> = {
  "01": "strategy",
  "02": "mobile",
  "03": "stack",
  "04": "speed",
  "05": "usability",
  "06": "security",
  "07": "access",
  "08": "delivery",
};

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mood, setMood] = useState<MascotMood>("idle");

  return (
    <section
      ref={sectionRef}
      className="border-b border-border-hair bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <StickyProgressWrapper>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Editorial Intro + Original Interactive Mascot */}
            <div className="lg:col-span-5">
              <Reveal className="lg:sticky lg:top-28 space-y-8">
                <div>
                  <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
                    03 / Why Clients Work With Us
                  </p>
                  <h2 className="text-[clamp(2.2rem,4.2vw,3.85rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-ink">
                    Direct craft.{" "}
                    <span className="font-serif italic font-normal text-accent">
                      No bloated
                    </span>{" "}
                    agency layers.
                  </h2>
                  <p className="mt-5 max-w-[420px] text-[15.5px] leading-[1.68] text-muted">
                    As a developer-led studio, your website isn&apos;t passed
                    down a chain of account managers and junior templates. You
                    collaborate directly with the engineer shaping the design,
                    speed, and code.
                  </p>
                </div>

                {/* Playful Original Studio Companion */}
                <StudioMascot mood={mood} containerRef={sectionRef} />

                <div className="inline-flex flex-col gap-3 border-t border-border-hair pt-5 w-full max-w-[380px]">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                    Ready to upgrade your online presence?
                  </p>
                  <a
                    href="#contact"
                    data-cursor="CHAT"
                    className="group inline-flex items-center justify-between text-[15.5px] font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <span>Start a focused conversation</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-canvas transition-[background-color,transform] duration-300 group-hover:bg-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Architectural Ledger Rows (trigger mascot reactions) */}
            <div
              className="lg:col-span-7"
              onMouseLeave={() => setMood("idle")}
            >
              <HairlineDivider />
              {whyChooseUs.map((item, idx) => {
                const rowMood = INDEX_TO_MOOD[item.index] ?? "idle";
                const isActive = mood === rowMood;

                return (
                  <div key={item.index}>
                    <Reveal
                      delay={Math.min(idx * 0.04, 0.24)}
                      distance={16}
                      duration={0.54}
                    >
                      <div
                        tabIndex={0}
                        onMouseEnter={() => setMood(rowMood)}
                        onFocus={() => setMood(rowMood)}
                        onBlur={() => setMood("idle")}
                        className={`group grid gap-3 py-6 sm:py-7 transition-[background-color,padding] duration-250 sm:grid-cols-12 sm:items-start sm:gap-5 sm:px-5 -mx-0 sm:-mx-5 rounded-xl focus-visible:outline-accent ${
                          isActive ? "bg-surface/85" : "hover:bg-surface/55"
                        }`}
                      >
                        <div className="flex items-center justify-between sm:col-span-2 sm:block">
                          <span
                            className={`font-serif italic text-[28px] leading-none transition-[color,transform] duration-200 inline-block ${
                              isActive
                                ? "text-accent translate-x-1"
                                : "text-muted/60 group-hover:text-accent"
                            }`}
                          >
                            {item.index}
                          </span>
                          <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted sm:hidden">
                            {item.tag}
                          </span>
                        </div>

                        <div className="sm:col-span-8">
                          <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.025em] text-ink transition-transform duration-200 group-hover:translate-x-1">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-[1.64] text-muted">
                            {item.description}
                          </p>
                        </div>

                        <div className="hidden sm:col-span-2 sm:flex sm:justify-end sm:pt-1.5">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                              isActive
                                ? "border-accent bg-accent text-canvas"
                                : "border-border-hair bg-white text-muted"
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>
                      </div>
                    </Reveal>
                    <HairlineDivider delay={Math.min(idx * 0.03, 0.18)} />
                  </div>
                );
              })}
            </div>
          </div>
        </StickyProgressWrapper>
      </div>
    </section>
  );
}
