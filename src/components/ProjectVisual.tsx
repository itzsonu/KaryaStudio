"use client";

import Image from "next/image";
import { Globe } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import {
  ConceptCafeMockup,
  FreelanceChainMockup,
  InteractivePortfolioMockup,
  QuestionPaperHubMockup,
} from "./ProjectMockups";

interface ProjectVisualProps {
  project: ProjectItem;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders verified `next/image` project screenshots when present in
 * `project.media.cover`, falling back cleanly to the existing interactive
 * DOM mockup (or a restrained typographic frame) when no screenshot exists yet.
 */
export function ProjectVisual({
  project,
  sizes = "(max-width: 1024px) 100vw, 55vw",
  priority = false,
  className,
}: ProjectVisualProps) {
  const cover = project.media.cover;

  if (cover) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-ink/12 bg-surface aspect-[16/10] shadow-[0_24px_55px_-28px_rgba(17,17,16,0.28)] ${
          className ?? ""
        }`}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  switch (project.mockupKey) {
    case "freelancechain":
      return (
        <div className={className}>
          <FreelanceChainMockup />
        </div>
      );
    case "interactive-portfolio":
      return (
        <div className={className}>
          <InteractivePortfolioMockup />
        </div>
      );
    case "question-paper-hub":
      return (
        <div className={className}>
          <QuestionPaperHubMockup />
        </div>
      );
    case "kofi-hearth-concept":
      return (
        <div className={className}>
          <ConceptCafeMockup />
        </div>
      );
    default:
      return (
        <div
          className={`flex aspect-[16/10] flex-col justify-between rounded-xl border border-border-hair bg-surface p-6 ${
            className ?? ""
          }`}
        >
          <div className="flex items-center justify-between border-b border-border-hair pb-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
              {project.index} / {project.category}
            </span>
            <Globe className="h-3.5 w-3.5 text-muted" />
          </div>
          <div>
            <p className="font-serif text-[28px] leading-[1.08] tracking-[-0.02em] text-ink">
              {project.title}
            </p>
            <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
              Screenshot preview pending
            </p>
          </div>
        </div>
      );
  }
}
