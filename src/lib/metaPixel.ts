/**
 * Privacy-Safe Meta Pixel Helpers
 * -------------------------------
 * - Completely inactive when NEXT_PUBLIC_META_PIXEL_ID is empty or invalid.
 * - Never sends personal data (name, email, phone, business name, or message).
 * - Deduplicates repeated event calls using eventID and a per-session guard.
 */

import { hasConfiguredMetaPixel } from "@/config/site";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
    };
    _fbq?: unknown;
  }
}

export const CONSENT_STORAGE_KEY = "karya_analytics_consent_v1";

const firedEventKeys = new Set<string>();

function createEventId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function isTrackingReady(): boolean {
  return (
    typeof window !== "undefined" &&
    hasConfiguredMetaPixel() &&
    typeof window.fbq === "function"
  );
}

export function trackMetaPageViewOnce(): void {
  if (!isTrackingReady()) return;
  const key = `PageView:${window.location.pathname}`;
  if (firedEventKeys.has(key)) return;
  firedEventKeys.add(key);
  window.fbq?.("track", "PageView", {}, { eventID: createEventId("pv") });
}

export function trackMetaContact(placement: string, service?: string): void {
  if (!isTrackingReady()) return;
  const key = `Contact:${placement}:${service ?? "general"}`;
  if (firedEventKeys.has(key)) return;
  firedEventKeys.add(key);

  const safePayload: Record<string, string> = {
    content_name: placement,
  };
  if (service) {
    safePayload.content_category = service;
  }
  window.fbq?.("track", "Contact", safePayload, { eventID: createEventId("ct") });
}

export function trackMetaLead(service: string, deliveryMode: string): void {
  if (!isTrackingReady()) return;
  const key = `Lead:${service}:${deliveryMode}`;
  if (firedEventKeys.has(key)) return;
  firedEventKeys.add(key);

  window.fbq?.(
    "track",
    "Lead",
    {
      content_category: service,
      content_name: deliveryMode,
    },
    { eventID: createEventId("ld") }
  );
}

export function trackMetaCta(label: string, section: string): void {
  if (!isTrackingReady()) return;
  window.fbq?.("trackCustom", "CTAClick", {
    cta_label: label,
    section,
  });
}
