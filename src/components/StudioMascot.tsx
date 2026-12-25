"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { STUDIO_EASE, STUDIO_SPRING } from "./motion/MotionProvider";

export type MascotMood =
  | "idle"
  | "strategy"
  | "mobile"
  | "stack"
  | "speed"
  | "usability"
  | "security"
  | "access"
  | "delivery";

const MOOD_CAPTIONS: Record<MascotMood, string> = {
  idle: "Psst — hover a row!",
  strategy: "Zero recycled templates.",
  mobile: "Designed for thumbs first.",
  stack: "Built to last & scale.",
  speed: "Trim, fast, 60 FPS.",
  usability: "Smooth on every width.",
  security: "Locked down properly.",
  access: "Talk straight to the dev.",
  delivery: "Shipped clean & on time.",
};

interface StudioMascotProps {
  mood: MascotMood;
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Original Karya Studio illustrated character: "Kari", a minimalist
 * geometric drafting sprite in the exact studio palette (#111110, #F6F4EF, #E05A3D).
 * - Eyes track the pointer inside the parent section using motion values (zero re-renders).
 * - Reacts playfully with a caption pill when hovering/focusing client-love rows.
 * - Gentle bounce + wink/hop when clicked or tapped.
 */
export function StudioMascot({ mood, containerRef }: StudioMascotProps) {
  const mascotRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hopCount, setHopCount] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 320, damping: 24, mass: 0.4 });
  const eyeY = useSpring(rawEyeY, { stiffness: 320, damping: 24, mass: 0.4 });

  // Cursor-tracking pupils inside the WhyChooseUs section (desktop mouse only)
  useEffect(() => {
    const scope = containerRef.current;
    if (!scope || shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mascotRef.current) return;
      const rect = mascotRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.46;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxPull = 4.2;
      const strength = Math.min(dist / 160, 1) * maxPull;
      rawEyeX.set((dx / dist) * strength);
      rawEyeY.set((dy / dist) * strength);
    };

    const handleLeave = () => {
      rawEyeX.set(0);
      rawEyeY.set(0);
    };

    scope.addEventListener("pointermove", handlePointerMove, { passive: true });
    scope.addEventListener("pointerleave", handleLeave);
    return () => {
      scope.removeEventListener("pointermove", handlePointerMove);
      scope.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef, shouldReduceMotion, rawEyeX, rawEyeY]);

  // Occasional natural blink
  useEffect(() => {
    if (shouldReduceMotion) return;
    let blinkTimeout: number | undefined;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 140);
    }, 4200);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, [shouldReduceMotion]);

  const isExcited = mood !== "idle";
  const bodyTilt =
    mood === "speed"
      ? 5
      : mood === "mobile"
      ? -4
      : mood === "delivery"
      ? 3
      : mood === "access"
      ? -3
      : 0;

  return (
    <div className="relative flex flex-col items-start gap-3">
      {/* Speech Bubble Reaction */}
      <div className="min-h-[34px]">
        <AnimatePresence mode="wait">
          <m.div
            key={`${mood}-${hopCount}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium shadow-xs ${
              isExcited
                ? "border-accent/35 bg-accent text-canvas"
                : "border-border-hair bg-white text-ink-soft"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isExcited ? "bg-canvas" : "bg-accent"
              }`}
            />
            <span>{hopCount > 0 && mood === "idle" ? "High five! Ready to build?" : MOOD_CAPTIONS[mood]}</span>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Original Interactive Drafting Sprite Button */}
      <div
        ref={mascotRef}
        className="relative inline-flex items-end gap-4 rounded-2xl border border-border-hair bg-surface p-4 pr-6 shadow-[0_18px_40px_-26px_rgba(17,17,16,0.2)]"
      >
        <m.button
          type="button"
          onClick={() => setHopCount((c) => c + 1)}
          aria-label="Say hello to Kari, the Karya Studio mascot"
          data-cursor="WAVE"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: bodyTilt,
                  y: hopCount > 0 ? [0, -10, 0] : isExcited ? -3 : 0,
                }
          }
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          transition={STUDIO_SPRING}
          className="relative shrink-0 cursor-pointer focus-visible:outline-accent rounded-xl"
        >
          <svg
            width="104"
            height="104"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            {/* Soft drafting shadow on shelf */}
            <ellipse cx="60" cy="109" rx="34" ry="5" fill="#111110" fillOpacity="0.12" />

            {/* Terracotta compass-nib antenna */}
            <path
              d="M60 22V12"
              stroke="#111110"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="60" cy="10" r="6" fill="#E05A3D" />

            {/* Tiny waving drafting pencil arm (left) */}
            <g
              transform={
                mood === "strategy" || mood === "access" || hopCount % 2 === 1
                  ? "rotate(-18 22 68)"
                  : "rotate(8 22 68)"
              }
            >
              <rect x="8" y="61" width="16" height="8" rx="4" fill="#111110" />
              <circle cx="10" cy="65" r="3" fill="#E05A3D" />
            </g>

            {/* Right arm holding tiny stylus/dot */}
            <g transform={isExcited ? "rotate(16 98 68)" : "rotate(-6 98 68)"}>
              <rect x="96" y="61" width="16" height="8" rx="4" fill="#111110" />
              <polygon points="113,60 119,65 113,70" fill="#E05A3D" />
            </g>

            {/* Iconic rounded-square charcoal body (echoing Karya Studio logo mark!) */}
            <rect x="20" y="24" width="80" height="74" rx="22" fill="#111110" />

            {/* Terracotta editorial beret / stripe accent */}
            <path
              d="M34 24H86C93.732 24 100 30.268 100 38V39H20V38C20 30.268 26.268 24 34 24Z"
              fill="#B53D24"
            />

            {/* Cream visor / face plate */}
            <rect x="30" y="46" width="60" height="36" rx="14" fill="#F6F4EF" />

            {/* Tiny terracotta rosy cheeks */}
            <circle cx="39" cy="70" r="3.2" fill="#E05A3D" fillOpacity="0.45" />
            <circle cx="81" cy="70" r="3.2" fill="#E05A3D" fillOpacity="0.45" />

            {/* Cursor-tracking eyes */}
            <m.g
              style={{
                x: shouldReduceMotion ? 0 : eyeX,
                y: shouldReduceMotion ? 0 : eyeY,
              }}
            >
              {isBlinking ? (
                <>
                  <path
                    d="M42 61H52"
                    stroke="#111110"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M68 61H78"
                    stroke="#111110"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </>
              ) : mood === "security" ? (
                <>
                  <rect x="42" y="57" width="10" height="7" rx="3.5" fill="#111110" />
                  <rect x="68" y="57" width="10" height="7" rx="3.5" fill="#111110" />
                  <path d="M52 60H68" stroke="#111110" strokeWidth="2.5" />
                </>
              ) : (
                <>
                  <ellipse cx="47" cy="60" rx="5.2" ry={isExcited ? "6.2" : "5.2"} fill="#111110" />
                  <circle cx="48.8" cy="58.2" r="1.6" fill="#F6F4EF" />
                  <ellipse cx="73" cy="60" rx="5.2" ry={isExcited ? "6.2" : "5.2"} fill="#111110" />
                  <circle cx="74.8" cy="58.2" r="1.6" fill="#F6F4EF" />
                </>
              )}
            </m.g>

            {/* Expressive smile / reaction mouth */}
            {mood === "speed" ? (
              <path
                d="M55 71Q60 76 65 71"
                stroke="#111110"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : mood === "delivery" ? (
              <path
                d="M52 70Q60 79 68 70"
                stroke="#B53D24"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M54 71Q60 75 66 71"
                stroke="#111110"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}

            {/* Little drafting feet */}
            <rect x="38" y="96" width="14" height="9" rx="4.5" fill="#111110" />
            <rect x="68" y="96" width="14" height="9" rx="4.5" fill="#111110" />
          </svg>
        </m.button>

        {/* Minimal drafting label */}
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
            Studio Companion
          </p>
          <p className="text-[14px] font-semibold text-ink leading-tight">
            Meet Kari.
          </p>
          <p className="text-[12px] text-muted leading-snug max-w-[140px]">
            Tap to wave, or hover any principle to see what matters most.
          </p>
        </div>
      </div>
    </div>
  );
}
