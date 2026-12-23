"use client";

import {
  ArrowUpRight,
  Compass,
  Layers,
  LayoutTemplate,
  MessageCircle,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/content";
import { buildServiceWhatsappUrl } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceMiniVisual({ variant }: { variant: ServiceItem["variant"] }) {
  switch (variant) {
    case "featured-light":
      return (
        <div className="mt-6 rounded-xl border border-border-hair bg-canvas/85 p-4">
          <div className="flex items-center justify-between border-b border-border-hair pb-2.5 mb-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ink/20" />
              <span className="h-2 w-2 rounded-full bg-ink/10" />
            </div>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">
              Multi-page structure
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md bg-white border border-border-hair p-2.5">
              <span className="block font-mono text-[9px] text-accent">Home</span>
              <div className="mt-1.5 h-1.5 w-full rounded bg-ink/15" />
              <div className="mt-1 h-1.5 w-2/3 rounded bg-ink/10" />
            </div>
            <div className="rounded-md bg-white border border-border-hair p-2.5">
              <span className="block font-mono text-[9px] text-ink">Services</span>
              <div className="mt-1.5 h-1.5 w-full rounded bg-ink/15" />
              <div className="mt-1 h-1.5 w-3/4 rounded bg-ink/10" />
            </div>
            <div className="rounded-md bg-ink p-2.5">
              <span className="block font-mono text-[9px] text-accent-bright">Enquire</span>
              <div className="mt-1.5 h-1.5 w-full rounded bg-canvas/30" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-canvas/20" />
            </div>
          </div>
        </div>
      );

    case "contrast-dark":
      return (
        <div className="mt-6 rounded-xl border border-border-dark bg-[#1A1A18] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.08em] text-canvas/55 mb-3">
            <span>Ad Click</span>
            <span className="text-accent-bright">→</span>
            <span>Clarity</span>
            <span className="text-accent-bright">→</span>
            <span className="text-canvas">Enquiry</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas/10">
            <div className="h-full w-4/5 rounded-full bg-accent-bright" />
          </div>
          <p className="mt-2.5 text-[11.5px] text-canvas/65">
            Structured specifically for Meta Ads mobile traffic.
          </p>
        </div>
      );

    case "wide-store":
      return (
        <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3 rounded-xl border border-border-hair bg-canvas p-3.5 sm:p-4">
          {["Essential", "Signature", "Limited"].map((label, i) => (
            <div
              key={label}
              className="rounded-lg border border-border-hair bg-white p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <div
                className={`mb-2.5 h-12 sm:h-16 rounded-md ${
                  i === 1 ? "bg-ink" : i === 0 ? "bg-surface-strong" : "bg-accent/15"
                }`}
              />
              <p className="text-[11px] font-semibold text-ink truncate">{label}</p>
              <p className="font-mono text-[9.5px] text-muted">Quick view →</p>
            </div>
          ))}
        </div>
      );

    case "blueprint":
      return (
        <div className="mt-6 rounded-xl border border-border-hair bg-canvas/80 p-4 font-mono text-[11px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-white border border-border-hair px-2 py-1 text-ink">
              Client UI
            </span>
            <span className="text-accent">⇄</span>
            <span className="rounded bg-ink px-2 py-1 text-canvas">
              REST API + Auth
            </span>
            <span className="text-accent">⇄</span>
            <span className="rounded bg-white border border-border-hair px-2 py-1 text-ink">
              PostgreSQL / MongoDB
            </span>
          </div>
        </div>
      );

    case "accent-rule":
      return (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-border-hair bg-white/80 px-4 py-3">
          <div className="flex-1">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">
              Legacy
            </p>
            <p className="text-[12px] font-medium text-muted line-through">
              Cluttered &amp; slow
            </p>
          </div>
          <span className="text-accent font-mono text-sm">→</span>
          <div className="flex-1">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-accent">
              Rebuilt
            </p>
            <p className="text-[12px] font-semibold text-ink">
              Sharp &amp; mobile-ready
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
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

function getColSpan(variant: ServiceItem["variant"]) {
  switch (variant) {
    case "featured-light":
      return "lg:col-span-7";
    case "contrast-dark":
      return "lg:col-span-5";
    case "linen":
      return "lg:col-span-4";
    case "wide-store":
      return "lg:col-span-8";
    case "blueprint":
      return "lg:col-span-7";
    case "accent-rule":
      return "lg:col-span-5";
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="border-b border-border-hair bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="reveal-item mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border-hair pb-10">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
              01 / Services
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
              Websites built around{" "}
              <span className="font-serif italic font-normal text-accent">
                business outcomes
              </span>
              , not just code.
            </h2>
          </div>
          <p className="max-w-[400px] text-[15.5px] leading-[1.65] text-muted">
            From focused campaign landing pages to custom full-stack platforms,
            every engagement is tailored to what your audience needs to trust
            and contact you.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {services.map((service) => {
            const Icon = getIcon(service.id);
            const isDark = service.variant === "contrast-dark";
            const isLinen = service.variant === "linen";
            const isAccentRule = service.variant === "accent-rule";

            return (
              <article
                key={service.id}
                className={`reveal-item group relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${getColSpan(
                  service.variant
                )} ${
                  isDark
                    ? "border-border-dark bg-ink text-canvas hover:border-accent-bright/60"
                    : isLinen
                    ? "border-border-hair bg-surface text-ink hover:border-ink/35"
                    : isAccentRule
                    ? "border-border-hair border-t-[3px] border-t-accent bg-surface/70 text-ink hover:border-ink/35 hover:border-t-accent"
                    : "border-border-hair bg-white text-ink hover:border-ink/30 hover:shadow-[0_22px_50px_-30px_rgba(17,17,16,0.22)]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-mono text-[12px] tracking-[0.1em] ${
                        isDark ? "text-accent-bright" : "text-accent"
                      }`}
                    >
                      {service.index}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105 ${
                        isDark
                          ? "border-border-dark bg-[#1D1D1B] text-canvas"
                          : "border-border-hair bg-canvas text-ink"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-[23px] sm:text-[26px] font-semibold leading-[1.15] tracking-[-0.025em]">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-2 text-[15px] font-medium ${
                      isDark ? "text-canvas/85" : "text-ink-soft"
                    }`}
                  >
                    {service.tagline}
                  </p>
                  <p
                    className={`mt-3 text-[14.5px] leading-[1.65] ${
                      isDark ? "text-canvas/65" : "text-muted"
                    }`}
                  >
                    {service.description}
                  </p>

                  <ServiceMiniVisual variant={service.variant} />

                  <ul className="mt-6 space-y-2">
                    {service.businessValue.map((point) => (
                      <li
                        key={point}
                        className={`flex items-center gap-2.5 text-[13.5px] ${
                          isDark ? "text-canvas/80" : "text-ink-soft"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 rounded-full shrink-0 ${
                            isDark ? "bg-accent-bright" : "bg-accent"
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between ${
                    isDark ? "border-border-dark" : "border-border-hair"
                  }`}
                >
                  <span
                    className={`font-mono text-[10.5px] uppercase tracking-[0.06em] ${
                      isDark ? "text-canvas/50" : "text-muted"
                    }`}
                  >
                    Best for: {service.idealFor}
                  </span>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className={`inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        isDark
                          ? "text-canvas hover:text-accent-bright"
                          : "text-ink hover:text-accent"
                      }`}
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {(() => {
                      const waUrl = buildServiceWhatsappUrl(service.title);
                      if (!waUrl) return null;
                      return (
                        <TrackedWhatsappLink
                          href={waUrl}
                          placement="services"
                          service={service.title}
                          ariaLabel={`Discuss ${service.title} on WhatsApp`}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                            isDark
                              ? "border-whatsapp/50 text-[#7CE0A0] hover:bg-whatsapp hover:text-white"
                              : "border-whatsapp/35 text-whatsapp hover:bg-whatsapp hover:text-white"
                          }`}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                        </TrackedWhatsappLink>
                      );
                    })()}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
