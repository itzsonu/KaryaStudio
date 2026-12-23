"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { buildWhatsappUrl, siteConfig } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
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
        />
        <circle cx="46" cy="18" r="5" fill={dark ? "#B53D24" : "#E05A3D"} />
      </svg>
      <span
        className={`font-sans text-[15px] font-bold tracking-[0.12em] uppercase ${
          dark ? "text-canvas" : "text-ink"
        }`}
      >
        {siteConfig.brand.wordmark}
        <span className={`font-normal tracking-[0.04em] ml-1.5 text-[12px] ${dark ? "text-canvas/60" : "text-muted"}`}>
          STUDIO
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const whatsappUrl = buildWhatsappUrl();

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

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-canvas/92 backdrop-blur-md border-b border-border-hair py-3.5"
            : "bg-canvas/70 backdrop-blur-xs border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label={`${siteConfig.brand.name} home`}
            className="focus-visible:outline-accent"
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
                  className={`relative text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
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
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-whatsapp/30 bg-whatsapp/8 text-whatsapp transition-colors hover:bg-whatsapp hover:text-white"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </TrackedWhatsappLink>
            )}

            <a
              href="#contact"
              className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold tracking-[-0.01em] text-canvas transition-all duration-300 hover:bg-accent"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-hair bg-surface/60 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Mobile Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink text-canvas px-6 py-6 animate-panel-fade lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-border-dark pb-5">
            <BrandMark dark />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-dark text-canvas transition-colors hover:border-canvas"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col divide-y divide-border-dark py-6">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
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
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-border-dark pt-5">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-canvas px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-bright hover:text-canvas"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {whatsappUrl && (
              <TrackedWhatsappLink
                href={whatsappUrl}
                placement="mobile-menu"
                onClickAfter={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-canvas"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </TrackedWhatsappLink>
            )}
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.08em] text-canvas/45">
              {siteConfig.contact.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
