"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { buildWhatsappUrl, siteConfig } from "@/config/site";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { BrandMark } from "./BrandMark";
import { MagneticButton } from "./motion/MagneticButton";
import { STUDIO_EASE } from "./motion/MotionProvider";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  const whatsappUrl = buildWhatsappUrl();

  useFocusTrap({
    isOpen: menuOpen,
    containerRef: drawerRef,
    onClose: closeMenu,
    returnFocusRef: menuButtonRef,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.replace("#", "")))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Fixed height (py-4) eliminates layout shift during scroll */}
      <m.header
        initial={{ y: -8, opacity: 0.96 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: STUDIO_EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b py-4 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-border-hair bg-canvas/94 shadow-[0_1px_12px_-6px_rgba(17,17,16,0.12)]"
            : "border-transparent bg-canvas/72"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label={`${siteConfig.brand.name} home`}
            className="transition-opacity duration-200 hover:opacity-80 focus-visible:outline-accent"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <m.span
                      layoutId="nav-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                        mass: 0.6,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {whatsappUrl && (
              <TrackedWhatsappLink
                href={whatsappUrl}
                placement="navbar"
                ariaLabel="Chat on WhatsApp"
                className="group hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-whatsapp/30 bg-whatsapp/8 text-whatsapp transition-[background-color,color,transform] duration-200 hover:bg-whatsapp hover:text-white active:scale-95"
              >
                <MessageCircle className="h-4.5 w-4.5 transition-transform duration-200 group-hover:-rotate-6" />
              </TrackedWhatsappLink>
            )}

            <MagneticButton
              strength={0.18}
              maxOffset={5}
              className="hidden sm:inline-block"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold tracking-[-0.01em] text-canvas transition-[background-color,transform,box-shadow] duration-300 hover:bg-accent hover:shadow-[0_10px_22px_-12px_rgba(181,61,36,0.55)] active:scale-[0.97]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-dialog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-hair bg-surface/60 text-ink transition-[border-color,background-color,transform] duration-200 hover:border-ink active:scale-95 lg:hidden cursor-pointer"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Minimal scroll-linked editorial reading progress hairline */}
        {!shouldReduceMotion && (
          <m.div
            aria-hidden="true"
            style={{ scaleX: progressScale }}
            className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] origin-left bg-accent/85 will-change-transform"
          />
        )}
      </m.header>

      {/* Full-screen Editorial Mobile Menu with smooth enter/exit & staggered links */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-navigation-dialog"
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: "-3%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-2%" }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink text-canvas px-6 py-6 lg:hidden focus:outline-none"
          >
            <div className="flex items-center justify-between border-b border-border-dark pb-5">
              <BrandMark dark />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-dark text-canvas transition-[border-color,transform] duration-200 hover:border-canvas active:scale-95 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation Links"
              className="my-auto flex flex-col divide-y divide-border-dark py-6"
            >
              {navLinks.map((link, idx) => (
                <m.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.05 + idx * 0.04,
                    ease: STUDIO_EASE,
                  }}
                  className="group flex items-baseline justify-between py-4 text-canvas transition-colors hover:text-accent-bright"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-canvas/45">
                      0{idx + 1}
                    </span>
                    <span className="text-[32px] font-semibold leading-none tracking-[-0.03em]">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-canvas/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-bright" />
                </m.a>
              ))}
            </nav>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, delay: 0.24, ease: STUDIO_EASE }}
              className="space-y-3 border-t border-border-dark pt-5"
            >
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-canvas px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-bright hover:text-canvas"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {whatsappUrl && (
                <TrackedWhatsappLink
                  href={whatsappUrl}
                  placement="mobile-menu"
                  onClickAfter={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-whatsapp-hover"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </TrackedWhatsappLink>
              )}
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.08em] text-canvas/45">
                {siteConfig.contact.location}
              </p>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
