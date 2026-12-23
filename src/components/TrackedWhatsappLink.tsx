"use client";

import type { ReactNode } from "react";
import { trackMetaContact } from "@/lib/metaPixel";

interface TrackedWhatsappLinkProps {
  href: string;
  placement: string;
  service?: string;
  className?: string;
  ariaLabel?: string;
  onClickAfter?: () => void;
  children: ReactNode;
}

export function TrackedWhatsappLink({
  href,
  placement,
  service,
  className,
  ariaLabel,
  onClickAfter,
  children,
}: TrackedWhatsappLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={() => {
        trackMetaContact(placement, service);
        onClickAfter?.();
      }}
    >
      {children}
    </a>
  );
}
