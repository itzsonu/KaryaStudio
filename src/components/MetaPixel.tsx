"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { hasConfiguredMetaPixel, siteConfig } from "@/config/site";
import { CONSENT_STORAGE_KEY, trackMetaPageViewOnce } from "@/lib/metaPixel";

/**
 * Loads Meta Pixel ONLY when:
 * 1. A valid numeric NEXT_PUBLIC_META_PIXEL_ID is configured, AND
 * 2. The visitor has granted analytics consent (when requireConsent is enabled).
 */
export function MetaPixel() {
  const pixelEnabled = hasConfiguredMetaPixel();
  const [consent, setConsent] = useState<"unknown" | "accepted" | "declined">("unknown");

  useEffect(() => {
    if (!pixelEnabled) return;
    if (!siteConfig.analytics.requireConsent) {
      setConsent("accepted");
      return;
    }
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "accepted" || saved === "declined") {
        setConsent(saved);
      }
    } catch {
      setConsent("declined");
    }
  }, [pixelEnabled]);

  useEffect(() => {
    if (pixelEnabled && consent === "accepted") {
      trackMetaPageViewOnce();
    }
  }, [pixelEnabled, consent]);

  if (!pixelEnabled) return null;

  const handleChoice = (choice: "accepted" | "declined") => {
    setConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <>
      {consent === "accepted" && (
        <Script
          id="meta-pixel-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${siteConfig.analytics.metaPixelId}');
              fbq('track', 'PageView');
            `,
          }}
        />
      )}

      {siteConfig.analytics.requireConsent && consent === "unknown" && (
        <div
          role="region"
          aria-label="Analytics consent"
          className="fixed bottom-20 left-4 right-4 z-[60] mx-auto max-w-[460px] rounded-2xl border border-border-hair bg-white/98 p-4 shadow-xl backdrop-blur-md md:bottom-5 md:left-auto md:right-5"
        >
          <p className="text-[12.5px] leading-[1.55] text-ink-soft">
            We use Meta Pixel analytics only with your permission to measure ad
            performance. No enquiry form text is ever shared.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="rounded-full bg-ink px-4 py-1.5 text-[12px] font-semibold text-canvas hover:bg-accent cursor-pointer"
            >
              Allow
            </button>
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="rounded-full border border-border-hair px-4 py-1.5 text-[12px] font-semibold text-ink-soft hover:border-ink cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
