import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  CaseStudyHero,
  NextProjectNavigation,
  ProjectCTA,
  ProjectFeatures,
  ProjectVisualDirection,
} from "@/components/CaseStudySections";
import { HairlineDivider } from "@/components/EditorialMotion";
import { Footer } from "@/components/Footer";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import {
  buildWhatsappUrl,
  resolveConfiguredSiteUrl,
  siteConfig,
} from "@/config/site";
import {
  getNextProject,
  getPrevProject,
  getProjectBySlug,
  projects,
} from "@/data/projects";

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
  const metaDescription = `${project.subtitle}. ${project.summary}`;

  return {
    title: `${project.title} — Case Study | ${siteConfig.brand.name}`,
    description: metaDescription,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "article",
      title: `${project.title} — ${siteConfig.brand.name}`,
      description: metaDescription,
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
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${siteConfig.brand.name}`,
      description: metaDescription,
      ...(project.media.cover ? { images: [project.media.cover.src] } : {}),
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
  const prevProject = getPrevProject(project.slug);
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
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-border-hair sm:inline-block"
            />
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
        {/* SECTION A — Category-Adapted Project Hero */}
        <CaseStudyHero project={project} />

        {/* SECTION B — Project Overview (+ conditional Challenge / Solution / Outcomes) */}
        <section className="border-b border-border-hair py-16 sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
                  Project Overview
                </p>
              </div>
              <div className="lg:col-span-8 space-y-12">
                <Reveal distance={16}>
                  <p className="text-[20px] sm:text-[24px] leading-[1.52] tracking-[-0.02em] text-ink">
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

        {/* SECTION C — Category-Adapted Key Features */}
        <ProjectFeatures project={project} />

        {/* SECTION D — Visual Direction (rendered only when verified data exists) */}
        <ProjectVisualDirection project={project} />

        {/* SECTION E — Technology Stack (STRICTLY hidden when stack is empty) */}
        {project.stack.length > 0 && (
          <section className="border-b border-border-hair bg-canvas py-16 sm:py-22">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <Reveal className="lg:col-span-4" distance={14}>
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
                    Technology Stack
                  </p>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
                    Verified technologies used to build this project.
                  </p>
                </Reveal>
                <Reveal className="lg:col-span-8" delay={0.06} distance={14}>
                  <div className="flex flex-wrap gap-2.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-hair bg-white px-4 py-2 font-mono text-[12.5px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-canvas"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        )}

        {/* SECTION F — Additional Gallery (rendered only when verified images exist) */}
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
                      <div
                        className="overflow-hidden rounded-xl border border-ink/10 bg-surface"
                        style={{
                          aspectRatio: `${frame.width} / ${frame.height}`,
                        }}
                      >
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

        {/* SECTION G — Closing Project CTA */}
        <ProjectCTA project={project} whatsappUrl={whatsappUrl} />

        {/* SECTION H — Previous / Next Project Navigation with thumbnail */}
        {nextProject && (
          <NextProjectNavigation
            nextProject={nextProject}
            prevProject={prevProject}
          />
        )}
      </main>

      <Footer basePath="/" />
    </>
  );
}
