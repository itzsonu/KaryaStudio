import { marqueeItems } from "@/data/content";

export function MarqueeStrip() {
  return (
    <div
      aria-label="Core Studio Capabilities"
      className="marquee-wrapper overflow-hidden border-b border-border-dark bg-ink py-4 text-canvas"
    >
      <div className="animate-marquee flex items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2">
        {/* Primary track (accessible to screen readers) */}
        <div className="flex items-center shrink-0 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2">
          {marqueeItems.map((item) => (
            <div key={item} className="flex items-center shrink-0">
              <span className="whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.14em] text-canvas/85 px-6 sm:px-8">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-bright shrink-0"
              />
            </div>
          ))}
        </div>

        {/* Seamless duplicate track (hidden from assistive tech & reduced-motion users) */}
        <div
          aria-hidden="true"
          className="flex items-center shrink-0 motion-reduce:hidden"
        >
          {marqueeItems.map((item) => (
            <div key={`dup-${item}`} className="flex items-center shrink-0">
              <span className="whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.14em] text-canvas/85 px-6 sm:px-8">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-bright shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
