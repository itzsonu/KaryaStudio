"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, ExternalLink, MessageCircle, X } from "lucide-react";
import { projects, type ProjectCategory, type ProjectItem } from "@/data/content";
import { buildWhatsappUrl, isSafeHttpUrl } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";
import {
  ConceptCafeMockup,
  FreelanceChainMockup,
  InteractivePortfolioMockup,
  QuestionPaperHubMockup,
} from "./ProjectMockups";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Frontend",
  "Backend / Data",
  "Concept Demo",
];

function renderMockup(projectId: string) {
  switch (projectId) {
    case "freelancechain":
      return <FreelanceChainMockup />;
    case "interactive-portfolio":
      return <InteractivePortfolioMockup />;
    case "question-paper-hub":
      return <QuestionPaperHubMockup />;
    default:
      return <ConceptCafeMockup />;
  }
}

export function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="border-b border-border-hair bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header & Filters */}
        <div className="reveal-item mb-12 flex flex-col gap-8 border-b border-border-hair pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
              02 / Selected Work
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
              Real engineering,{" "}
              <span className="font-serif italic font-normal text-accent">
                honestly
              </span>{" "}
              presented.
            </h2>
            <p className="mt-4 max-w-[540px] text-[15.5px] leading-[1.65] text-muted">
              Explore real full-stack, frontend, and database projects built by{" "}
              <span className="font-medium text-ink">Mritunjai Kumar</span>,
              alongside a clearly labeled concept preview for local businesses.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all cursor-pointer ${
                  activeFilter === filter
                    ? "bg-ink text-canvas"
                    : "border border-border-hair bg-canvas/80 text-ink-soft hover:border-ink/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid (Editorial Flagship + Asymmetric Pair + Concept Banner) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleProjects.map((project) => {
            const isFullWidth =
              activeFilter !== "All" ||
              project.id === "freelancechain" ||
              project.id === "kofi-hearth-concept";
            const colSpan = isFullWidth
              ? "lg:col-span-12"
              : project.id === "interactive-portfolio"
              ? "lg:col-span-7"
              : "lg:col-span-5";

            const hasLiveUrl = isSafeHttpUrl(project.liveUrl);

            return (
              <article
                key={`${activeFilter}-${project.id}`}
                className={`animate-panel-slide group rounded-2xl border p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 ${colSpan} ${
                  project.isConcept
                    ? "border-dashed border-ink/25 bg-canvas/75 hover:border-accent/60"
                    : "border-border-hair bg-canvas hover:border-ink/30 hover:shadow-[0_24px_60px_-34px_rgba(17,17,16,0.28)]"
                }`}
              >
                {isFullWidth ? (
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span className="font-mono text-[11.5px] text-accent">
                          {project.index}
                        </span>
                        <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
                          {project.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
                            project.isConcept
                              ? "bg-accent/12 text-accent"
                              : "bg-ink text-canvas"
                          }`}
                        >
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="text-[26px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] font-medium text-ink-soft">
                        {project.subtitle}
                      </p>
                      <p className="mt-4 text-[14.5px] leading-[1.65] text-muted">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border-hair bg-surface/80 px-2.5 py-1 font-mono text-[10.5px] text-ink-soft"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-canvas transition-colors hover:bg-accent cursor-pointer"
                        >
                          <span>View Project Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {hasLiveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-[13px] font-semibold text-ink hover:text-accent"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-7">{renderMockup(project.id)}</div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-6">{renderMockup(project.id)}</div>

                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="font-mono text-[11.5px] text-accent">
                          {project.index}
                        </span>
                        <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
                          {project.category}
                        </span>
                        <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-canvas">
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="text-[22px] sm:text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border-hair pt-5">
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border-hair bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-ink-soft"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink transition-colors hover:text-accent cursor-pointer"
                        >
                          <span>Inspect Architecture</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-[10.5px] text-muted">
                          {project.deploymentNote}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs animate-panel-fade"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-border-hair bg-canvas p-6 sm:p-8 shadow-2xl animate-panel-slide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-hair pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-[11px] text-accent">
                    {selectedProject.index}
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink">
                    {selectedProject.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
                      selectedProject.isConcept
                        ? "bg-accent/12 text-accent"
                        : "bg-ink text-canvas"
                    }`}
                  >
                    {selectedProject.statusLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-ink"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-hair text-ink hover:border-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-2">
                  Overview
                </h4>
                <p className="text-[15px] leading-[1.65] text-ink-soft">
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-2.5">
                  Key Capabilities &amp; Architecture
                </h4>
                <ul className="space-y-2">
                  {selectedProject.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-[14px] text-ink-soft"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-2">
                  Stack &amp; Focus
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-hair bg-white px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-hair pt-5">
                <div className="text-[12.5px] text-muted">
                  <strong className="text-ink">Deployment:</strong>{" "}
                  {selectedProject.deploymentNote}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {isSafeHttpUrl(selectedProject.liveUrl) ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-canvas hover:bg-accent"
                    >
                      <span>Open Verified URL</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : selectedProject.isConcept ? (
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                      Illustrative Demo Only
                    </span>
                  ) : (
                    <span className="rounded-full border border-border-hair bg-surface px-3.5 py-1.5 font-mono text-[10.5px] text-muted">
                      Live link pending verification
                    </span>
                  )}

                  {(() => {
                    const waUrl = buildWhatsappUrl(
                      `Hello! I saw the "${selectedProject.title}" showcase on your website and would like to discuss something similar for my business.`
                    );
                    if (!waUrl) return null;
                    return (
                      <TrackedWhatsappLink
                        href={waUrl}
                        placement="work-modal"
                        service={selectedProject.category}
                        className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-whatsapp-hover"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Discuss similar project</span>
                      </TrackedWhatsappLink>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
