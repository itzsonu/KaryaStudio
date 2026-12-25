"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  Layers,
  LayoutTemplate,
  MessageCircle,
  MousePointerClick,
  Plus,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/content";
import { getProjectBySlug } from "@/data/projects";
import { buildServiceWhatsappUrl } from "@/config/site";
import { Reveal } from "./motion/Reveal";
import { STUDIO_EASE, STUDIO_SPRING } from "./motion/MotionProvider";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

const SERVICE_RELATED_SLUG: Partial<Record<ServiceItem["id"], string>> = {
  "business-website": "kjs-township",
  "landing-page": "24-realty",
  "portfolio-website": "interactive-portfolio",
  "ecommerce-website": "eraya-style",
  "custom-web-app": "freelancechain",
};

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function getIcon(id: string) {
  switch (id) {
    case "business-website":
      return LayoutTemplate;
    case "landing-page":
      return MousePointerClick;
    case "portfolio-website":
      return Compass;
    case "ecommerce-website":
      return ShoppingBag;
    case "custom-web-app":
      return Layers;
    default:
      return RefreshCw;
  }
}

function ServicePreviewVisual({ variant }: { variant: ServiceItem["variant"] }) {
  switch (variant) {
    case "featured-light":
      return (
        <div className="rounded-xl border border-border-dark bg-[#1A1A18] p-4">
          <div className="flex items-center justify-between border-b border-border-dark pb-2.5 mb-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-canvas/25" />
              <span className="h-2 w-2 rounded-full bg-canvas/15" />
            </div>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-canvas/50">
              Multi-page architecture
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { title: "Home", accent: true, barW: "w-2/3" },
              { title: "Services", accent: false, barW: "w-3/4" },
              { title: "Enquire", accent: true, barW: "w-1/2", highlight: true },
            ].map((tile) => (
              <div
                key={tile.title}
                className={`rounded-md p-2.5 ${
                  tile.highlight
                    ? "bg-accent"
                    : "border border-border-dark bg-ink"
                }`}
              >
                <span
                  className={`block font-mono text-[9px] ${
                    tile.highlight
                      ? "text-canvas"
                      : tile.accent
                      ? "text-accent-bright"
                      : "text-canvas/80"
                  }`}
                >
                  {tile.title}
                </span>
                <div className="mt-1.5 h-1.5 w-full rounded bg-canvas/25" />
                <div className={`mt-1 h-1.5 ${tile.barW} rounded bg-canvas/15`} />
              </div>
            ))}
          </div>
        </div>
      );

    case "contrast-dark":
      return (
        <div className="rounded-xl border border-border-dark bg-[#1A1A18] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.08em] text-canvas/55 mb-3">
            <span>Ad Click</span>
            <span className="text-accent-bright">→</span>
            <span>Clarity</span>
            <span className="text-accent-bright">→</span>
            <span className="text-canvas">Enquiry</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-canvas/10">
            <div className="h-full w-4/5 rounded-full bg-accent-bright" />
          </div>
          <p className="mt-2.5 text-[11.5px] text-canvas/65">
            Structured specifically for Meta Ads mobile traffic.
          </p>
        </div>
      );

    case "wide-store":
      return (
        <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-border-dark bg-[#1A1A18] p-3.5">
          {["Essential", "Signature", "Limited"].map((label, i) => (
            <div
              key={label}
              className="rounded-lg border border-border-dark bg-ink p-2.5"
            >
              <div
                className={`mb-2 h-11 rounded-md ${
                  i === 1
                    ? "bg-accent"
                    : i === 0
                    ? "bg-canvas/20"
                    : "bg-canvas/12"
                }`}
              />
              <p className="text-[11px] font-semibold text-canvas truncate">
                {label}
              </p>
              <p className="font-mono text-[9px] text-canvas/50">Quick view →</p>
            </div>
          ))}
        </div>
      );

    case "blueprint":
      return (
        <div className="rounded-xl border border-border-dark bg-[#1A1A18] p-4 font-mono text-[10.5px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-border-dark bg-ink px-2.5 py-1 text-canvas">
              Client UI
            </span>
            <span className="text-accent-bright">⇄</span>
            <span className="rounded bg-accent px-2.5 py-1 text-canvas">
              REST API + Auth
            </span>
            <span className="text-accent-bright">⇄</span>
            <span className="rounded border border-border-dark bg-ink px-2.5 py-1 text-canvas">
              PostgreSQL / MongoDB
            </span>
          </div>
        </div>
      );

    case "accent-rule":
      return (
        <div className="flex items-center gap-3 rounded-xl border border-border-dark bg-[#1A1A18] px-4 py-3.5">
          <div className="flex-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-canvas/45">
              Legacy
            </p>
            <p className="text-[12px] font-medium text-canvas/55 line-through">
              Cluttered &amp; slow
            </p>
          </div>
          <span className="text-accent-bright font-mono text-sm">→</span>
          <div className="flex-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-accent-bright">
              Rebuilt
            </p>
            <p className="text-[12px] font-semibold text-canvas">
              Sharp &amp; mobile-ready
            </p>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-xl border border-border-dark bg-[#1A1A18] p-4">
          <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-canvas/50">
            <span>Story</span>
            <span>Hierarchy</span>
            <span className="text-accent-bright">Presence</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="h-12 rounded-md border border-border-dark bg-ink p-2">
              <div className="h-1.5 w-10 rounded bg-accent-bright" />
              <div className="mt-2 h-1.5 w-full rounded bg-canvas/20" />
            </div>
            <div className="h-12 rounded-md border border-border-dark bg-canvas/10 p-2">
              <div className="h-1.5 w-8 rounded bg-canvas/60" />
              <div className="mt-2 h-1.5 w-3/4 rounded bg-canvas/20" />
            </div>
          </div>
        </div>
      );
  }
}

export function Services({ onSelectService }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeService = services[activeIndex];
  const ActiveIcon = getIcon(activeService.id);
  const activeWaUrl = buildServiceWhatsappUrl(activeService.title);

  return (
    <section
      id="services"
      className="border-b border-border-hair bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Header */}
        <Reveal className="mb-14 grid gap-8 border-b border-ink pb-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
              01 / Capabilities &amp; Services
            </p>
            <h2 className="text-[clamp(2.4rem,5.2vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-ink">
              Websites built around{" "}
              <span className="font-serif italic font-normal text-accent">
                business outcomes
              </span>
              , not just code.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-4 lg:pb-1">
            <p className="text-[15.5px] leading-[1.68] text-muted">
              From focused campaign landing pages to custom full-stack platforms,
              every engagement is tailored to what your audience needs to trust
              and contact you.
            </p>
          </div>
        </Reveal>

        {/* Locomotive-Style Split Interactive Index */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start">
          {/* Left: Bold Numbered Editorial Rows */}
          <div className="min-w-0 lg:col-span-7 divide-y divide-border-hair border-b border-border-hair">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              const Icon = getIcon(service.id);
              const rowWaUrl = buildServiceWhatsappUrl(service.title);

              return (
                <div key={service.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    data-cursor="INSPECT"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full items-center justify-between gap-4 py-6 sm:py-7 px-2 sm:px-4 text-left transition-colors duration-250 cursor-pointer ${
                      isActive ? "text-ink" : "text-ink/65 hover:text-ink"
                    }`}
                  >
                    {/* Sliding editorial active bar */}
                    {isActive && (
                      <m.span
                        layoutId="service-active-row"
                        transition={STUDIO_SPRING}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl bg-surface/90 border border-border-hair"
                      />
                    )}

                    <div className="relative z-10 flex items-baseline gap-5 sm:gap-7 min-w-0">
                      <span
                        className={`font-serif italic text-[28px] sm:text-[34px] leading-none transition-colors duration-200 ${
                          isActive ? "text-accent" : "text-muted/60"
                        }`}
                      >
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[21px] sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] sm:text-[14px] text-muted truncate">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ${
                        isActive
                          ? "border-ink bg-ink text-canvas lg:rotate-0"
                          : "border-border-hair bg-white text-ink group-hover:border-ink"
                      }`}
                    >
                      <ArrowUpRight className="hidden h-4 w-4 lg:block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <Plus
                        className={`h-4 w-4 lg:hidden transition-transform duration-300 ${
                          isActive ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Accordion Details */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <m.div
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: STUDIO_EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="mx-1 mb-6 rounded-2xl border border-border-dark bg-ink p-5 text-canvas space-y-5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent-bright">
                              Service {service.index}
                            </span>
                            <Icon className="h-4 w-4 text-canvas/60" />
                          </div>
                          <p className="text-[14.5px] leading-[1.65] text-canvas/80">
                            {service.description}
                          </p>
                          <ServicePreviewVisual variant={service.variant} />
                          {(() => {
                            const relSlug = SERVICE_RELATED_SLUG[service.id];
                            const rel = relSlug
                              ? getProjectBySlug(relSlug)
                              : undefined;
                            if (!rel) return null;
                            return (
                              <Link
                                href={`/work/${rel.slug}`}
                                className="flex items-center justify-between gap-3 rounded-xl border border-border-dark bg-[#1A1917] p-2.5 pr-4 transition-colors hover:border-accent-bright/50"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {rel.media.cover && (
                                    <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-canvas/10 bg-[#141413]">
                                      <Image
                                        src={rel.media.cover.src}
                                        alt={rel.media.cover.alt}
                                        width={rel.media.cover.width}
                                        height={rel.media.cover.height}
                                        sizes="56px"
                                        loading="lazy"
                                        className="h-full w-full scale-[1.016] object-cover object-top"
                                      />
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent-bright">
                                      Related Case Study
                                    </p>
                                    <p className="text-[13px] font-semibold text-canvas truncate">
                                      {rel.title}
                                    </p>
                                  </div>
                                </div>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-canvas/60" />
                              </Link>
                            );
                          })()}
                          <ul className="space-y-2">
                            {service.businessValue.map((point) => (
                              <li
                                key={point}
                                className="flex items-center gap-2.5 text-[13.5px] text-canvas/85"
                              >
                                <span className="h-1 w-1 rounded-full bg-accent-bright shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-canvas/50">
                            Best for: {service.idealFor}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => onSelectService(service.title)}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-canvas px-5 py-3 text-[13px] font-semibold text-ink cursor-pointer"
                            >
                              <span>{service.ctaLabel}</span>
                              <ArrowUpRight className="h-4 w-4" />
                            </button>
                            {rowWaUrl && (
                              <TrackedWhatsappLink
                                href={rowWaUrl}
                                placement="services"
                                service={service.title}
                                ariaLabel={`Discuss ${service.title} on WhatsApp`}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white"
                              >
                                <MessageCircle className="h-4 w-4" />
                              </TrackedWhatsappLink>
                            )}
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Dark Preview Stage */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-border-dark bg-ink bg-dark-grid p-8 text-canvas shadow-[0_36px_80px_-34px_rgba(17,17,16,0.52)]">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeService.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: STUDIO_EASE }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between border-b border-border-dark pb-5">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-bright">
                        Capability {activeService.index} / 06
                      </p>
                      <h3 className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-canvas">
                        {activeService.shortTitle}
                      </h3>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-dark bg-[#1A1917] text-accent-bright">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-[1.68] text-canvas/75">
                    {activeService.description}
                  </p>

                  <ServicePreviewVisual variant={activeService.variant} />

                  {/* Verified Related Project Preview (only where an authentic match exists) */}
                  {(() => {
                    const relatedSlug = SERVICE_RELATED_SLUG[activeService.id];
                    const related = relatedSlug
                      ? getProjectBySlug(relatedSlug)
                      : undefined;
                    if (!related) return null;

                    return (
                      <Link
                        href={`/work/${related.slug}`}
                        data-cursor="VIEW"
                        className="group/rel flex items-center justify-between gap-3 rounded-xl border border-border-dark bg-[#1A1917] p-2.5 pr-4 transition-colors duration-200 hover:border-accent-bright/50"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {related.media.cover && (
                            <div
                              className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-canvas/10 bg-[#141413]"
                            >
                              <Image
                                src={related.media.cover.src}
                                alt={related.media.cover.alt}
                                width={related.media.cover.width}
                                height={related.media.cover.height}
                                sizes="64px"
                                loading="lazy"
                                className="h-full w-full scale-[1.016] object-cover object-top transition-transform duration-300 group-hover/rel:scale-[1.08] motion-reduce:transition-none"
                              />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent-bright">
                              Related Live Work
                            </p>
                            <p className="text-[13px] font-semibold text-canvas truncate">
                              {related.title}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-canvas/50 transition-transform duration-200 group-hover/rel:translate-x-0.5 group-hover/rel:-translate-y-0.5 group-hover/rel:text-accent-bright" />
                      </Link>
                    );
                  })()}

                  <ul className="space-y-2.5 pt-1">
                    {activeService.businessValue.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-[13.5px] text-canvas/85"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent-bright shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-border-dark pt-5 space-y-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-canvas/50">
                      Best for: {activeService.idealFor}
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        data-cursor="SELECT"
                        onClick={() => onSelectService(activeService.title)}
                        className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-canvas px-6 py-3.5 text-[13.5px] font-semibold text-ink transition-colors duration-250 hover:bg-accent-bright hover:text-canvas cursor-pointer"
                      >
                        <span>{activeService.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      {activeWaUrl && (
                        <TrackedWhatsappLink
                          href={activeWaUrl}
                          placement="services"
                          service={activeService.title}
                          ariaLabel={`Discuss ${activeService.title} on WhatsApp`}
                          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white transition-[background-color,transform] duration-200 hover:bg-whatsapp-hover active:scale-95"
                        >
                          <MessageCircle className="h-4.5 w-4.5" />
                        </TrackedWhatsappLink>
                      )}
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
