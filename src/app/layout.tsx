import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { MetaPixel } from "@/components/MetaPixel";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { StudioCursor } from "@/components/StudioCursor";
import { resolveConfiguredSiteUrl, siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const configuredSiteUrl = resolveConfiguredSiteUrl();

export const viewport: Viewport = {
  themeColor: "#F6F4EF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(configuredSiteUrl ? { metadataBase: new URL(configuredSiteUrl) } : {}),
  title: `${siteConfig.brand.name} — Website Design & Full Stack Development`,
  description:
    "Developer-led web development studio in Bengaluru offering business website design, landing page development, e-commerce, and full-stack web applications across India.",
  keywords: [
    "Website Development",
    "Business Website Design",
    "Landing Page Development",
    "Full Stack Web Development",
    "Website Development in India",
    "Next.js developer Bengaluru",
    "Custom Web Applications",
  ],
  ...(configuredSiteUrl
    ? {
        alternates: {
          canonical: configuredSiteUrl,
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — Your Business Deserves More Than Just a Website`,
    description:
      "Fast, modern, mobile-first websites engineered to establish credibility and turn visitors into enquiries.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — Web Design & Development Studio`,
    description:
      "Business website design, landing pages, and full-stack web development built in Bengaluru, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.brand.name,
      description: siteConfig.brand.shortDescription,
      ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
      founder: {
        "@type": "Person",
        name: siteConfig.founder.name,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
    },
    {
      "@type": "Service",
      name: "Website Design & Full Stack Web Development",
      serviceType: [
        "Business Website Development",
        "Landing Page Development",
        "Portfolio Websites",
        "E-commerce Websites",
        "Custom Web Applications",
        "Website Redesign and Optimization",
      ],
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "Organization",
        name: siteConfig.brand.name,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink antialiased selection:bg-ink selection:text-canvas">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <StudioCursor />
          {children}
        </MotionProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
