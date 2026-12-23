import { technologyGroups } from "@/data/content";

export function Technologies() {
  return (
    <section className="border-b border-border-hair bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-item mb-14 flex flex-col gap-6 border-b border-border-hair pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
              05 / Technologies &amp; Stack
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
              Modern, proven tools—chosen for{" "}
              <span className="font-serif italic font-normal text-accent">
                longevity
              </span>
              .
            </h2>
          </div>
          <p className="max-w-[390px] text-[15.5px] leading-[1.65] text-muted">
            Every technology listed here is actively used in our development
            workflow—no buzzword walls or unsupported claims.
          </p>
        </div>

        {/* Architectural Typographic Matrix */}
        <div className="divide-y divide-border-hair border-b border-border-hair">
          {technologyGroups.map((row) => (
            <div
              key={row.group}
              className="reveal-item grid gap-6 py-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-3 flex items-baseline gap-4">
                <span className="font-mono text-[11.5px] text-accent">
                  {row.index}
                </span>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-ink">
                  {row.group}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="text-[14.5px] leading-[1.6] text-muted">
                  {row.purpose}
                </p>
              </div>

              <div className="md:col-span-5 flex flex-wrap gap-2 md:justify-end">
                {row.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-hair bg-white px-4 py-1.5 font-mono text-[12px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-canvas"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
