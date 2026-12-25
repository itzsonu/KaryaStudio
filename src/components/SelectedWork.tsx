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
  getProjectBySlug,
  projects,
  type ProjectItem,
} from "@/data/projects";
import { buildWhatsappUrl, isSafeHttpUrl } from "@/config/site";
import { handleRovingTabKeyDown, makeTabId } from "@/lib/tabNavigation";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { STUDIO_EASE, STUDIO_SPRING } from "./motion/MotionProvider";
import { Reveal } from "./motion/Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

type GalleryFilter =
  | "All Projects"
  | "E-Commerce"
  | "Real Estate"
  | "Healthcare"
  | "Founder Projects"
  | "Demos";

const GALLERY_FILTERS: ReadonlyArray<GalleryFilter> = [
  "All Projects",
  "E-Commerce",
  "Real Estate",
  "Healthcare",
  "Founder Projects",
  "Demos",
];

function matchesFilter(project: ProjectItem, filter: GalleryFilter): boolean {
  switch (filter) {
    case "All Projects":
      return true;
    case "E-Commerce":
      return project.category === "E-Commerce";
    case "Real Estate":
      return project.category === "Real Estate";
    case "Healthcare":
      return project.category === "Healthcare / E-Commerce";
    case "Founder Projects":
      return project.clientType === "Founder Project";
    case "Demos":
      return (
        project.clientType === "Demo Showcase" ||
        project.clientType === "Concept Demo"
      );
  }
}

function getClassificationLabel(project: ProjectItem): string {
  switch (project.clientType) {
    case "Team-Developed":
      return "Team Project";
    case "Founder Project":
      return "Founder Project";
    case "Demo Showcase":
      return "Demo Showcase";
    case "Concept Demo":
      return "Concept Demo";
    default:
      return project.statusLabel;
  }
}

interface CardActionProps {
  project: ProjectItem;
  onQuickView: (project: ProjectItem, trigger: HTMLButtonElement) => void;
  dark?: boolean;
  compact?: boolean;
}

function ProjectActions({
  project,
  onQuickView,
  dark = false,
  compact = false,
}: CardActionProps) {
  const hasLiveUrl = isSafeHttpUrl(project.links.liveUrl);
  const caseStudyHref = `/work/${project.slug}`;

  return (
    <div className={`flex flex-wrap items-center ${compact ? "gap-3.5" : "gap-4"}`}>
      <Link
        href={caseStudyHref}
        data-cursor="OPEN"
        className={`group/cta inline-flex items-center gap-2 rounded-full font-semibold transition-[background-color,color,transform] duration-250 active:scale-[0.97] ${
          compact ? "px-4.5 py-2 text-[12.5px]" : "px-6 py-3 text-[13.5px]"
        } ${
          dark
            ? "bg-canvas text-ink hover:bg-accent-bright hover:text-canvas"
            : "bg-ink text-canvas hover:bg-accent"
        }`}
      >
        <span>View Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
      </Link>

      {hasLiveUrl && (
        <a
          href={project.links.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`editorial-link text-[13px] font-semibold transition-colors ${
            dark
              ? "text-canvas/90 hover:text-accent-bright"
              : "text-ink hover:text-accent"
          }`}
        >
          <span>{project.clientType === "Demo Showcase" ? "Open Demo" : "Visit Website"}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}

      <button
        type="button"
        onClick={(e) => onQuickView(project, e.currentTarget)}
        className={`text-[12.5px] font-medium underline underline-offset-4 transition-colors duration-200 cursor-pointer ${
          dark
            ? "text-canvas/65 decoration-canvas/25 hover:text-canvas hover:decoration-canvas"
            : "text-muted decoration-border-hair hover:text-ink hover:decoration-ink"
        }`}
      >
        Quick View
      </button>
    </div>
  );
}

function ProjectMetaRow({
  project,
  dark = false,
}: {
  project: ProjectItem;
  dark?: boolean;
}) {
  const classLabel = getClassificationLabel(project);
  const isSpecialBadge =
    project.clientType === "Demo Showcase" ||
    project.clientType === "Concept Demo";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span
        className={`font-serif italic text-[26px] sm:text-[28px] leading-none ${
          dark ? "text-accent-bright" : "text-accent"
        }`}
      >
        {project.index}
      </span>
      <span
        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] border ${
          dark
            ? "border-canvas/15 bg-canvas/5 text-canvas/80"
            : "border-border-hair bg-white text-ink-soft"
        }`}
      >
        {project.category}
      </span>
      <span
        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
          isSpecialBadge
            ? dark
              ? "bg-accent-bright/20 text-accent-bright"
              : "bg-accent/12 text-accent"
            : dark
            ? "text-canvas/60 border border-canvas/15"
            : "text-muted border border-border-hair/90 bg-surface/70"
        }`}
      >
        {classLabel}
      </span>
    </div>
  );
}

interface GalleryCardProps {
  project: ProjectItem;
  onQuickView: (project: ProjectItem, trigger: HTMLButtonElement) => void;
  sizes: string;
  className?: string;
  showChrome?: boolean;
  surfaceTone?: "canvas" | "white" | "dashed";
  delay?: number;
}

function EditorialProjectCard({
  project,
  onQuickView,
  sizes,
  className,
  showChrome = true,
  surfaceTone = "canvas",
  delay = 0,
}: GalleryCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const caseStudyHref = `/work/${project.slug}`;

  const surfaceClass =
    surfaceTone === "white"
      ? "border border-border-hair bg-white hover:border-ink/30"
      : surfaceTone === "dashed"
      ? "border border-dashed border-ink/30 bg-canvas hover:border-accent"
      : "border border-border-hair bg-canvas hover:border-ink/30";

  return (
    <m.article
      data-cursor="VIEW"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.56, delay, ease: STUDIO_EASE }}
      className={`group flex flex-col justify-between rounded-2xl p-5 sm:p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_28px_64px_-34px_rgba(17,17,16,0.28)] ${surfaceClass} ${
        className ?? ""
      }`}
    >
      <div>
        <Link
          href={caseStudyHref}
          aria-label={`Open ${project.title} case study`}
          className="block mb-6 focus-visible:outline-accent rounded-xl"
        >
          <ProjectVisual
            project={project}
            sizes={sizes}
            showChrome={showChrome}
          />
        </Link>

        <ProjectMetaRow project={project} />

        <h3 className="mt-3.5 text-[24px] sm:text-[29px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
          <Link
            href={caseStudyHref}
            data-cursor="OPEN"
            className="transition-colors duration-200 hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-[14.5px] leading-[1.64] text-muted max-w-[54ch]">
          {project.summary}
        </p>

        {project.highlights.length > 0 && (
          <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-soft/75">
            {project.highlights
              .slice(0, 3)
              .map((h) => h.replace(/\.$/, ""))
              .join("  ·  ")}
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-border-hair pt-5">
        <ProjectActions
          project={project}
          onQuickView={onQuickView}
          compact
        />
      </div>
    </m.article>
  );
}

export function SelectedWork() {
  const [activeFilter, setActiveFilter] =
    useState<GalleryFilter>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const modalRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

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

  // Verified project lookups from the single source of truth (`src/data/projects.ts`)
  const eraya = getProjectBySlug("eraya-style");
  const ruhil = getProjectBySlug("ruhil-residency-2");
  const dryFruit = getProjectBySlug("dry-fruit-house");
  const realty24 = getProjectBySlug("24-realty");
  const esmart = getProjectBySlug("esmart-healthcare");
  const kjs = getProjectBySlug("kjs-township");
  const demoprop = getProjectBySlug("demoprop");
  const freelancechain = getProjectBySlug("freelancechain");
  const interactivePortfolio = getProjectBySlug("interactive-portfolio");
  const questionPaperHub = getProjectBySlug("question-paper-hub");
  const kofiConcept = getProjectBySlug("kofi-hearth-concept");

  const filteredProjects = projects.filter((p) =>
    matchesFilter(p, activeFilter)
  );

  const teamCount = projects.filter(
    (p) => p.clientType === "Team-Developed"
  ).length;
  const founderCount = projects.filter(
    (p) => p.clientType === "Founder Project"
  ).length;
  const demoCount = projects.filter(
    (p) =>
      p.clientType === "Demo Showcase" || p.clientType === "Concept Demo"
  ).length;

  return (
    <section
      id="work"
      className="border-b border-border-hair bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* A. Bold Editorial Section Introduction */}
        <Reveal className="mb-12 flex flex-col gap-8 border-b border-ink pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.14em]">
              <span className="text-accent">02 / Selected Work</span>
              <span aria-hidden="true" className="h-3 w-px bg-border-hair" />
              <span className="text-muted">
                {projects.length} Projects ({teamCount} Team · {founderCount}{" "}
                Founder · {demoCount} Demos)
              </span>
            </div>
            <h2 className="text-[clamp(2.5rem,5.6vw,5.1rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
              Selected work.{" "}
              <span className="block font-serif italic font-normal text-accent mt-1">
                Digital experiences crafted for ambitious ideas.
              </span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.68] text-muted">
              A curated showcase of live websites built by our team across
              e-commerce, real estate, and healthcare—paired with founder-led
              engineering builds and interactive demos.
            </p>
          </div>
        </Reveal>

        {/* E. Clean Non-Redundant Filter Bar */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              const count = projects.filter((p) =>
                matchesFilter(p, filter)
              ).length;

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
                      GALLERY_FILTERS,
                      filter,
                      setActiveFilter,
                      "work-filter"
                    )
                  }
                  className={`relative inline-flex items-baseline gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "text-canvas"
                      : "border border-border-hair bg-canvas/85 text-ink-soft hover:border-ink/40"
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
                  <span
                    className={`relative z-10 font-mono text-[10px] ${
                      isSelected ? "text-accent-bright" : "text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabpanel wrapping either the full curated editorial gallery or filtered view */}
        <div
          id="selected-work-panel"
          role="tabpanel"
          aria-labelledby={makeTabId("work-filter", activeFilter)}
        >
          <AnimatePresence mode="wait">
            {activeFilter === "All Projects" ? (
              <m.div
                key="curated-all"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: STUDIO_EASE }}
                className="space-y-16 sm:space-y-24"
              >
                {/* B. PRIMARY EDITORIAL FLAGSHIP — ERAYA STYLE */}
                {eraya && (
                  <m.article
                    data-cursor="VIEW"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.65, ease: STUDIO_EASE }}
                    className="group overflow-hidden rounded-2xl border border-border-dark bg-ink bg-dark-grid p-6 sm:p-10 lg:p-12 text-canvas shadow-[0_38px_90px_-38px_rgba(17,17,16,0.58)]"
                  >
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-dark pb-4 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                      <span className="text-accent-bright">
                        Featured Flagship · Team Project
                      </span>
                      <span className="text-canvas/45">
                        {eraya.category} · Live Website
                      </span>
                    </div>

                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-7">
                        <Link
                          href={`/work/${eraya.slug}`}
                          aria-label={`Open ${eraya.title} case study`}
                          className="block rounded-xl focus-visible:outline-accent-bright"
                        >
                          <ProjectVisual
                            project={eraya}
                            sizes="(max-width: 1024px) 100vw, 56vw"
                            showChrome
                            darkFrame
                          />
                        </Link>
                      </div>

                      <div className="lg:col-span-5">
                        <span className="font-serif italic text-[52px] sm:text-[64px] leading-[0.88] text-accent-bright block">
                          {eraya.index}
                        </span>
                        <h3 className="mt-4 text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-canvas">
                          <Link
                            href={`/work/${eraya.slug}`}
                            data-cursor="OPEN"
                            className="transition-colors duration-200 hover:text-accent-bright"
                          >
                            {eraya.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-[15px] font-medium text-canvas/80">
                          {eraya.subtitle}
                        </p>
                        <p className="mt-4 text-[15px] leading-[1.68] text-canvas/68">
                          {eraya.summary}
                        </p>

                        {eraya.visualIdentity && (
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {eraya.visualIdentity.map((note) => (
                              <span
                                key={note}
                                className="rounded-md border border-border-dark bg-[#1A1917] px-2.5 py-1 font-mono text-[10px] text-canvas/70"
                              >
                                {note}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-8 border-t border-border-dark pt-6">
                          <ProjectActions
                            project={eraya}
                            onQuickView={openProjectModal}
                            dark
                          />
                        </div>
                      </div>
                    </div>
                  </m.article>
                )}

                {/* C. TEAM-DEVELOPED COMMERCIAL SHOWCASE (02–06) */}
                <div className="space-y-10 sm:space-y-14">
                  <div className="flex flex-col gap-2 border-b border-border-hair pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        Commercial Builds
                      </p>
                      <h3 className="mt-1.5 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink">
                        Team-developed client websites
                      </h3>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      02 — 06 · Live Deployments
                    </p>
                  </div>

                  {/* Asymmetric Pair A: Wide Ruhil Residency (7) + Offset Tall Dry Fruit House (5) */}
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                    {ruhil && (
                      <EditorialProjectCard
                        project={ruhil}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        surfaceTone="canvas"
                        className="lg:col-span-7"
                      />
                    )}
                    {dryFruit && (
                      <EditorialProjectCard
                        project={dryFruit}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        surfaceTone="white"
                        delay={0.07}
                        className="lg:col-span-5 lg:mt-14"
                      />
                    )}
                  </div>

                  {/* Asymmetric Pair B (Reversed Emphasis): eSmart (5) + Wide 24 Realty (7) */}
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                    {esmart && (
                      <EditorialProjectCard
                        project={esmart}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        surfaceTone="white"
                        className="lg:col-span-5 lg:mt-12 order-2 lg:order-1"
                      />
                    )}
                    {realty24 && (
                      <EditorialProjectCard
                        project={realty24}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        surfaceTone="canvas"
                        delay={0.07}
                        className="lg:col-span-7 order-1 lg:order-2"
                      />
                    )}
                  </div>

                  {/* Wide Alternating Horizontal Spotlight: KJ's Township */}
                  {kjs && (
                    <m.article
                      data-cursor="VIEW"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.58, ease: STUDIO_EASE }}
                      className="group rounded-2xl border border-border-hair bg-canvas p-6 sm:p-9 lg:p-11 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-ink/30 hover:shadow-[0_28px_64px_-34px_rgba(17,17,16,0.25)]"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5 order-2 lg:order-1">
                          <ProjectMetaRow project={kjs} />
                          <h3 className="mt-4 text-[26px] sm:text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                            <Link
                              href={`/work/${kjs.slug}`}
                              data-cursor="OPEN"
                              className="transition-colors duration-200 hover:text-accent"
                            >
                              {kjs.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[14.5px] font-medium text-ink-soft">
                            {kjs.subtitle}
                          </p>
                          <p className="mt-3.5 text-[14.5px] leading-[1.68] text-muted">
                            {kjs.summary}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {kjs.highlights.slice(0, 4).map((h) => (
                              <span
                                key={h}
                                className="rounded-md border border-border-hair bg-surface/80 px-2.5 py-1 font-mono text-[10px] text-ink-soft"
                              >
                                {h.replace(/\.$/, "")}
                              </span>
                            ))}
                          </div>
                          <div className="mt-7 border-t border-border-hair pt-5">
                            <ProjectActions
                              project={kjs}
                              onQuickView={openProjectModal}
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-7 order-1 lg:order-2">
                          <Link
                            href={`/work/${kjs.slug}`}
                            aria-label={`Open ${kjs.title} case study`}
                            className="block rounded-xl focus-visible:outline-accent"
                          >
                            <ProjectVisual
                              project={kjs}
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              showChrome
                            />
                          </Link>
                        </div>
                      </div>
                    </m.article>
                  )}

                  {/* Interactive Portal Demo Showcase: DemoProp (Clearly separated label) */}
                  {demoprop && (
                    <m.article
                      data-cursor="VIEW"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.58, ease: STUDIO_EASE }}
                      className="group rounded-2xl border border-dashed border-ink/28 bg-white/85 p-6 sm:p-9 lg:p-10 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-accent/70 hover:shadow-[0_24px_56px_-34px_rgba(17,17,16,0.22)]"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-7">
                          <Link
                            href={`/work/${demoprop.slug}`}
                            aria-label={`Open ${demoprop.title} case study`}
                            className="block rounded-xl focus-visible:outline-accent"
                          >
                            <ProjectVisual
                              project={demoprop}
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              showChrome
                            />
                          </Link>
                        </div>

                        <div className="lg:col-span-5">
                          <ProjectMetaRow project={demoprop} />
                          <h3 className="mt-4 text-[26px] sm:text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                            <Link
                              href={`/work/${demoprop.slug}`}
                              data-cursor="OPEN"
                              className="transition-colors duration-200 hover:text-accent"
                            >
                              {demoprop.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[14.5px] font-medium text-ink-soft">
                            {demoprop.subtitle}
                          </p>
                          <p className="mt-3.5 text-[14.5px] leading-[1.68] text-muted">
                            {demoprop.summary}
                          </p>
                          <p className="mt-4 rounded-lg border border-accent/20 bg-accent/[0.06] px-3 py-2 text-[12px] text-accent">
                            Interactive client-showcase demonstration — not a confirmed commercial client engagement.
                          </p>
                          <div className="mt-7 border-t border-border-hair pt-5">
                            <ProjectActions
                              project={demoprop}
                              onQuickView={openProjectModal}
                            />
                          </div>
                        </div>
                      </div>
                    </m.article>
                  )}
                </div>

                {/* D. FOUNDER-LED ENGINEERING & CONCEPT WORK (08–11) */}
                <div className="space-y-8 sm:space-y-10 pt-2">
                  <div className="flex flex-col gap-2 border-b border-border-hair pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        Engineering &amp; Studio Labs
                      </p>
                      <h3 className="mt-1.5 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink">
                        Founder-led builds &amp; concept showcase
                      </h3>
                    </div>
                    <p className="max-w-[340px] text-[13px] leading-[1.55] text-muted sm:text-right">
                      Distinguished from team commercial projects for full transparency.
                    </p>
                  </div>

                  {/* Secondary Highlight: FreelanceChain (Full-stack Founder Project) */}
                  {freelancechain && (
                    <m.article
                      data-cursor="VIEW"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.56, ease: STUDIO_EASE }}
                      className="group rounded-2xl border border-border-hair bg-canvas p-6 sm:p-9 lg:p-10 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-ink/30 hover:shadow-[0_24px_56px_-34px_rgba(17,17,16,0.22)]"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-5">
                          <ProjectMetaRow project={freelancechain} />
                          <h3 className="mt-4 text-[25px] sm:text-[31px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
                            <Link
                              href={`/work/${freelancechain.slug}`}
                              data-cursor="OPEN"
                              className="transition-colors duration-200 hover:text-accent"
                            >
                              {freelancechain.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[14px] font-medium text-ink-soft">
                            {freelancechain.subtitle}
                          </p>
                          <p className="mt-3 text-[14px] leading-[1.66] text-muted">
                            {freelancechain.summary}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {freelancechain.stack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-border-hair bg-surface/80 px-2.5 py-1 font-mono text-[10px] text-ink-soft"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="mt-6 border-t border-border-hair pt-5">
                            <ProjectActions
                              project={freelancechain}
                              onQuickView={openProjectModal}
                              compact
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <ProjectVisual
                            project={freelancechain}
                            sizes="(max-width: 1024px) 100vw, 55vw"
                          />
                        </div>
                      </div>
                    </m.article>
                  )}

                  {/* Asymmetric Pair: Interactive Portfolio (7) + Question Paper Hub (5) */}
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                    {interactivePortfolio && (
                      <EditorialProjectCard
                        project={interactivePortfolio}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        showChrome={false}
                        surfaceTone="canvas"
                        className="lg:col-span-7"
                      />
                    )}
                    {questionPaperHub && (
                      <EditorialProjectCard
                        project={questionPaperHub}
                        onQuickView={openProjectModal}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        showChrome={false}
                        surfaceTone="canvas"
                        delay={0.07}
                        className="lg:col-span-5"
                      />
                    )}
                  </div>

                  {/* Concept Demo Ribbon: Kofi & Hearth Roastery */}
                  {kofiConcept && (
                    <m.article
                      data-cursor="VIEW"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.52, ease: STUDIO_EASE }}
                      className="group rounded-2xl border border-dashed border-ink/25 bg-canvas/75 p-6 sm:p-8 transition-[border-color] duration-300 hover:border-accent/65"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <ProjectMetaRow project={kofiConcept} />
                          <h3 className="mt-3.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-ink">
                            <Link
                              href={`/work/${kofiConcept.slug}`}
                              data-cursor="OPEN"
                              className="transition-colors duration-200 hover:text-accent"
                            >
                              {kofiConcept.title}
                            </Link>
                          </h3>
                          <p className="mt-2.5 text-[14px] leading-[1.64] text-muted">
                            {kofiConcept.summary}
                          </p>
                          <div className="mt-6">
                            <ProjectActions
                              project={kofiConcept}
                              onQuickView={openProjectModal}
                              compact
                            />
                          </div>
                        </div>
                        <div className="lg:col-span-7">
                          <ProjectVisual
                            project={kofiConcept}
                            sizes="(max-width: 1024px) 100vw, 55vw"
                          />
                        </div>
                      </div>
                    </m.article>
                  )}
                </div>
              </m.div>
            ) : (
              /* Filtered Responsive Editorial Grid */
              <m.div
                key={`filtered-${activeFilter}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: STUDIO_EASE }}
                className={`grid grid-cols-1 gap-8 ${
                  filteredProjects.length === 1
                    ? "max-w-[820px]"
                    : "md:grid-cols-2"
                }`}
              >
                {filteredProjects.map((project, idx) => (
                  <EditorialProjectCard
                    key={project.slug}
                    project={project}
                    onQuickView={openProjectModal}
                    sizes="(max-width: 768px) 100vw, 46vw"
                    showChrome={Boolean(project.media.cover)}
                    surfaceTone={project.isConcept ? "dashed" : "canvas"}
                    delay={Math.min(idx * 0.05, 0.2)}
                  />
                ))}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Animated Project Detail Quick View Modal */}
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
              className="relative max-h-[90vh] w-full max-w-[740px] overflow-y-auto rounded-2xl border border-border-hair bg-canvas p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border-hair pb-5">
                <div>
                  <ProjectMetaRow project={selectedProject} />
                  <h3
                    id="project-modal-title"
                    className="mt-2.5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-ink"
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
                  sizes="(max-width: 768px) 92vw, 680px"
                  showChrome={Boolean(selectedProject.media.cover)}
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
                    Key Features &amp; Highlights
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

                {selectedProject.stack.length > 0 ? (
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
                ) : selectedProject.visualIdentity &&
                  selectedProject.visualIdentity.length > 0 ? (
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-2">
                      Visual Direction
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.visualIdentity.map((note) => (
                        <span
                          key={note}
                          className="rounded-md border border-border-hair bg-white px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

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
                        <span>
                          {selectedProject.clientType === "Demo Showcase"
                            ? "Open Demo"
                            : "Visit Live Site"}
                        </span>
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
