import { Award, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

const developerHighlights = [
  {
    label: "Frontend Engineering",
    detail: "React, Next.js, TypeScript, responsive layouts & reusable component systems.",
  },
  {
    label: "Backend & Security",
    detail: "Node.js, Express, Python, Flask, REST APIs, authentication, RBAC & CSRF validation.",
  },
  {
    label: "Databases & Cloud",
    detail: "PostgreSQL, Prisma, MongoDB, Mongoose, Docker, AWS, Vercel & Render.",
  },
] as const;

export function AboutDeveloper() {
  return (
    <section
      id="about"
      className="border-b border-border-hair bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-item mb-12">
          <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent">
            06 / About the Developer
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          {/* Left Architectural Identity Card (Real Photo slot ready via siteConfig) */}
          <div className="reveal-item lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border-dark bg-ink text-canvas shadow-[0_30px_65px_-34px_rgba(17,17,16,0.4)]">
              <div className="relative bg-dark-grid p-8 sm:p-10 border-b border-border-dark">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent-bright">
                    Founder &amp; Developer
                  </span>
                  <span className="font-mono text-[10.5px] text-canvas/45">
                    {siteConfig.founder.coordinates}
                  </span>
                </div>

                {/* Monogram centerpiece (zero fake stock/AI portrait) */}
                <div className="my-10 flex items-center justify-center sm:justify-start">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-border-dark bg-[#1A1A18]">
                    <span className="font-serif text-[72px] italic leading-none text-canvas tracking-[-0.04em]">
                      {siteConfig.founder.monogram}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-2 h-5 w-5 rounded-full border-4 border-ink bg-accent-bright"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] text-canvas">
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
          </div>

          {/* Right Editorial Narrative */}
          <div className="reveal-item lg:col-span-7">
            <h2 className="text-[clamp(1.9rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              A developer-led studio built on{" "}
              <span className="font-serif italic font-normal text-accent">
                clarity, engineering
              </span>
              , and direct accountability.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-muted max-w-[660px]">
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

            {/* Technical Capabilities Summary */}
            <div className="mt-9 grid gap-4 sm:grid-cols-3 border-t border-border-hair pt-7">
              {developerHighlights.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <p className="text-[14px] font-semibold text-ink">
                    {item.label}
                  </p>
                  <p className="text-[13px] leading-[1.58] text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Verified Credentials & Project Experience */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {siteConfig.founder.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start gap-3.5 rounded-xl border border-border-hair bg-canvas p-4"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-accent">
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
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 text-[13px] text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
              <span>
                Real project experience spans MERN collaboration workflows
                (FreelanceChain), keyboard-accessible interactive frontends, and
                TypeScript + PostgreSQL relational data layers.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
