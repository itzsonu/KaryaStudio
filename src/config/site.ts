/**
 * Centralized Studio Configuration
 * --------------------------------
 * Public values read from NEXT_PUBLIC_* environment variables first,
 * falling back to safe empty strings so no fabricated phone numbers,
 * emails, domains, or tracking IDs ever appear in production.
 */

export interface SocialLinkConfig {
  label: string;
  href: string;
  handle: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    isPlaceholderName: boolean;
    shortDescription: string;
    heroAvailabilityLabel: string;
    siteUrl: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplayPlaceholder: string;
    whatsappDefaultMessage: string;
    email: string;
    emailDisplayPlaceholder: string;
    location: string;
    serviceArea: string;
  };
  analytics: {
    metaPixelId: string;
    requireConsent: boolean;
  };
  social: ReadonlyArray<SocialLinkConfig>;
  founder: {
    name: string;
    monogram: string;
    role: string;
    location: string;
    coordinates: string;
    education: string;
    photoUrl: string;
    certifications: ReadonlyArray<{ title: string; issuer: string }>;
  };
  projectUrls: {
    freelanceChain: { live: string; repo: string };
    interactivePortfolio: { live: string; repo: string };
    questionPaperHub: { live: string; repo: string };
  };
}

function normalizeUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim().replace(/\/+$/, "");
  if (!value) return "";
  if (value.startsWith("https://") || value.startsWith("http://")) {
    return value;
  }
  return `https://${value}`;
}

export const siteConfig: SiteConfig = {
  // Official brand identity
  brand: {
    name: "Karya Studio",
    wordmark: "KARYA",
    tagline: "Web Design & Development Studio",
    isPlaceholderName: false,
    shortDescription:
      "An independent, developer-led web studio in Bengaluru designing and building fast, modern, mobile-first websites for businesses, startups, and founders.",
    heroAvailabilityLabel: "Accepting new website projects",
    siteUrl: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
  },

  // Official public contact configuration (env vars override defaults if set)
  contact: {
    whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim() || "919939993890",
    whatsappDisplayPlaceholder: "+91 99399 93890",
    whatsappDefaultMessage:
      "Hello! I visited your website and I'm interested in getting a professional website developed for my business. Could we discuss my requirements?",

    email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || "forty5060@gmail.com",
    emailDisplayPlaceholder: "forty5060@gmail.com",

    location: "Bengaluru, India",
    serviceArea: "Available across India & remotely",
  },

  // Meta Pixel tracking configuration (disabled unless a valid numeric ID is set)
  analytics: {
    metaPixelId: (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim(),
    requireConsent: true,
  },

  // Social profiles (leave href empty until verified live URLs are supplied)
  social: [
    { label: "GitHub", href: "", handle: "@[your-github]" },
    { label: "LinkedIn", href: "", handle: "in/[your-linkedin]" },
    { label: "Instagram", href: "", handle: "@[your-instagram]" },
    { label: "Facebook", href: "", handle: "/[your-facebook]" },
  ],

  // Verified founder profile
  founder: {
    name: "Mritunjai Kumar",
    monogram: "MK",
    role: "Full Stack Developer",
    location: "Bengaluru, India",
    coordinates: "12.9716° N, 77.5946° E",
    education: "MCA Candidate, PES University — Cloud Computing Specialization",
    photoUrl: "", // TODO: Add verified local path in /public once ready
    certifications: [
      {
        title: "AWS Cloud Practitioner Essentials",
        issuer: "Amazon Web Services",
      },
      {
        title: "Gen AI Academy",
        issuer: "Google Cloud & Hack2Skill",
      },
    ],
  },

  // Editable project URLs (leave empty until verified live URLs are supplied)
  projectUrls: {
    freelanceChain: {
      live: "",
      repo: "",
    },
    interactivePortfolio: {
      live: "",
      repo: "",
    },
    questionPaperHub: {
      live: "",
      repo: "",
    },
  },
};

export function resolveConfiguredSiteUrl(): string {
  if (siteConfig.brand.siteUrl) return siteConfig.brand.siteUrl;
  const vercelProd = normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProd) return vercelProd;
  const vercelPreview = normalizeUrl(process.env.VERCEL_URL);
  if (vercelPreview) return vercelPreview;
  return "";
}

export function isValidWhatsappDigits(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return /^\d{8,15}$/.test(digits);
}

export function hasConfiguredWhatsapp(): boolean {
  return isValidWhatsappDigits(siteConfig.contact.whatsappNumber);
}

export function buildWhatsappUrl(message?: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!/^\d{8,15}$/.test(digits)) return null;
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildServiceWhatsappUrl(serviceTitle: string): string | null {
  return buildWhatsappUrl(
    `Hello! I visited your website and I'm interested in ${serviceTitle} for my business. Could we discuss my requirements and timeline?`
  );
}

export function hasConfiguredEmail(): boolean {
  return Boolean(
    siteConfig.contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contact.email)
  );
}

export function hasConfiguredMetaPixel(): boolean {
  return /^\d{10,20}$/.test(siteConfig.analytics.metaPixelId);
}

export function isSafeHttpUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
