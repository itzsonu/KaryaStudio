import { marqueeItems } from "@/data/content";

export function MarqueeStrip() {
  const loopItems = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-label="Core Studio Capabilities"
      className="marquee-wrapper overflow-hidden border-b border-border-dark bg-ink py-4 text-canvas"
    >
      <div className="animate-marquee flex items-center">
        {loopItems.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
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
    </div>
  );
}
