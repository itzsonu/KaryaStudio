import { ArrowUpRight } from "lucide-react";
import { whyChooseUs } from "@/data/content";

export function WhyChooseUs() {
  return (
    <section className="border-b border-border-hair bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="reveal-item lg:sticky lg:top-28">
              <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
                03 / Why Choose Us
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
                Direct craft.{" "}
                <span className="font-serif italic font-normal text-accent">
                  No bloated
                </span>{" "}
                agency layers.
              </h2>
              <p className="mt-5 max-w-[420px] text-[15.5px] leading-[1.68] text-muted">
                As a developer-led studio, your website isn&apos;t passed down a
                chain of account managers and junior templates. You collaborate
                directly with the engineer shaping the design, speed, and code.
              </p>

              <div className="mt-8 inline-flex flex-col gap-4 rounded-2xl border border-border-hair bg-surface p-5 w-full max-w-[400px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                  Ready to upgrade your online presence?
                </p>
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-between text-[15px] font-semibold text-ink transition-colors hover:text-accent"
                >
                  <span>Start a focused conversation</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-canvas transition-colors group-hover:bg-accent">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Architectural Ledger Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border-hair border-t border-b border-border-hair">
              {whyChooseUs.map((item) => (
                <div
                  key={item.index}
                  className="reveal-item group grid gap-3 py-6 transition-colors duration-200 hover:bg-surface/45 sm:grid-cols-12 sm:items-start sm:gap-5 sm:px-4 -mx-0 sm:-mx-4 rounded-lg"
                >
                  <div className="flex items-center justify-between sm:col-span-2 sm:block">
                    <span className="font-mono text-[12px] font-medium text-accent transition-transform duration-200 group-hover:translate-x-1 inline-block">
                      {item.index}
                    </span>
                    <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted sm:hidden">
                      {item.tag}
                    </span>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="hidden sm:col-span-2 sm:flex sm:justify-end sm:pt-1">
                    <span className="rounded-full border border-border-hair bg-white px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted group-hover:border-ink/30 group-hover:text-ink transition-colors">
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
