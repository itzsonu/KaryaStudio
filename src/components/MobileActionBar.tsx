"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/config/site";
import { STUDIO_EASE } from "./motion/MotionProvider";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = buildWhatsappUrl();

  useEffect(() => {
    let contactInView = false;
    let footerInView = false;

    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 460;
      setVisible(scrolledPastHero && !contactInView && !footerInView);
    };

    const contactEl = document.getElementById("contact");
    const footerEl = document.querySelector("footer");

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.target === contactEl) {
                  contactInView = entry.isIntersecting;
                } else if (entry.target === footerEl) {
                  footerInView = entry.isIntersecting;
                }
              });
              updateVisibility();
            },
            { threshold: 0.08 }
          )
        : null;

    if (observer) {
      if (contactEl) observer.observe(contactEl);
      if (footerEl) observer.observe(footerEl);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      observer?.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          role="region"
          aria-label="Quick contact actions"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.32, ease: STUDIO_EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border-hair bg-canvas/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md will-change-transform md:hidden"
        >
          <div className="mx-auto flex max-w-[480px] items-center gap-2.5">
            {whatsappUrl ? (
              <TrackedWhatsappLink
                href={whatsappUrl}
                placement="mobile-sticky-bar"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-[13.5px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-whatsapp-hover active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </TrackedWhatsappLink>
            ) : null}
            <a
              href="#contact"
              className="inline-flex min-h-[44px] flex-[1.2] items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3 text-[13.5px] font-semibold text-canvas transition-[background-color,transform] duration-200 hover:bg-accent active:scale-[0.98]"
            >
              <span>Start Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
