import { Reveal } from "./motion/Reveal";

/**
 * Wide, softly rounded heart-inspired contour tuned specifically for the
 * 640x478 (1.33891) Tom & Jerry hug animation so both characters' faces,
 * ears, and expressions stay comfortably visible inside the frame.
 */
const HEART_PATH =
  "M 50 93 C 46 90 10 68 5 41 C 1 20 14 6 30 6 C 40 6 46 12 50 20 C 54 12 60 6 70 6 C 86 6 99 20 95 41 C 90 68 54 90 50 93 Z";

export function ClientLoveSection() {
  return (
    <section
      aria-labelledby="client-love-heading"
      className="relative overflow-hidden border-b border-border-dark bg-ink bg-dark-grid py-24 sm:py-32 lg:py-40 text-canvas"
    >
      {/* Subtle warm terracotta radial ambient glow behind the heart centrepiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 50% 54%, rgba(224, 90, 61, 0.14), rgba(181, 61, 36, 0.05) 52%, transparent 78%)",
        }}
      />

      {/* Shared inline SVG clipPath scaled smoothly via objectBoundingBox */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="karya-heart-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0.93 C 0.46 0.90 0.10 0.68 0.05 0.41 C 0.01 0.20 0.14 0.06 0.30 0.06 C 0.40 0.06 0.46 0.12 0.50 0.20 C 0.54 0.12 0.60 0.06 0.70 0.06 C 0.86 0.06 0.99 0.20 0.95 0.41 C 0.90 0.68 0.54 0.90 0.50 0.93 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial top metadata hairline */}
        <Reveal
          distance={12}
          duration={0.5}
          className="mb-14 sm:mb-20 flex items-center justify-between gap-4 border-b border-border-dark pb-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-canvas/45"
        >
          <span>Studio Note</span>
          <span className="text-accent-bright">Crafted to be loved</span>
        </Reveal>

        {/* Centrepiece: Our clients [Heart GIF] us */}
        <Reveal distance={22} delay={0.06} duration={0.68}>
          <h2
            id="client-love-heading"
            className="flex items-center justify-center gap-x-2.5 sm:gap-x-6 lg:gap-x-10 text-center"
          >
            <span className="text-[clamp(1.4rem,4.9vw,4.9rem)] font-semibold leading-none tracking-[-0.045em] text-canvas whitespace-nowrap">
              Our clients
            </span>

            {/* Heart-framed animated GIF centrepiece */}
            <span className="group relative inline-flex shrink-0 w-[144px] min-[390px]:w-[162px] sm:w-[215px] md:w-[250px] lg:w-[310px] aspect-[640/478] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.045] hover:-rotate-1 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:rotate-0">
              {/* Soft outer halo glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-accent-bright/18 blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
              />

              {/* Masked animated media (prefers-reduced-motion serves static poster) */}
              <span
                className="relative block h-full w-full bg-[#1C1A18]"
                style={{
                  clipPath: "url(#karya-heart-clip)",
                  WebkitClipPath: "url(#karya-heart-clip)",
                }}
              >
                <picture className="block h-full w-full">
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet="/our-clients-love-poster.webp"
                    type="image/webp"
                  />
                  <source
                    srcSet="/our-clients-love.webp"
                    type="image/webp"
                  />
                  <img
                    src="/our-clients-love.gif"
                    alt="Tom gently hugging and smiling at Jerry inside a heart-shaped frame, representing the warm partnership between Karya Studio and the people we build for"
                    width={640}
                    height={478}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_30%]"
                  />
                </picture>
              </span>

              {/* Crisp editorial heart outline accent */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-accent-bright/55 transition-colors duration-500 group-hover:text-accent-bright motion-reduce:transition-none"
              >
                <path
                  d={HEART_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>

            <span className="font-serif italic font-normal text-[clamp(1.65rem,5.4vw,5.4rem)] leading-none tracking-[-0.02em] text-accent-bright whitespace-nowrap">
              us
            </span>
          </h2>
        </Reveal>

        <Reveal
          distance={14}
          delay={0.14}
          duration={0.55}
          className="mt-10 sm:mt-14 text-center"
        >
          <p className="mx-auto max-w-[46ch] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-canvas/60">
            Thoughtful communication, honest code, and direct care—so building
            a website feels genuinely enjoyable from first chat to launch day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
