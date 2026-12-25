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
  /** Shows a subtle editorial browser bar above verified screenshots. */
  showChrome?: boolean;
  /** Uses dark hairline chrome for projects seated inside dark ink frames. */
  darkFrame?: boolean;
  className?: string;
}

function getHostname(rawUrl?: string): string {
  if (!rawUrl) return "";
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * Renders verified `next/image` project screenshots at their exact natural
 * aspect ratio (`cover.width / cover.height`) so zero hero content is cropped
 * or stretched, and falls back to the existing interactive mockups for the
 * four preserved founder/concept records.
 */
export function ProjectVisual({
  project,
  sizes = "(max-width: 1024px) 100vw, 55vw",
  priority = false,
  showChrome = false,
  darkFrame = false,
  className,
}: ProjectVisualProps) {
  const cover = project.media.cover;

  if (cover) {
    const hostname = getHostname(project.links.liveUrl);

    return (
      <div
        className={`relative overflow-hidden rounded-xl border ${
          darkFrame
            ? "border-canvas/12 bg-[#191917] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.65)]"
            : "border-ink/[0.08] bg-white shadow-[0_24px_55px_-28px_rgba(17,17,16,0.24)]"
        } ${className ?? ""}`}
      >
        {showChrome && (
          <div
            className={`flex items-center justify-between border-b px-3.5 py-2 ${
              darkFrame
                ? "border-canvas/10 bg-[#1F1F1D] text-canvas/55"
                : "border-border-hair/80 bg-surface/85 text-muted"
            }`}
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-2 w-2 rounded-full ${
                  darkFrame ? "bg-canvas/25" : "bg-ink/20"
                }`}
              />
              <span
                className={`h-2 w-2 rounded-full ${
                  darkFrame ? "bg-canvas/18" : "bg-ink/15"
                }`}
              />
              <span
                className={`h-2 w-2 rounded-full ${
                  darkFrame ? "bg-canvas/12" : "bg-ink/10"
                }`}
              />
            </div>
            {hostname && (
              <span className="truncate px-3 font-mono text-[10px] tracking-[0.04em]">
                {hostname}
              </span>
            )}
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] opacity-70">
              {project.clientType === "Demo Showcase" ? "DEMO" : "LIVE"}
            </span>
          </div>
        )}

        {/* Exact natural aspect-ratio box prevents cropping, stretching & CLS.
            Static 1.6% edge-bleed scale trims baked-in 2-3px dark capture lines
            found on source screenshots (e.g. dry-fruit-house, eraya-style,
            ruhil-residency-2) without altering original WebP files. */}
        <div
          className={`relative w-full overflow-hidden ${
            darkFrame ? "bg-[#191917]" : "bg-white"
          }`}
          style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="h-full w-full scale-[1.016] object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.042] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.016]"
          />
        </div>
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
          className={`flex aspect-[4/3] flex-col justify-between rounded-xl border border-border-hair bg-surface p-6 ${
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
