import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { HairlineDivider } from "@/components/EditorialMotion";
import { Footer } from "@/components/Footer";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectVisual } from "@/components/ProjectVisual";
import { TrackedWhatsappLink } from "@/components/TrackedWhatsappLink";
import {
  buildWhatsappUrl,
  isSafeHttpUrl,
  resolveConfiguredSiteUrl,
  siteConfig,
} from "@/config/site";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found — ${siteConfig.brand.name}`,
    };
  }

  const configuredSiteUrl = resolveConfiguredSiteUrl();
  const canonicalUrl = configuredSiteUrl
    ? `${configuredSiteUrl}/work/${project.slug}`
    : undefined;

  return {
    title: `${project.title} — ${siteConfig.brand.name}`,
    description: project.summary,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "article",
      title: `${project.title} — ${siteConfig.brand.name}`,
      description: project.summary,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(project.media.cover
        ? {
            images: [
              {
                url: project.media.cover.src,
                width: project.media.cover.width,
                height: project.media.cover.height,
                alt: project.media.cover.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const hasLiveUrl = isSafeHttpUrl(project.links.liveUrl);
  const hasRepoUrl = isSafeHttpUrl(project.links.repoUrl);
  const whatsappUrl = buildWhatsappUrl(
    `Hello! I read the "${project.title}" case study on ${siteConfig.brand.name} and would like to discuss a similar website project.`
  );

  return (
    <>
      {/* Focused Case-Study Header */}
      <header className="sticky top-0 z-50 border-b border-border-hair bg-canvas/94 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Back to Work</span>
              <span className="sm:hidden">Work</span>
            </Link>
            <span aria-hidden="true" className="hidden h-4 w-px bg-border-hair sm:inline-block" />
            <Link
              href="/"
              aria-label={`${siteConfig.brand.name} home`}
              className="hidden sm:inline-flex transition-opacity hover:opacity-80"
            >
              <BrandMark />
            </Link>
          </div>

          <MagneticButton strength={0.16} maxOffset={5}>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-canvas transition-colors duration-200 hover:bg-accent"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </MagneticButton>
        </div>
      </header>

      <main id="main-content" className="bg-canvas text-ink">
        {/* 1. Project Hero */}
        <section className="border-b border-border-hair bg-paper-grid py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <Reveal distance={16} duration={0.55}>
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="font-mono text-[12px] text-accent">
                  {project.index} / Case Study
                </span>
                <span className="rounded-full border border-border-hair bg-white px-3 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-soft">
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
                    project.isConcept
                      ? "bg-accent/12 text-accent"
                      : "bg-ink text-canvas"
                  }`}
                >
                  {project.statusLabel}
                </span>
                {project.year && (
                  <span className="font-mono text-[11px] text-muted">
                    {project.year}
                  </span>
                )}
              </div>

              <h1 className="max-w-4xl text-[clamp(2.25rem,5.2vw,4.5rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-ink">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[17px] sm:text-[19px] leading-[1.6] text-muted">
                {project.subtitle}
              </p>

              {/* Verified Meta Row */}
              <div className="mt-10 grid gap-6 border-t border-border-hair pt-7 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                    Type
                  </p>
                  <p className="mt-1.5 text-[14.5px] font-semibold text-ink">
                    {project.clientType}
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
                  {hasLiveUrl && (
                    <a
                      href={project.links.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-canvas transition-colors hover:bg-accent"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {hasRepoUrl && (
                    <a
                      href={project.links.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-hair bg-white px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {!hasLiveUrl && !hasRepoUrl && (
                    <span className="rounded-full border border-border-hair bg-surface px-3.5 py-2 font-mono text-[10.5px] text-muted">
                      {project.isConcept
                        ? "Illustrative demo only"
                        : "Live link pending verification"}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Hero Showcase Visual */}
            <Reveal className="mt-12" delay={0.1} distance={22}>
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div
                  className={
                    project.media.mobile ? "lg:col-span-9" : "lg:col-span-12"
                  }
                >
                  <ProjectVisual
                    project={project}
                    priority
                    sizes="(max-width: 1024px) 100vw, 1200px"
                  />
                </div>
                {project.media.mobile && (
                  <div className="lg:col-span-3 mx-auto w-full max-w-[260px]">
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
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. Overview + Conditional Challenge / Solution / Outcomes */}
        <section className="border-b border-border-hair py-16 sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
                  Project Overview
                </p>
              </div>
              <div className="lg:col-span-8 space-y-12">
                <Reveal distance={16}>
                  <p className="text-[19px] sm:text-[22px] leading-[1.58] tracking-[-0.015em] text-ink">
                    {project.summary}
                  </p>
                </Reveal>

                {project.challenge && (
                  <div>
                    <HairlineDivider />
                    <Reveal className="pt-8" distance={16}>
                      <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-3">
                        The Challenge
                      </h2>
                      <p className="text-[16px] leading-[1.72] text-muted max-w-[68ch]">
                        {project.challenge}
                      </p>
                    </Reveal>
                  </div>
                )}

                {project.solution && (
                  <div>
                    <HairlineDivider />
                    <Reveal className="pt-8" distance={16}>
                      <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-3">
                        The Solution
                      </h2>
                      <p className="text-[16px] leading-[1.72] text-muted max-w-[68ch]">
                        {project.solution}
                      </p>
                    </Reveal>
                  </div>
                )}

                {project.outcomes && project.outcomes.length > 0 && (
                  <div>
                    <HairlineDivider />
                    <Reveal className="pt-8" distance={16}>
                      <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">
                        Outcomes
                      </h2>
                      <ul className="space-y-3">
                        {project.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-3 text-[15.5px] leading-[1.65] text-ink-soft"
                          >
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Key Capabilities / Deliverables & Stack */}
        <section className="border-b border-border-hair bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7" distance={18}>
                <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">
                  Key Capabilities &amp; Architecture
                </p>
                <ul className="divide-y divide-border-hair border-t border-b border-border-hair">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-4 py-4 text-[15.5px] leading-[1.6] text-ink-soft"
                    >
                      <span className="font-mono text-[11.5px] text-accent shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.deliverables && project.deliverables.length > 0 && (
                  <div className="mt-10">
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted mb-3">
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
              </Reveal>

              <Reveal className="lg:col-span-5" delay={0.08} distance={18}>
                <div className="rounded-2xl border border-border-hair bg-canvas p-6 sm:p-8">
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-hair bg-white px-4 py-1.5 font-mono text-[12px] font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-border-hair pt-6 space-y-4">
                    {hasLiveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-canvas transition-colors hover:bg-accent"
                      >
                        <span>Open Live Website</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {whatsappUrl && (
                      <TrackedWhatsappLink
                        href={whatsappUrl}
                        placement="case-study"
                        service={project.category}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Discuss a Similar Project</span>
                      </TrackedWhatsappLink>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Conditional Gallery (only rendered when verified images exist) */}
        {project.media.gallery.length > 0 && (
          <section className="border-b border-border-hair py-16 sm:py-24">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
              <Reveal className="mb-10" distance={14}>
                <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
                  Project Gallery
                </p>
              </Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                {project.media.gallery.map((frame, i) => (
                  <Reveal
                    key={frame.src}
                    delay={Math.min(i * 0.06, 0.24)}
                    distance={18}
                  >
                    <figure className="space-y-2.5">
                      <div className="overflow-hidden rounded-xl border border-ink/10 bg-surface aspect-[16/10]">
                        <Image
                          src={frame.src}
                          alt={frame.alt}
                          width={frame.width}
                          height={frame.height}
                          sizes="(max-width: 768px) 100vw, 48vw"
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      {frame.caption && (
                        <figcaption className="font-mono text-[11px] text-muted">
                          {frame.caption}
                        </figcaption>
                      )}
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Next Project Navigation */}
        {nextProject && (
          <section className="border-b border-border-dark bg-ink text-canvas py-16 sm:py-22">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
              <Reveal distance={16}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright mb-4">
                  Next Project · {nextProject.index}
                </p>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="group flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
                >
                  <div>
                    <h2 className="text-[clamp(1.9rem,4.5vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-canvas transition-colors group-hover:text-accent-bright">
                      {nextProject.title}
                    </h2>
                    <p className="mt-2 text-[15px] text-canvas/65">
                      {nextProject.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border-dark bg-[#1A1917] text-canvas transition-[background-color,border-color,transform] duration-300 group-hover:border-accent-bright group-hover:bg-accent-bright group-hover:translate-x-1">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            </div>
          </section>
        )}
      </main>

      <Footer basePath="/" />
    </>
  );
}
