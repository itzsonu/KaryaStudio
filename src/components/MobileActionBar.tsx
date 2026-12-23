"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/config/site";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = buildWhatsappUrl();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-hair bg-canvas/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-[480px] items-center gap-2.5">
        {whatsappUrl ? (
          <TrackedWhatsappLink
            href={whatsappUrl}
            placement="mobile-sticky-bar"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-[13.5px] font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </TrackedWhatsappLink>
        ) : null}
        <a
          href="#contact"
          className="inline-flex flex-[1.2] items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3 text-[13.5px] font-semibold text-canvas"
        >
          <span>Start Project</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
