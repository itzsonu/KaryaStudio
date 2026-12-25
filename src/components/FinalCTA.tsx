import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsappUrl, siteConfig } from "@/config/site";
import { AmbientRadialGlow } from "./EditorialMotion";
import { MagneticButton } from "./motion/MagneticButton";
import { Reveal } from "./motion/Reveal";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function FinalCTA() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section className="relative overflow-hidden border-b border-border-dark bg-ink py-28 sm:py-36 text-canvas">
      {/* Scroll-responsive lightweight radial-gradient terracotta glow */}
      <AmbientRadialGlow />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Hairline */}
        <div className="mb-14 flex items-center justify-between border-b border-border-dark pb-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-canvas/45">
          <span>Start a Conversation</span>
          <span className="text-accent-bright">{siteConfig.contact.location}</span>
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <Reveal distance={24} delay={0.05} duration={0.7}>
            <h2 className="text-[clamp(2.35rem,8vw,7.4rem)] font-semibold leading-[0.91] tracking-[-0.045em] text-canvas">
              Have an Idea?
              <span className="block font-serif italic font-normal text-accent-bright mt-1">
                Let&apos;s Build Something
              </span>
              <span className="block">Great.</span>
            </h2>
          </Reveal>

          <Reveal distance={16} delay={0.14} duration={0.6}>
            <p className="mx-auto mt-8 max-w-[540px] text-[16.5px] leading-[1.7] text-canvas/70 sm:text-[18px]">
              Tell us about your business, goals, or the website you want to
              improve. We&apos;ll reply directly with practical next steps—no
              pushy sales scripts.
            </p>
          </Reveal>

          <Reveal distance={14} delay={0.22} duration={0.55}>
            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MagneticButton
                strength={0.22}
                maxOffset={8}
                className="w-full sm:w-auto"
              >
                <a
                  href="#contact"
                  data-cursor="SAY HI"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-canvas px-9 py-4.5 text-[15px] font-semibold text-ink transition-[background-color,color,transform,box-shadow] duration-300 hover:bg-accent-bright hover:text-canvas hover:shadow-[0_18px_40px_-14px_rgba(224,90,61,0.58)] active:scale-[0.98] sm:w-auto"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticButton>

              {whatsappUrl && (
                <TrackedWhatsappLink
                  href={whatsappUrl}
                  placement="final-cta"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 py-4.5 text-[15px] font-semibold text-canvas transition-[background-color,transform,box-shadow] duration-300 hover:bg-whatsapp-hover hover:shadow-[0_16px_34px_-16px_rgba(30,126,70,0.55)] active:scale-[0.98] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
                  <span>Chat on WhatsApp</span>
                </TrackedWhatsappLink>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
