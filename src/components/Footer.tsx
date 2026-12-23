import { ArrowUpRight } from "lucide-react";
import { navLinks, services } from "@/data/content";
import { hasConfiguredEmail, hasConfiguredWhatsapp, isSafeHttpUrl, siteConfig } from "@/config/site";
import { BrandMark } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-canvas pt-16 pb-24 md:pb-12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Multi-Column Grid */}
        <div className="grid gap-12 border-b border-border-dark pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <BrandMark dark />
            <p className="max-w-[360px] text-[14.5px] leading-[1.68] text-canvas/65">
              {siteConfig.brand.shortDescription}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-canvas/45">
              Developer-led by {siteConfig.founder.name} · {siteConfig.contact.location}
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
                      href={link.href}
                      className="text-canvas/80 transition-colors hover:text-accent-bright"
                    >
                      {link.label}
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
                      href="#services"
                      className="text-canvas/80 transition-colors hover:text-accent-bright"
                    >
                      {service.shortTitle}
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
                      className="hover:text-accent-bright"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    <a href="#contact" className="text-canvas/65 hover:text-accent-bright">
                      Use Project Enquiry Form
                    </a>
                  )}
                </li>
                {hasConfiguredWhatsapp() && (
                  <li>
                    <span>+{siteConfig.contact.whatsappNumber.replace(/\D/g, "")}</span>
                  </li>
                )}
              </ul>

              {siteConfig.social.some((soc) => isSafeHttpUrl(soc.href)) ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {siteConfig.social.filter((soc) => isSafeHttpUrl(soc.href)).map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border-dark px-3 py-1 text-[12px] text-canvas/80 transition-colors hover:border-accent-bright hover:text-accent-bright"
                    >
                      <span>{soc.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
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

        {/* Oversized Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-border-dark py-6 sm:py-10 select-none"
        >
          <p className="font-sans text-[clamp(3.6rem,17.5vw,15rem)] font-bold leading-[0.82] tracking-[-0.05em] text-canvas/[0.94] text-center">
            {siteConfig.brand.wordmark}
            <span className="text-accent-bright">.</span>
          </p>
        </div>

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
