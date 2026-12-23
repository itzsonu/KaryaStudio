import { ArrowDownRight, ArrowUpRight, CheckCircle2, Globe, MessageCircle, Smartphone, Sparkles } from "lucide-react";
import { audienceTags } from "@/data/content";
import { buildWhatsappUrl, siteConfig } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function Hero() {
  const whatsappUrl = buildWhatsappUrl();
  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-border-hair bg-canvas bg-paper-grid pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural warm wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-accent/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="animate-hero-rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-hair bg-white/80 px-3.5 py-1.5 backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-soft">
                {siteConfig.brand.heroAvailabilityLabel}
              </span>
              <span className="hidden h-3 w-px bg-border-hair sm:inline-block" />
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:inline-block">
                Bengaluru, IN
              </span>
            </div>

            <h1 className="animate-hero-rise-delay-1 text-[clamp(2.55rem,5.6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
              Your Business Deserves{" "}
              <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-accent">
                More Than
              </span>{" "}
              Just a Website.
            </h1>

            <p className="animate-hero-rise-delay-2 mt-6 max-w-[560px] text-[16.5px] leading-[1.65] text-muted sm:text-[18px]">
              We design and engineer fast, modern, mobile-first websites that help
              businesses stand out, earn trust immediately, and turn everyday
              visitors into real enquiries.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-rise-delay-3 mt-8 flex flex-wrap items-center gap-3.5 sm:gap-5">
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[14.5px] font-semibold tracking-[-0.01em] text-canvas transition-all duration-300 hover:bg-accent sm:w-auto"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {whatsappUrl && (
                <TrackedWhatsappLink
                  href={whatsappUrl}
                  placement="hero"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-whatsapp-hover sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </TrackedWhatsappLink>
              )}

              <a
                href="#work"
                className="editorial-link py-2 text-[14.5px] font-semibold text-ink transition-colors hover:text-accent"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>

            {/* Subtle Audience Strip */}
            <div className="animate-hero-rise-delay-3 mt-10 border-t border-border-hair pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                Crafted for ambitious
              </p>
              <div className="flex flex-wrap gap-x-2.5 gap-y-2">
                {audienceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border-hair bg-surface/65 px-3 py-1 text-[12px] font-medium text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bespoke Website Composition Mockup */}
          <div className="animate-hero-rise-delay-2 relative lg:col-span-5">
            <div className="relative mx-auto max-w-[520px] pt-4 pb-8 lg:max-w-none lg:pl-4">
              {/* Main Browser Window */}
              <div className="overflow-hidden rounded-2xl border border-ink/12 bg-white shadow-[0_32px_70px_-28px_rgba(17,17,16,0.22)]">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-border-hair bg-surface/80 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-border-hair bg-white px-3 py-1 font-mono text-[10px] text-muted">
                    <Globe className="h-2.5 w-2.5 text-accent" />
                    <span>yourbusiness.com</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted">LIVE</span>
                </div>

                {/* Inner Editorial Site Mockup */}
                <div className="bg-[#FCFBFA] p-5 sm:p-6">
                  {/* Mock nav */}
                  <div className="flex items-center justify-between pb-5 border-b border-border-hair/70">
                    <div className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 rounded-sm bg-ink" />
                      <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-ink">
                        ATELIER
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-medium text-muted">
                      <span>Services</span>
                      <span>Work</span>
                      <span className="rounded-full bg-ink px-2.5 py-1 text-[9.5px] font-semibold text-canvas">
                        Book Call
                      </span>
                    </div>
                  </div>

                  {/* Mock hero inside browser */}
                  <div className="py-6">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                      Digital Experience · 2026
                    </p>
                    <p className="mt-2 text-[22px] sm:text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                      Designed to look{" "}
                      <span className="font-serif italic font-normal text-accent">
                        established
                      </span>
                      . Built to convert.
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      <div className="rounded-lg border border-border-hair bg-canvas p-3">
                        <div className="h-1.5 w-8 rounded-full bg-accent mb-2.5" />
                        <div className="h-2 w-full rounded bg-ink/15 mb-1.5" />
                        <div className="h-2 w-2/3 rounded bg-ink/10" />
                      </div>
                      <div className="rounded-lg bg-ink p-3 text-canvas">
                        <div className="h-1.5 w-8 rounded-full bg-accent-bright mb-2.5" />
                        <div className="h-2 w-full rounded bg-canvas/30 mb-1.5" />
                        <div className="h-2 w-3/4 rounded bg-canvas/15" />
                      </div>
                      <div className="rounded-lg border border-border-hair bg-surface p-3">
                        <div className="h-1.5 w-8 rounded-full bg-ink/40 mb-2.5" />
                        <div className="h-2 w-full rounded bg-ink/15 mb-1.5" />
                        <div className="h-2 w-1/2 rounded bg-ink/10" />
                      </div>
                    </div>
                  </div>

                  {/* Mock bottom band */}
                  <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3.5 text-canvas">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-canvas/55">
                        Architecture
                      </p>
                      <p className="text-[12px] font-semibold">
                        Next.js · TypeScript · Mobile-First
                      </p>
                    </div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent-bright text-canvas">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Mobile Preview Frame */}
              <div className="animate-gentle-float absolute -bottom-2 -left-2 sm:-left-6 w-[148px] sm:w-[164px] overflow-hidden rounded-[22px] border-[3px] border-ink bg-white shadow-[0_24px_50px_-18px_rgba(17,17,16,0.34)]">
                <div className="flex items-center justify-between bg-ink px-3 py-1.5">
                  <span className="h-1 w-6 rounded-full bg-canvas/30" />
                  <Smartphone className="h-2.5 w-2.5 text-canvas/70" />
                </div>
                <div className="space-y-2.5 bg-canvas p-3">
                  <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-accent">
                    Mobile Ads View
                  </p>
                  <p className="text-[12px] font-semibold leading-tight text-ink">
                    Instant clarity on every screen.
                  </p>
                  <div className="rounded-lg bg-white border border-border-hair p-2 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[9px] font-medium text-ink">
                      <CheckCircle2 className="h-2.5 w-2.5 text-whatsapp shrink-0" />
                      <span>Fast loading</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] font-medium text-ink">
                      <CheckCircle2 className="h-2.5 w-2.5 text-whatsapp shrink-0" />
                      <span>WhatsApp ready</span>
                    </div>
                  </div>
                  <div className="rounded-full bg-whatsapp py-1.5 text-center text-[9px] font-semibold text-white">
                    Start Enquiry →
                  </div>
                </div>
              </div>

              {/* Floating Craft Tag */}
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-border-hair bg-white px-3.5 py-2 shadow-[0_14px_30px_-14px_rgba(17,17,16,0.2)] absolute -top-1 -right-3">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-[10.5px] font-medium text-ink">
                  Built by {siteConfig.founder.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
