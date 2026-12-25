import { technologyGroups } from "@/data/content";
import { HairlineDivider } from "./EditorialMotion";
import { Reveal } from "./motion/Reveal";

export function Technologies() {
  return (
    <section className="border-b border-border-hair bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14 flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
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
        </Reveal>

        <HairlineDivider />

        {/* Architectural Typographic Matrix */}
        <div>
          {technologyGroups.map((row, idx) => (
            <div key={row.group}>
              <Reveal delay={idx * 0.055} distance={16} duration={0.55}>
                <div className="group/row grid gap-6 py-8 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-3 flex items-baseline gap-4">
                    <span className="font-mono text-[11.5px] text-accent transition-transform duration-200 group-hover/row:translate-x-0.5">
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

                  {/* Subtle desktop sibling dimming on hover; calm static pills on touch */}
                  <div className="group/pills md:col-span-5 flex flex-wrap gap-2 md:justify-end">
                    {row.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-hair bg-white px-4 py-1.5 font-mono text-[12px] font-medium text-ink transition-[background-color,color,border-color,transform,opacity] duration-200 md:group-hover/pills:opacity-50 md:hover:!opacity-100 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-canvas"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <HairlineDivider delay={idx * 0.04} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
