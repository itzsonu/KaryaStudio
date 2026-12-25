"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { STUDIO_EASE } from "./motion/MotionProvider";

/**
 * Context-aware desktop editorial cursor.
 * - Active only on fine-pointer hover devices (`(hover: hover) and (pointer: fine)`).
 * - Never hides the OS cursor globally so usability/accessibility stay 100%.
 * - Morphs into a sleek labeled terracotta pill when hovering elements with `data-cursor`.
 * - Zero React re-renders during mouse movement (uses motion values + springs).
 */
export function StudioCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || shouldReduceMotion) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = tagged?.getAttribute("data-cursor")?.trim() || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled, shouldReduceMotion, rawX, rawY]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{
        left: x,
        top: y,
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-1/2 will-change-transform transition-opacity duration-200 hidden lg:block"
    >
      <AnimatePresence mode="wait">
        {label ? (
          <m.div
            key={`pill-${label}`}
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.18, ease: STUDIO_EASE }}
            className="flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-canvas shadow-[0_8px_22px_-6px_rgba(181,61,36,0.55)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-canvas" />
            <span>{label}</span>
          </m.div>
        ) : (
          <m.div
            key="dot"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.18, ease: STUDIO_EASE }}
            className="h-2.5 w-2.5 rounded-full border border-accent bg-accent/20"
          />
        )}
      </AnimatePresence>
    </m.div>
  );
}
