import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { audienceTags } from "@/data/content";
import { buildWhatsappUrl, siteConfig } from "@/config/site";
import { MagneticButton } from "./motion/MagneticButton";
import {
  HeroAudienceTags,
  HeroEntrance,
  HeroHeadline,
  HeroVisualStage,
} from "./HeroMotion";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function Hero() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-border-hair bg-canvas bg-paper-grid pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural warm top wash (zero blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 680px 360px at 82% 18%, rgba(181, 61, 36, 0.08) 0%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Masthead Strip */}
        <HeroEntrance delay={0} y={8} duration={0.46}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-border-hair pb-3.5">
            <div className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-whatsapp opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft">
                {siteConfig.brand.heroAvailabilityLabel}
              </span>
            </div>

            <div className="hidden items-center gap-5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted sm:flex">
              <span>{siteConfig.founder.coordinates}</span>
              <span aria-hidden="true" className="h-3 w-px bg-border-hair" />
              <span>Bengaluru, India</span>
            </div>
          </div>
        </HeroEntrance>

        {/* Monumental Full-Width Poster Headline */}
        <HeroHeadline />

        {/* Asymmetric Editorial Lower Spread */}
        <div className="mt-8 grid items-end gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative, CTAs & Audience Index */}
          <div className="lg:col-span-5 lg:pb-2">
            <HeroEntrance delay={0.32} y={14} duration={0.58}>
              <p className="max-w-[460px] text-[16.5px] leading-[1.68] text-muted sm:text-[18px]">
                We design and engineer fast, modern, mobile-first websites that
                help businesses stand out, earn trust immediately, and turn
                everyday visitors into real enquiries.
              </p>
            </HeroEntrance>

            {/* Primary & Secondary CTAs */}
            <HeroEntrance delay={0.4} y={14} duration={0.56}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <MagneticButton
                  strength={0.22}
                  maxOffset={7}
                  className="w-full sm:w-auto"
                >
                  <a
                    href="#contact"
                    data-cursor="START"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[14.5px] font-semibold tracking-[-0.01em] text-canvas transition-[background-color,transform,box-shadow] duration-300 hover:bg-accent hover:shadow-[0_14px_30px_-14px_rgba(181,61,36,0.55)] active:scale-[0.98] sm:w-auto"
                  >
                    <span>Start Your Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>

                {whatsappUrl && (
                  <TrackedWhatsappLink
                    href={whatsappUrl}
                    placement="hero"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-[14.5px] font-semibold text-white transition-[background-color,transform,box-shadow] duration-300 hover:bg-whatsapp-hover hover:shadow-[0_14px_28px_-14px_rgba(30,126,70,0.55)] active:scale-[0.98] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsappLink>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="#work"
                  data-cursor="EXPLORE"
                  className="group editorial-link py-1.5 text-[14px] font-semibold text-ink transition-colors duration-200 hover:text-accent"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                  Direct developer access · Mobile-first
                </span>
              </div>
            </HeroEntrance>

            {/* Refined Typographic Audience Strip */}
            <HeroEntrance delay={0.46} y={10} duration={0.5}>
              <div className="mt-10 border-t border-border-hair pt-5">
                <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  Crafted for ambitious
                </p>
                <HeroAudienceTags tags={audienceTags} />
              </div>
            </HeroEntrance>
          </div>

          {/* Right Dark Exhibition Showcase Stage */}
          <div className="lg:col-span-7">
            <HeroVisualStage
              browser={
                <div className="overflow-hidden rounded-xl border border-canvas/15 bg-white shadow-[0_32px_70px_-24px_rgba(0,0,0,0.55)]">
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between border-b border-border-hair bg-surface/85 px-4 py-2.5">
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
                    <div className="flex items-center justify-between pb-4 border-b border-border-hair/70">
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

                    <div className="py-5">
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

                    <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-canvas">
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
              }
              phone={
                <div className="animate-gentle-float overflow-hidden rounded-[22px] border-[3px] border-canvas/85 bg-white shadow-[0_24px_50px_-14px_rgba(0,0,0,0.65)]">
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
              }
              badge={
                <div className="flex items-center gap-2 rounded-full border border-canvas/15 bg-[#1A1917] px-3 py-1 normal-case tracking-normal">
                  <Sparkles className="h-3 w-3 text-accent-bright" />
                  <span className="font-mono text-[10px] font-medium text-canvas/85">
                    Built by {siteConfig.founder.name}
                  </span>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
