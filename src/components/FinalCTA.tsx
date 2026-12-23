import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function FinalCTA() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section className="relative overflow-hidden border-b border-border-dark bg-ink py-24 sm:py-32 text-canvas">
      {/* Subtle architectural terracotta glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/18 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 text-center">
        <div className="reveal-item mx-auto max-w-4xl">
          <p className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent-bright">
            Start a Conversation
          </p>
          <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-canvas">
            Have an Idea?{" "}
            <span className="font-serif italic font-normal text-accent-bright">
              Let&apos;s Build
            </span>{" "}
            Something Great.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[16.5px] leading-[1.68] text-canvas/70 sm:text-[18px]">
            Tell us about your business, goals, or the website you want to
            improve. We&apos;ll reply directly with practical next steps—no pushy
            sales scripts.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-canvas px-8 py-4 text-[15px] font-semibold text-ink transition-all duration-300 hover:bg-accent-bright hover:text-canvas sm:w-auto"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {whatsappUrl && (
              <TrackedWhatsappLink
                href={whatsappUrl}
                placement="final-cta"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 py-4 text-[15px] font-semibold text-canvas transition-colors hover:bg-whatsapp-hover sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </TrackedWhatsappLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
