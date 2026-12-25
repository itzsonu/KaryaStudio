"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { STUDIO_EASE } from "./motion/MotionProvider";

type CursorMode = "default" | "interactive" | "label";

/**
 * Context-aware desktop editorial cursor.
 * - Active only on fine-pointer hover devices (`(hover: hover) and (pointer: fine)`).
 * - Never hides the OS cursor globally so usability/accessibility stay 100%.
 * - Uses GPU-composited `x`/`y` transforms + springs (zero layout thrash).
 * - Uses refs to guard visibility/mode transitions so ordinary pointer movement
 *   triggers zero React re-renders.
 * - Displays subtle ring expansion on links/buttons and terracotta labeled pills
 *   (`VIEW`, `OPEN`, `EXPLORE`, `START`, `WAVE`, `NEXT`, `DRAG`, etc.) on
 *   elements with `data-cursor`.
 */
export function StudioCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string | null>(null);

  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");
  const labelRef = useRef<string | null>(null);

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

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = tagged?.getAttribute("data-cursor")?.trim() || null;

      if (nextLabel) {
        if (labelRef.current !== nextLabel) {
          labelRef.current = nextLabel;
          setLabel(nextLabel);
        }
        if (modeRef.current !== "label") {
          modeRef.current = "label";
          setMode("label");
        }
        return;
      }

      if (labelRef.current !== null) {
        labelRef.current = null;
        setLabel(null);
      }

      const interactive = target?.closest(
        "a[href], button:not([disabled]), [role='tab'], input, select, textarea"
      );
      const nextMode: CursorMode = interactive ? "interactive" : "default";
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      modeRef.current = "default";
      labelRef.current = null;
      setVisible(false);
      setMode("default");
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
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[90] will-change-transform transition-opacity duration-200 hidden lg:block"
    >
      <AnimatePresence mode="wait">
        {mode === "label" && label ? (
          <m.div
            key={`pill-${label}`}
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.76, opacity: 0 }}
            transition={{ duration: 0.16, ease: STUDIO_EASE }}
            className="flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-canvas shadow-[0_8px_22px_-6px_rgba(181,61,36,0.52)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-canvas" />
            <span>{label}</span>
          </m.div>
        ) : mode === "interactive" ? (
          <m.div
            key="interactive-ring"
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.16, ease: STUDIO_EASE }}
            className="h-7 w-7 rounded-full border border-accent/70 bg-accent/[0.06]"
          />
        ) : (
          <m.div
            key="dot"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.16, ease: STUDIO_EASE }}
            className="h-2.5 w-2.5 rounded-full border border-accent bg-accent/20"
          />
        )}
      </AnimatePresence>
    </m.div>
  );
}
