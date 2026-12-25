import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { isSafeHttpUrl } from "@/config/site";
import { HairlineDivider } from "./EditorialMotion";
import { MagneticButton } from "./motion/MagneticButton";
import { Reveal } from "./motion/Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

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

export function getHeroVariant(
  project: ProjectItem
): "editorial-split" | "exhibition-plate" | "studio-lab" {
  if (
    project.category === "E-Commerce" ||
    project.category === "Healthcare / E-Commerce"
  ) {
    return "editorial-split";
  }
  if (project.category === "Real Estate") {
    return "exhibition-plate";
  }
  return "studio-lab";
}

function ClassificationNotice({ project }: { project: ProjectItem }) {
  if (project.clientType === "Demo Showcase") {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg border border-accent/25 bg-accent/[0.06] px-3.5 py-2 text-[12.5px] font-medium text-accent">
        Demo Showcase — an interactive demonstration portal, not a confirmed commercial client engagement.
      </p>
    );
  }
  if (project.isConcept) {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg border border-accent/25 bg-accent/[0.06] px-3.5 py-2 text-[12.5px] font-medium text-accent">
        Concept Demo — an illustrative studio showcase, not a commercial client project.
      </p>
    );
  }
  return null;
}

/**
 * SECTION A — Case-Study Hero
 * Uses three distinct editorial compositions keyed off project category
 * while keeping consistent typography, navigation, and brand tokens.
 */
export function CaseStudyHero({ project }: { project: ProjectItem }) {
  const variant = getHeroVariant(project);
  const hasLiveUrl = isSafeHttpUrl(project.links.liveUrl);
  const hasRepoUrl = isSafeHttpUrl(project.links.repoUrl);
  const classLabel = getClassificationLabel(project);
  const liveLabel =
    project.clientType === "Demo Showcase" ? "Open Live Demo" : "Visit Live Website";

  const metaChips = (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="font-serif italic text-[28px] leading-none text-accent">
        {project.index}
      </span>
      <span className="rounded-full border border-border-hair bg-white px-3 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-soft">
        {project.category}
      </span>
      <span
        className={`rounded-full px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
          project.isConcept || project.clientType === "Demo Showcase"
            ? "bg-accent/12 text-accent"
            : "bg-ink text-canvas"
        }`}
      >
        {classLabel}
      </span>
      {project.year && (
        <span className="font-mono text-[11px] text-muted">{project.year}</span>
      )}
    </div>
  );

  const ctaGroup = (
    <div className="flex flex-wrap items-center gap-3">
      {hasLiveUrl && (
        <MagneticButton strength={0.18} maxOffset={6}>
          <a
            href={project.links.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-canvas transition-colors duration-250 hover:bg-accent"
          >
            <span>{liveLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </MagneticButton>
      )}
      {hasRepoUrl && (
        <a
          href={project.links.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border-hair bg-white px-5 py-3 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>Source Code</span>
        </a>
      )}
      <Link
        href="/#work"
        className="editorial-link py-2 text-[13px] font-semibold text-ink-soft hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All Projects</span>
      </Link>
    </div>
  );

  const mobilePreview = project.media.mobile ? (
    <div className="mx-auto w-full max-w-[260px] lg:col-span-3">
      <div className="overflow-hidden rounded-[26px] border-[4px] border-ink bg-white shadow-[0_24px_55px_-20px_rgba(17,17,16,0.3)] aspect-[9/19.5]">
        <Image
          src={project.media.mobile.src}
          alt={project.media.mobile.alt}
          width={project.media.mobile.width}
          height={project.media.mobile.height}
          sizes="260px"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  ) : null;

  if (variant === "editorial-split") {
    return (
      <section className="border-b border-border-hair bg-paper-grid py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="min-w-0 lg:col-span-5 space-y-6" distance={18} duration={0.58}>
              {metaChips}
              <h1 className="text-[clamp(2.6rem,5.4vw,4.7rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-ink">
                {project.title}
              </h1>
              <p className="text-[17px] sm:text-[18.5px] leading-[1.6] text-muted max-w-[44ch]">
                {project.subtitle}
              </p>
              <ClassificationNotice project={project} />
              <div className="grid grid-cols-2 gap-4 border-t border-border-hair pt-5 text-[13px]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    Classification
                  </p>
                  <p className="mt-1 font-semibold text-ink">{classLabel}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    Role
                  </p>
                  <p className="mt-1 font-semibold text-ink">{project.role}</p>
                </div>
              </div>
              <div className="pt-2">{ctaGroup}</div>
            </Reveal>

            <Reveal className="min-w-0 lg:col-span-7" delay={0.1} distance={22}>
              <ProjectVisual
                project={project}
                priority
                showChrome
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "exhibition-plate") {
    return (
      <section className="border-b border-border-hair bg-paper-grid py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="space-y-6" distance={16} duration={0.56}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink pb-5">
              {metaChips}
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                {project.deploymentNote}
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:items-end pt-2">
              <div className="min-w-0 lg:col-span-8">
                <h1 className="text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-ink">
                  {project.title}
                </h1>
              </div>
              <div className="min-w-0 lg:col-span-4 lg:pb-1 space-y-4">
                <p className="text-[16.5px] leading-[1.6] text-muted">
                  {project.subtitle}
                </p>
                {ctaGroup}
              </div>
            </div>

            <ClassificationNotice project={project} />
          </Reveal>

          {/* Dark Exhibition Plate Showcase */}
          <Reveal className="mt-12" delay={0.12} distance={24}>
            <div className="rounded-2xl border border-border-dark bg-ink bg-dark-grid p-4 sm:p-8 lg:p-10 shadow-[0_38px_86px_-36px_rgba(17,17,16,0.52)]">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/45">
                <span>Exhibition Plate · {project.index}</span>
                <span className="text-accent-bright">{classLabel}</span>
              </div>
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className={mobilePreview ? "lg:col-span-9" : "lg:col-span-12"}>
                  <ProjectVisual
                    project={project}
                    priority
                    showChrome
                    darkFrame
                    sizes="(max-width: 1024px) 100vw, 1180px"
                  />
                </div>
                {mobilePreview}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  // Default: "studio-lab" (Founder Projects & Concept Demo)
  return (
    <section className="border-b border-border-hair bg-paper-grid py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal distance={16} duration={0.55}>
          <div className="mb-6">{metaChips}</div>
          <h1 className="max-w-4xl text-[clamp(2.3rem,5.2vw,4.5rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-ink">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] sm:text-[19px] leading-[1.6] text-muted">
            {project.subtitle}
          </p>
          <div className="mt-5">
            <ClassificationNotice project={project} />
          </div>

          <div className="mt-10 grid gap-6 border-t border-border-hair pt-7 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                Classification
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold text-ink">
                {classLabel}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                Role
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold text-ink">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                Deployment
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold text-ink">
                {project.deploymentNote}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              {ctaGroup}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.1} distance={22}>
          <ProjectVisual
            project={project}
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
          />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION C — Key Features (Layout adapts to project category)
 * Uses strictly verified highlights from `projects.ts`.
 */
export function ProjectFeatures({ project }: { project: ProjectItem }) {
  const isDarkBand =
    project.category === "E-Commerce" ||
    project.category === "Healthcare / E-Commerce";

  if (isDarkBand) {
    return (
      <section className="border-b border-border-dark bg-ink bg-dark-grid py-16 sm:py-24 text-canvas">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4" distance={16}>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent-bright">
                Key Features
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-canvas">
                Built around the{" "}
                <span className="font-serif italic font-normal text-accent-bright">
                  shopping journey
                </span>
                .
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.68] text-canvas/65">
                Core capabilities verified directly on the live experience.
              </p>
            </Reveal>

            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.highlights.map((feature, idx) => (
                  <Reveal
                    key={feature}
                    delay={Math.min(idx * 0.045, 0.28)}
                    distance={14}
                  >
                    <div className="flex h-full items-start gap-4 rounded-xl border border-border-dark bg-[#181816] p-5 transition-[border-color,transform] duration-250 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-accent-bright/45">
                      <span className="font-serif italic text-[26px] leading-none text-accent-bright shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="pt-1 text-[15px] leading-[1.55] text-canvas/88">
                        {feature.replace(/\.$/, "")}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Light architectural hairline ledger (Real Estate, Founder, Concept)
  return (
    <section className="border-b border-border-hair bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4" distance={16}>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
              {project.stack.length > 0
                ? "Capabilities & Architecture"
                : "Key Features"}
            </p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              {project.category === "Real Estate"
                ? "Structured for property discovery & enquiry."
                : "Verified capabilities & highlights."}
            </h2>
          </Reveal>

          <div className="lg:col-span-8">
            <HairlineDivider />
            {project.highlights.map((item, idx) => (
              <div key={item}>
                <Reveal
                  delay={Math.min(idx * 0.04, 0.24)}
                  distance={12}
                  className="group grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline transition-colors duration-200 hover:bg-canvas/55 px-2 -mx-2 rounded-lg"
                >
                  <span className="font-serif italic text-[24px] leading-none text-accent transition-transform duration-200 group-hover:translate-x-1 sm:col-span-2">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[16px] leading-[1.6] text-ink-soft sm:col-span-10">
                    {item}
                  </p>
                </Reveal>
                <HairlineDivider delay={Math.min(idx * 0.03, 0.18)} />
              </div>
            ))}

            {project.deliverables && project.deliverables.length > 0 && (
              <div className="mt-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-3">
                  Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border-hair bg-canvas px-3.5 py-1.5 text-[12.5px] font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION D — Visual Direction (Rendered only when verified notes exist)
 * Describes observed presentation characteristics without claiming
 * unverified ownership of every client brand identity.
 */
export function ProjectVisualDirection({ project }: { project: ProjectItem }) {
  if (!project.visualIdentity || project.visualIdentity.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-border-hair bg-canvas py-16 sm:py-22">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4" distance={14}>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
              Visual Direction
            </p>
            <h2 className="mt-2.5 text-[24px] sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
              Observed design cues &amp; tone.
            </h2>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {project.visualIdentity.map((cue, idx) => (
                <Reveal
                  key={cue}
                  delay={idx * 0.06}
                  distance={14}
                  className="rounded-2xl border border-border-hair bg-surface/75 p-5"
                >
                  <span className="font-mono text-[10.5px] text-accent">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 text-[15px] font-semibold leading-[1.45] text-ink">
                    {cue}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getCtaCopy(project: ProjectItem): { headingLead: string; headingAccent: string; body: string } {
  if (project.clientType === "Demo Showcase" || project.isConcept) {
    return {
      headingLead: "Want something tailored to ",
      headingAccent: "your actual business",
      body: "Use this showcase as a starting direction and tell us what your website needs to accomplish.",
    };
  }
  switch (project.category) {
    case "Real Estate":
      return {
        headingLead: "Planning a property or ",
        headingAccent: "plotting website",
        body: "Explore the live website directly, or message us to plan property discovery, galleries, and enquiry flows for your project.",
      };
    case "E-Commerce":
      return {
        headingLead: "Launching or upgrading an ",
        headingAccent: "online storefront",
        body: "Explore the live store directly, or message us to discuss mobile-first product discovery and enquiry-ready shopping flows.",
      };
    case "Healthcare / E-Commerce":
      return {
        headingLead: "Need a clear, trust-first ",
        headingAccent: "healthcare website",
        body: "Browse the live website directly, or reach out to structure services, product navigation, and direct support cleanly.",
      };
    default:
      return {
        headingLead: "Need a custom build or ",
        headingAccent: "web application",
        body: "Reach out directly to discuss architecture, scope, and a clean delivery plan for your next project.",
      };
  }
}

/**
 * SECTION G — Closing Project CTA
 */
export function ProjectCTA({
  project,
  whatsappUrl,
}: {
  project: ProjectItem;
  whatsappUrl: string | null;
}) {
  const hasLiveUrl = isSafeHttpUrl(project.links.liveUrl);
  const liveLabel =
    project.clientType === "Demo Showcase" ? "Open Live Demo" : "Visit Live Website";
  const ctaCopy = getCtaCopy(project);

  return (
    <section className="border-b border-border-hair bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal className="rounded-2xl border border-border-hair bg-surface p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-3">
                Explore {project.title}
              </p>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
                {ctaCopy.headingLead}
                <span className="font-serif italic font-normal text-accent">
                  {ctaCopy.headingAccent}
                </span>
                ?
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.66] text-muted">
                {ctaCopy.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasLiveUrl && (
                <a
                  href={project.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-canvas transition-[background-color,transform] hover:bg-accent active:scale-[0.97]"
                >
                  <span>{liveLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {whatsappUrl && (
                <TrackedWhatsappLink
                  href={whatsappUrl}
                  placement="case-study"
                  service={project.category}
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-[14px] font-semibold text-white transition-[background-color,transform] hover:bg-whatsapp-hover active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Discuss Similar</span>
                </TrackedWhatsappLink>
              )}
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-3.5 text-[13.5px] font-semibold text-ink transition-[border-color,transform] hover:border-ink active:scale-[0.97]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION H — Previous / Next Project Navigation with real project thumbnail
 */
export function NextProjectNavigation({
  nextProject,
  prevProject,
}: {
  nextProject: ProjectItem;
  prevProject?: ProjectItem;
}) {
  const classLabel = getClassificationLabel(nextProject);

  return (
    <section className="border-b border-border-dark bg-ink bg-dark-grid py-16 sm:py-24 text-canvas">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal distance={18}>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-accent-bright">
              Next Project · {nextProject.index}
            </span>
            <div className="flex flex-wrap items-center gap-5">
              {prevProject && prevProject.slug !== nextProject.slug && (
                <Link
                  href={`/work/${prevProject.slug}`}
                  className="group/prev inline-flex items-center gap-1.5 text-canvas/65 transition-colors hover:text-accent-bright"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover/prev:-translate-x-0.5" />
                  <span>Prev: {prevProject.title}</span>
                </Link>
              )}
              <span className="hidden sm:inline text-canvas/45">
                {nextProject.category} · {classLabel}
              </span>
            </div>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            data-cursor="NEXT"
            className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2rem,4.8vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-canvas transition-colors duration-250 group-hover:text-accent-bright">
                {nextProject.title}
              </h2>
              <p className="mt-3 max-w-xl text-[15.5px] leading-[1.6] text-canvas/65">
                {nextProject.subtitle}
              </p>
              <span className="mt-7 inline-flex items-center gap-2.5 text-[14px] font-semibold text-canvas group-hover:text-accent-bright transition-colors">
                <span>View Case Study</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-dark bg-[#1A1917] transition-[background-color,border-color,transform] duration-300 group-hover:border-accent-bright group-hover:bg-accent-bright group-hover:text-canvas group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </span>
            </div>

            <div className="lg:col-span-5">
              {nextProject.media.cover ? (
                <div
                  className="relative overflow-hidden rounded-xl border border-canvas/12 bg-[#191917]"
                  style={{
                    aspectRatio: `${nextProject.media.cover.width} / ${nextProject.media.cover.height}`,
                  }}
                >
                  <Image
                    src={nextProject.media.cover.src}
                    alt={nextProject.media.cover.alt}
                    width={nextProject.media.cover.width}
                    height={nextProject.media.cover.height}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    loading="lazy"
                    className="h-full w-full scale-[1.016] object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.042] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.016]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] flex-col justify-between rounded-xl border border-border-dark bg-[#191917] p-6 transition-colors duration-300 group-hover:border-accent-bright/50">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent-bright">
                    {nextProject.category}
                  </span>
                  <span className="font-serif italic text-[42px] leading-none text-canvas/90">
                    {nextProject.index}
                  </span>
                </div>
              )}
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
