import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  dark?: boolean;
  className?: string;
}

/**
 * Canonical Karya Studio brand lockup.
 * SVG geometry mirrors `public/logo-mark.svg` (512x512 scaled 1/8 to 64x64:
 * rx=14, strokeWidth=5, strokeLinecap="square", strokeLinejoin="miter",
 * terracotta dot #E05A3D). Subtle hover lift + dot pop via CSS only.
 */
export function BrandMark({ dark = false, className }: BrandMarkProps) {
  return (
    <span
      className={`group/brand inline-flex items-center gap-2.5 select-none ${
        className ?? ""
      }`}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/brand:scale-[1.06] motion-reduce:transition-none"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={dark ? "#F6F4EF" : "#111110"}
        />
        <path
          d="M19 18V46M19 32L37 18M25.5 27L40 46"
          stroke={dark ? "#111110" : "#F6F4EF"}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle
          cx="46"
          cy="18"
          r="5"
          fill="#E05A3D"
          className="origin-[46px_18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/brand:scale-[1.2] motion-reduce:transition-none"
        />
      </svg>
      <span
        className={`font-sans text-[15px] font-bold tracking-[0.12em] uppercase transition-colors duration-200 ${
          dark ? "text-canvas" : "text-ink"
        }`}
      >
        {siteConfig.brand.wordmark}
        <span
          className={`ml-1.5 text-[12px] font-normal tracking-[0.04em] transition-colors duration-200 ${
            dark
              ? "text-canvas/60 group-hover/brand:text-accent-bright"
              : "text-muted group-hover/brand:text-accent"
          }`}
        >
          STUDIO
        </span>
      </span>
    </span>
  );
}
