import { Award, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HairlineDivider, TiltCard } from "./EditorialMotion";
import { Reveal } from "./motion/Reveal";

const developerHighlights = [
  {
    index: "01",
    label: "Frontend Engineering",
    detail:
      "React, Next.js, TypeScript, responsive layouts & reusable component systems.",
  },
  {
    index: "02",
    label: "Backend & Security",
    detail:
      "Node.js, Express, Python, Flask, REST APIs, authentication, RBAC & CSRF validation.",
  },
  {
    index: "03",
    label: "Databases & Cloud",
    detail:
      "PostgreSQL, Prisma, MongoDB, Mongoose, Docker, AWS, Vercel & Render.",
  },
] as const;

export function AboutDeveloper() {
  return (
    <section
      id="about"
      className="border-b border-border-hair bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Bold Editorial Masthead Bar */}
        <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink pb-5" distance={12}>
          <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
            06 / About the Developer
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Developer-Led · {siteConfig.founder.location}
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left Monumental Dark Monogram Poster */}
          <Reveal className="lg:col-span-5" delay={0.05} distance={24}>
            <TiltCard maxTilt={3}>
              <div className="relative overflow-hidden rounded-2xl border border-border-dark bg-ink text-canvas shadow-[0_36px_80px_-34px_rgba(17,17,16,0.52)]">
                {/* Corner drafting crosshairs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-6 w-6 border-r border-t border-canvas/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 bottom-5 h-6 w-6 border-b border-l border-canvas/20"
                />

                <div className="relative bg-dark-grid p-8 sm:p-10 border-b border-border-dark">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-bright">
                      Founder &amp; Engineer
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[9.5px] sm:text-[10.5px] text-canvas/45">
                      {siteConfig.founder.coordinates}
                    </span>
                  </div>

                  {/* Sculptural Monogram Centerpiece (zero fake stock/AI portrait) */}
                  <div className="my-12 flex items-center justify-center">
                    <div className="group/mono relative flex h-48 w-48 items-center justify-center rounded-full border border-border-dark bg-[#1A1917] transition-colors duration-300 hover:border-accent-bright/45">
                      <span
                        aria-hidden="true"
                        className="absolute inset-3 rounded-full border border-dashed border-canvas/12"
                      />
                      <span className="font-serif text-[92px] italic leading-none text-canvas tracking-[-0.04em] transition-transform duration-300 group-hover/mono:scale-105">
                        {siteConfig.founder.monogram}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-5 flex h-5 w-5 items-center justify-center"
                      >
                        <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-accent-bright opacity-35" />
                        <span className="relative inline-flex h-5 w-5 rounded-full border-4 border-ink bg-accent-bright" />
                      </span>
                    </div>
                  </div>

                  <div className="text-center sm:text-left">
                    <h3 className="text-[30px] sm:text-[36px] font-semibold tracking-[-0.035em] text-canvas">
                      {siteConfig.founder.name}
                    </h3>
                    <p className="mt-1 text-[15px] text-canvas/70">
                      {siteConfig.founder.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-6 sm:p-8 text-[13.5px]">
                  <div className="flex items-start gap-3 text-canvas/80">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                    <span>{siteConfig.founder.location}</span>
                  </div>
                  <div className="flex items-start gap-3 text-canvas/80">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                    <span>{siteConfig.founder.education}</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Right Editorial Narrative & Rule-Based Credentials */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08} distance={20}>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.9rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-ink">
                A developer-led studio built on{" "}
                <span className="font-serif italic font-normal text-accent">
                  clarity, engineering
                </span>
                , and direct accountability.
              </h2>
            </Reveal>

            <Reveal delay={0.14} distance={16}>
              <div className="mt-7 space-y-4 text-[16.5px] leading-[1.74] text-muted max-w-[64ch]">
                <p>
                  Behind {siteConfig.brand.name} is{" "}
                  <strong className="font-semibold text-ink">
                    {siteConfig.founder.name}
                  </strong>
                  , a Bengaluru-based Full Stack Developer focused on building
                  modern websites and web applications that look sharp, load fast,
                  and support real business goals.
                </p>
                <p>
                  My approach starts with how your visitors think—especially on
                  mobile screens arriving from Instagram and Facebook ads—and
                  connects thoughtful layout design with dependable engineering
                  underneath. Whether it&apos;s a focused business website or a
                  role-based full-stack platform, every project is structured for
                  readability, responsiveness, and long-term maintainability.
                </p>
              </div>
            </Reveal>

            {/* Hairline Technical Capability Matrix */}
            <div className="mt-10">
              <HairlineDivider />
              {developerHighlights.map((item, idx) => (
                <div key={item.label}>
                  <Reveal
                    delay={0.16 + idx * 0.05}
                    distance={14}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-[11px] text-accent sm:col-span-1">
                      {item.index}
                    </span>
                    <p className="text-[15px] font-semibold text-ink sm:col-span-4">
                      {item.label}
                    </p>
                    <p className="text-[14px] leading-[1.6] text-muted sm:col-span-7">
                      {item.detail}
                    </p>
                  </Reveal>
                  <HairlineDivider delay={0.14 + idx * 0.04} />
                </div>
              ))}
            </div>

            {/* Verified Credentials */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {siteConfig.founder.certifications.map((cert, idx) => (
                <Reveal
                  key={cert.title}
                  delay={0.22 + idx * 0.06}
                  distance={14}
                >
                  <div className="group flex h-full items-start gap-3.5 rounded-xl border border-border-hair bg-canvas p-4 transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_14px_30px_-20px_rgba(17,17,16,0.22)]">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-accent-bright transition-transform duration-250 group-hover:scale-105">
                      <Award className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-ink leading-snug">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28} distance={10}>
              <div className="mt-7 flex items-start gap-2.5 text-[13.5px] text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                <span>
                  Real project experience spans MERN collaboration workflows
                  (FreelanceChain), keyboard-accessible interactive frontends, and
                  TypeScript + PostgreSQL relational data layers.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
