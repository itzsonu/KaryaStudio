import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navLinks, services } from "@/data/content";
import {
  hasConfiguredEmail,
  hasConfiguredWhatsapp,
  isSafeHttpUrl,
  siteConfig,
} from "@/config/site";
import { BrandMark } from "./BrandMark";
import { HairlineDivider, WordmarkParallax } from "./EditorialMotion";

export function Footer({ basePath = "" }: { basePath?: string }) {
  const year = new Date().getFullYear();
  const resolveHash = (href: string) =>
    href.startsWith("#") ? `${basePath}${href}` : href;

  return (
    <footer className="bg-ink text-canvas pt-16 pb-24 md:pb-12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Utility Strip with Back-to-Top Control */}
        <div className="mb-12 flex items-center justify-between border-b border-border-dark pb-6">
          <BrandMark dark />
          <a
            href={resolveHash("#home")}
            aria-label="Back to top"
            data-cursor="TOP"
            className="group inline-flex items-center gap-2.5 rounded-full border border-border-dark px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-canvas/75 transition-[background-color,border-color,color,transform] duration-250 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-accent-bright hover:bg-accent-bright hover:text-ink active:scale-[0.97]"
          >
            <span className="hidden sm:inline">Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Multi-Column Editorial Directory */}
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="max-w-[360px] text-[15px] leading-[1.7] text-canvas/68">
              {siteConfig.brand.shortDescription}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-canvas/45">
              Developer-led by {siteConfig.founder.name} ·{" "}
              {siteConfig.contact.location}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {/* Navigation */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-canvas/45 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={resolveHash(link.href)}
                      className="group relative inline-block text-canvas/80 transition-colors duration-200 hover:text-accent-bright"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-bright transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-canvas/45 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                {services.map((service) => (
                  <li key={service.id}>
                    <a
                      href={resolveHash("#services")}
                      className="group relative inline-block text-canvas/80 transition-colors duration-200 hover:text-accent-bright"
                    >
                      <span>{service.shortTitle}</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-bright transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-canvas/45 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-[14px] text-canvas/75">
                <li>
                  {hasConfiguredEmail() ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="group relative inline-block transition-colors duration-200 hover:text-accent-bright"
                    >
                      <span>{siteConfig.contact.email}</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-bright transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  ) : (
                    <a
                      href={resolveHash("#contact")}
                      className="group relative inline-block text-canvas/65 transition-colors duration-200 hover:text-accent-bright"
                    >
                      <span>Use Project Enquiry Form</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-bright transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  )}
                </li>
                {hasConfiguredWhatsapp() && (
                  <li>
                    <span>
                      +{siteConfig.contact.whatsappNumber.replace(/\D/g, "")}
                    </span>
                  </li>
                )}
              </ul>

              {siteConfig.social.some((soc) => isSafeHttpUrl(soc.href)) ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {siteConfig.social
                    .filter((soc) => isSafeHttpUrl(soc.href))
                    .map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 rounded-full border border-border-dark px-3 py-1 text-[12px] text-canvas/80 transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent-bright hover:text-accent-bright"
                      >
                        <span>{soc.label}</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ))}
                </div>
              ) : (
                <p className="mt-4 text-[12px] text-canvas/45">
                  {siteConfig.contact.location}
                </p>
              )}
            </div>
          </div>
        </div>

        <HairlineDivider dark />

        {/* Monumental Edge-to-Edge Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden py-6 sm:py-10 select-none"
        >
          <WordmarkParallax>
            <p className="font-sans text-[clamp(4rem,19.5vw,17.5rem)] font-bold leading-[0.8] tracking-[-0.055em] text-canvas/[0.95] text-center">
              {siteConfig.brand.wordmark}
              <span className="text-accent-bright">.</span>
            </p>
          </WordmarkParallax>
        </div>

        <HairlineDivider dark delay={0.08} />

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col gap-3 pt-6 text-[12.5px] text-canvas/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em]">
            {siteConfig.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
