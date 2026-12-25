"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  MessageCircle,
  X,
} from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { buildWhatsappUrl, isSafeHttpUrl } from "@/config/site";
import { handleRovingTabKeyDown, makeTabId } from "@/lib/tabNavigation";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { STUDIO_EASE, STUDIO_SPRING } from "./motion/MotionProvider";
import { Reveal } from "./motion/Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const modalRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useFocusTrap({
    isOpen: Boolean(selectedProject),
    containerRef: modalRef,
    onClose: closeModal,
    returnFocusRef: lastTriggerRef,
  });

  const openProjectModal = (
    project: ProjectItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  let standardIndex = 0;

  return (
    <section
      id="work"
      className="border-b border-border-hair bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Bold Editorial Gallery Header & Filters */}
        <Reveal className="mb-14 flex flex-col gap-8 border-b border-ink pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
              02 / Selected Work
            </p>
            <h2 className="text-[clamp(2.4rem,5.2vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-ink">
              Real engineering,{" "}
              <span className="font-serif italic font-normal text-accent">
                honestly
              </span>{" "}
              presented.
            </h2>
            <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.68] text-muted">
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
            {projectCategories.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  id={makeTabId("work-filter", filter)}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="selected-work-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveFilter(filter)}
                  onKeyDown={(e) =>
                    handleRovingTabKeyDown(
                      e,
                      projectCategories,
                      filter,
                      setActiveFilter,
                      "work-filter"
                    )
                  }
                  className={`relative rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "text-canvas"
                      : "border border-border-hair bg-canvas/80 text-ink-soft hover:border-ink/40"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="work-filter-pill"
                      transition={STUDIO_SPRING}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* High-Contrast Asymmetric Gallery Showcase */}
        <div
          id="selected-work-panel"
          role="tabpanel"
          aria-labelledby={makeTabId("work-filter", activeFilter)}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isFullWidth =
                activeFilter !== "All" ||
                project.featured ||
                project.isConcept;

              const isOffsetRight =
                !isFullWidth && activeFilter === "All" && standardIndex++ % 2 === 1;

              const colSpan = isFullWidth ? "lg:col-span-12" : "lg:col-span-6";
              const hasLiveUrl = isSafeHttpUrl(project.links.liveUrl);
              const caseStudyHref = `/work/${project.slug}`;

              const isDarkFeatured = project.featured && !project.isConcept;

              return (
                <m.article
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  data-cursor="VIEW"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 20, scale: 0.99 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, y: -10, scale: 0.985 }
                  }
                  transition={{
                    duration: 0.44,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.16),
                    ease: STUDIO_EASE,
                    layout: { duration: 0.44, ease: STUDIO_EASE },
                  }}
                  className={`group rounded-2xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 ${colSpan} ${
                    isOffsetRight ? "lg:mt-16" : ""
                  } ${
                    isDarkFeatured
                      ? "border border-border-dark bg-ink bg-dark-grid p-6 sm:p-10 lg:p-12 text-canvas shadow-[0_38px_80px_-38px_rgba(17,17,16,0.58)]"
                      : project.isConcept
                      ? "border border-dashed border-ink/30 bg-canvas p-6 sm:p-10 hover:border-accent"
                      : "border border-border-hair bg-canvas p-6 sm:p-8 hover:border-ink/35 hover:shadow-[0_28px_64px_-34px_rgba(17,17,16,0.28)]"
                  }`}
                >
                  {isFullWidth ? (
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-5">
                        <div className="flex flex-wrap items-center gap-2.5 mb-5">
                          <span
                            className={`font-serif italic text-[28px] leading-none ${
                              isDarkFeatured ? "text-accent-bright" : "text-accent"
                            }`}
                          >
                            {project.index}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] border ${
                              isDarkFeatured
                                ? "border-border-dark bg-[#1A1917] text-canvas/80"
                                : "border-border-hair bg-white text-ink-soft"
                            }`}
                          >
                            {project.category}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
                              project.isConcept
                                ? "bg-accent/12 text-accent"
                                : isDarkFeatured
                                ? "bg-accent-bright text-ink"
                                : "bg-ink text-canvas"
                            }`}
                          >
                            {project.statusLabel}
                          </span>
                          {project.year && (
                            <span
                              className={`font-mono text-[10.5px] ${
                                isDarkFeatured ? "text-canvas/55" : "text-muted"
                              }`}
                            >
                              {project.year}
                            </span>
                          )}
                        </div>

                        <h3
                          className={`text-[28px] sm:text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] ${
                            isDarkFeatured ? "text-canvas" : "text-ink"
                          }`}
                        >
                          <Link
                            href={caseStudyHref}
                            className={`transition-colors duration-200 ${
                              isDarkFeatured
                                ? "hover:text-accent-bright"
                                : "hover:text-accent"
                            }`}
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p
                          className={`mt-2 text-[15px] font-medium ${
                            isDarkFeatured ? "text-canvas/80" : "text-ink-soft"
                          }`}
                        >
                          {project.subtitle}
                        </p>
                        <p
                          className={`mt-4 text-[14.5px] leading-[1.68] ${
                            isDarkFeatured ? "text-canvas/65" : "text-muted"
                          }`}
                        >
                          {project.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] ${
                                isDarkFeatured
                                  ? "border-border-dark bg-[#1A1917] text-canvas/75"
                                  : "border-border-hair bg-surface/80 text-ink-soft"
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-4">
                          <Link
                            href={caseStudyHref}
                            data-cursor="OPEN"
                            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-colors duration-250 ${
                              isDarkFeatured
                                ? "bg-canvas text-ink hover:bg-accent-bright hover:text-canvas"
                                : "bg-ink text-canvas hover:bg-accent"
                            }`}
                          >
                            <span>View Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>

                          <button
                            type="button"
                            onClick={(e) =>
                              openProjectModal(project, e.currentTarget)
                            }
                            className={`text-[13px] font-semibold underline underline-offset-4 transition-colors duration-200 cursor-pointer ${
                              isDarkFeatured
                                ? "text-canvas/80 decoration-canvas/30 hover:text-accent-bright hover:decoration-accent-bright"
                                : "text-ink-soft decoration-border-hair hover:text-accent hover:decoration-accent"
                            }`}
                          >
                            Quick View
                          </button>

                          {hasLiveUrl && (
                            <a
                              href={project.links.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`editorial-link text-[13px] font-semibold ${
                                isDarkFeatured
                                  ? "text-canvas hover:text-accent-bright"
                                  : "text-ink hover:text-accent"
                              }`}
                            >
                              <span>Live Site</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="lg:col-span-7">
                        <ProjectVisual
                          project={project}
                          sizes="(max-width: 1024px) 100vw, 55vw"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-7 overflow-hidden rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                          <ProjectVisual
                            project={project}
                            sizes="(max-width: 1024px) 100vw, 46vw"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="font-serif italic text-[26px] leading-none text-accent">
                            {project.index}
                          </span>
                          <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
                            {project.category}
                          </span>
                          <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-canvas">
                            {project.statusLabel}
                          </span>
                          {project.year && (
                            <span className="font-mono text-[10.5px] text-muted">
                              {project.year}
                            </span>
                          )}
                        </div>

                        <h3 className="text-[24px] sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
                          <Link
                            href={caseStudyHref}
                            data-cursor="OPEN"
                            className="transition-colors duration-200 hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.64] text-muted">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-7 border-t border-border-hair pt-5">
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
                          <div className="flex flex-wrap items-center gap-4">
                            <Link
                              href={caseStudyHref}
                              data-cursor="OPEN"
                              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink transition-colors hover:text-accent"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={(e) =>
                                openProjectModal(project, e.currentTarget)
                              }
                              className="text-[12.5px] font-medium text-muted underline decoration-border-hair underline-offset-4 transition-colors hover:text-ink cursor-pointer"
                            >
                              Quick View
                            </button>
                          </div>
                          <span className="font-mono text-[10.5px] text-muted">
                            {project.deploymentNote}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </m.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Animated Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <m.div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/72 p-4 backdrop-blur-xs focus:outline-none"
            onClick={closeModal}
          >
            <m.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: 12, scale: 0.985 }
              }
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              className="relative max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-2xl border border-border-hair bg-canvas p-6 sm:p-8 shadow-2xl"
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
                    {selectedProject.year && (
                      <span className="font-mono text-[10.5px] text-muted">
                        {selectedProject.year}
                      </span>
                    )}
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
                  onClick={closeModal}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-hair text-ink transition-colors hover:border-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <ProjectVisual
                  project={selectedProject}
                  sizes="(max-width: 768px) 92vw, 660px"
                />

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
                    {selectedProject.highlights.map((detail) => (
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
                    <Link
                      href={`/work/${selectedProject.slug}`}
                      onClick={closeModal}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:bg-surface"
                    >
                      <span>Full Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {isSafeHttpUrl(selectedProject.links.liveUrl) ? (
                      <a
                        href={selectedProject.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-canvas transition-colors hover:bg-accent"
                      >
                        <span>Visit Live Site</span>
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

                    {isSafeHttpUrl(selectedProject.links.repoUrl) && (
                      <a
                        href={selectedProject.links.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-hair bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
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
                          className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Discuss similar</span>
                        </TrackedWhatsappLink>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
