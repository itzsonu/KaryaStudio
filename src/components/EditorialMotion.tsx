"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { STUDIO_EASE } from "@/components/motion/MotionProvider";

/**
 * Horizontal architectural hairline divider that draws left-to-right on view.
 */
export function HairlineDivider({
  className,
  dark = false,
  delay = 0,
}: {
  className?: string;
  dark?: boolean;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full ${
          dark ? "bg-border-dark" : "bg-border-hair"
        } ${className ?? ""}`}
      />
    );
  }

  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: STUDIO_EASE }}
      className={`h-px w-full origin-left will-change-transform ${
        dark ? "bg-border-dark" : "bg-border-hair"
      } ${className ?? ""}`}
    />
  );
}

/**
 * Subtle scroll-linked vertical progress rail used beside sticky section headers.
 * Wraps the entire two-column grid so progress tracks reading position naturally.
 */
export function StickyProgressWrapper({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      {/* Subtle left architectural progress bar (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -left-5 top-2 bottom-2 w-[2px] overflow-hidden rounded-full bg-border-hair/60"
      >
        <m.div
          style={shouldReduceMotion ? { scaleY: 1 } : { scaleY }}
          className="h-full w-full origin-top rounded-full bg-accent/80 will-change-transform"
        />
      </div>
      {children}
    </div>
  );
}

/**
 * Subtle pointer-responsive 3D tilt container for desktop fine-pointer devices.
 * Uses motion values + springs so pointer movement causes zero React re-renders.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 3.2,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = isFinePointer && !shouldReduceMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * maxTilt * 2);
    rawRotateX.set(-py * maxTilt * 2);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: "1000px" }} className={className}>
      <m.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="will-change-transform"
      >
        {children}
      </m.div>
    </div>
  );
}

/**
 * Lightweight scroll-linked radial terracotta glow for FinalCTA (zero CSS blur cost).
 */
export function AmbientRadialGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.45, 1, 0.55]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1.06, 0.94]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <m.div
        style={{
          background:
            "radial-gradient(ellipse 680px 420px at 50% 50%, rgba(181, 61, 36, 0.28) 0%, rgba(181, 61, 36, 0.09) 42%, transparent 74%)",
          ...(shouldReduceMotion ? { opacity: 0.9 } : { opacity, scale }),
        }}
        className="absolute inset-0 will-change-transform"
      />
    </div>
  );
}

/**
 * Scroll-linked upward clip reveal for the oversized editorial footer wordmark.
 */
export function WordmarkParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [42, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.35, 0.88, 1]);

  if (shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <div ref={ref} className="overflow-hidden">
      <m.div style={{ y, opacity }} className="will-change-transform">
        {children}
      </m.div>
    </div>
  );
}
