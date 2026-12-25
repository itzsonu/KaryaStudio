import { siteConfig } from "@/config/site";

export type ProjectCategory =
  | "E-Commerce"
  | "Healthcare / E-Commerce"
  | "Real Estate"
  | "Full-Stack"
  | "Frontend"
  | "Backend / Data"
  | "Concept Demo";

export type ProjectClientType =
  | "Team-Developed"
  | "Demo Showcase"
  | "Client Work"
  | "Founder Project"
  | "Concept Demo";

export interface ProjectImageAsset {
  /** Local path under `/public`, e.g. `/projects/<slug>/cover.webp`. */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectMedia {
  cover?: ProjectImageAsset;
  mobile?: ProjectImageAsset;
  gallery: ReadonlyArray<ProjectImageAsset>;
}

export interface ProjectLinks {
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  clientType: ProjectClientType;
  year?: string;
  featured: boolean;
  statusLabel: string;
  summary: string;
  challenge?: string;
  solution?: string;
  outcomes?: ReadonlyArray<string>;
  highlights: ReadonlyArray<string>;
  deliverables?: ReadonlyArray<string>;
  visualIdentity?: ReadonlyArray<string>;
  stack: ReadonlyArray<string>;
  role: string;
  deploymentNote: string;
  media: ProjectMedia;
  links: ProjectLinks;
  isConcept: boolean;
  /** Optional fallback mockup key used while real screenshots are not yet supplied. */
  mockupKey?:
    | "freelancechain"
    | "interactive-portfolio"
    | "question-paper-hub"
    | "kofi-hearth-concept";
}

function optionalUrl(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  return value ? value : undefined;
}

/**
 * Canonical project portfolio dataset (11 entries total):
 * - 6 Team-Developed live websites
 * - 1 Demo Showcase (DemoProp)
 * - 3 Founder Projects (preserved)
 * - 1 Concept Demo (Kofi & Hearth Roastery — preserved)
 *
 * Image convention for real assets:
 *   public/projects/<slug>/cover.webp      (natural aspect ratio preserved)
 *   public/projects/<slug>/mobile.webp     (optional mobile preview)
 *   public/projects/<slug>/gallery-01.webp (optional gallery frames)
 *
 * Only verified project data belongs here. Do not fabricate descriptions,
 * technologies, frameworks, client claims, metrics, dates, or screenshots.
 */
export const projects: ReadonlyArray<ProjectItem> = [
  // ---------------------------------------------------------------------------
  // Team-Developed Websites & Demo Showcase (Phase 6.2)
  // ---------------------------------------------------------------------------
  {
    slug: "eraya-style",
    index: "01",
    title: "Eraya Style",
    subtitle: "Personalized jewelry & custom gifting e-commerce website",
    category: "E-Commerce",
    clientType: "Team-Developed",
    featured: true,
    statusLabel: "Team-Developed",
    summary:
      "An e-commerce website focused on personalized jewelry, customized gifts and premium gifting experiences.",
    highlights: [
      "Personalized jewelry.",
      "Custom gifting products.",
      "Product discovery.",
      "Search interface.",
      "Shopping bag.",
      "Promotional announcement bar.",
      "WhatsApp integration.",
      "Gifting-oriented presentation.",
    ],
    visualIdentity: [
      "White and deep burgundy palette",
      "Premium editorial presentation",
      "Serif typography",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · erayastyle.com",
    media: {
      cover: {
        src: "/projects/eraya-style/cover.webp",
        alt: "Eraya Style homepage showing personalized jewelry hero, burgundy announcement bar, serif wordmark, and gifting CTAs",
        width: 988,
        height: 853,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://www.erayastyle.com/",
    },
    isConcept: false,
  },
  {
    slug: "ruhil-residency-2",
    index: "02",
    title: "Ruhil Residency 2",
    subtitle: "Luxury residential development website",
    category: "Real Estate",
    clientType: "Team-Developed",
    featured: false,
    statusLabel: "Team-Developed",
    summary:
      "A residential development website presenting apartment information, amenities, floor plans and project details.",
    highlights: [
      "Project overview.",
      "Floor plans.",
      "Amenities.",
      "Gallery.",
      "Connectivity information.",
      "Contact and enquiry options.",
    ],
    visualIdentity: [
      "Dark luxury architecture",
      "Warm gold and maroon accents",
      "Serif typography",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · ruhilresidency2.com",
    media: {
      cover: {
        src: "/projects/ruhil-residency-2/cover.webp",
        alt: "Ruhil Residency 2 dark twilight architectural homepage with project headline, navigation, and apartment summary metrics",
        width: 1240,
        height: 855,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://www.ruhilresidency2.com/",
    },
    isConcept: false,
  },
  {
    slug: "dry-fruit-house",
    index: "03",
    title: "Dry Fruit House",
    subtitle: "Dry fruits, nuts & festive gifting e-commerce website",
    category: "E-Commerce",
    clientType: "Team-Developed",
    featured: false,
    statusLabel: "Team-Developed",
    summary:
      "An e-commerce website specializing in dry fruits, nuts, gifting products and festive hampers.",
    highlights: [
      "Product navigation.",
      "Festive product presentation.",
      "Locations section.",
      "Mobile-friendly navigation.",
    ],
    visualIdentity: [
      "Warm cream and deep maroon palette",
      "Festive product photography",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · dryfruithouse.com",
    media: {
      cover: {
        src: "/projects/dry-fruit-house/cover.webp",
        alt: "Dry Fruit House homepage featuring ornate festive gift boxes, brand header, and mobile-friendly bottom navigation bar",
        width: 973,
        height: 854,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://dryfruithouse.com/",
    },
    isConcept: false,
  },
  {
    slug: "24-realty",
    index: "04",
    title: "24 Realty",
    subtitle: "Residential & investment plots real estate website",
    category: "Real Estate",
    clientType: "Team-Developed",
    featured: false,
    statusLabel: "Team-Developed",
    summary:
      "A real estate website showcasing residential and investment property opportunities with property discovery and enquiry functionality.",
    highlights: [
      "Property navigation.",
      "Location-based discovery sections.",
      "Enquiry form.",
      "Explore Properties CTA.",
      "Talk to an Expert CTA.",
    ],
    visualIdentity: [
      "Deep navy twilight landscape photography",
      "Gold typography and crimson accents",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · 24realty.org",
    media: {
      cover: {
        src: "/projects/24-realty/cover.webp",
        alt: "24 Realty homepage with dusk landscape hero, gold and white headline, CTAs, and property enquiry card",
        width: 1247,
        height: 851,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://24realty.org/",
    },
    isConcept: false,
  },
  {
    slug: "esmart-healthcare",
    index: "05",
    title: "eSmart Healthcare",
    subtitle: "Healthcare supplies & medical equipment website",
    category: "Healthcare / E-Commerce",
    clientType: "Team-Developed",
    featured: false,
    statusLabel: "Team-Developed",
    summary:
      "A healthcare supplies and medical equipment website featuring product discovery, healthcare services and informational content.",
    highlights: [
      "Search interface.",
      "Product navigation.",
      "Services section.",
      "Informational pages.",
      "Healthcare trust indicators.",
      "WhatsApp support.",
    ],
    visualIdentity: [
      "Blue gradient with teal accents",
      "Crisp white navigation",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · esmarthealthcare.com",
    media: {
      cover: {
        src: "/projects/esmart-healthcare/cover.webp",
        alt: "eSmart Healthcare homepage showing blue gradient hero, product search, trust badges, and WhatsApp support button",
        width: 966,
        height: 782,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://esmarthealthcare.com/",
    },
    isConcept: false,
  },
  {
    slug: "kjs-township",
    index: "06",
    title: "KJ's Township",
    subtitle: "Industrial plotting development website",
    category: "Real Estate",
    clientType: "Team-Developed",
    featured: false,
    statusLabel: "Team-Developed",
    summary:
      "A website showcasing an industrial plotting development, project information and property enquiry opportunities.",
    highlights: [
      "Project information.",
      "Aerial hero presentation.",
      "Book a Visit CTA.",
      "Enquiry actions.",
      "Explore Project CTA.",
      "Gallery navigation.",
      "Contact navigation.",
    ],
    visualIdentity: [
      "Corporate light navigation",
      "Dramatic aerial imagery",
      "Clean typography",
    ],
    stack: [],
    role: "Website Design & Development (Team)",
    deploymentNote: "Live website · kjstownship.com",
    media: {
      cover: {
        src: "/projects/kjs-township/cover.webp",
        alt: "KJ's Township homepage featuring aerial industrial park photography, Book a Visit button, and enquiry CTAs",
        width: 965,
        height: 850,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://www.kjstownship.com/",
    },
    isConcept: false,
  },
  {
    slug: "demoprop",
    index: "07",
    title: "DemoProp",
    subtitle: "Interactive real estate portal demonstration",
    category: "Real Estate",
    clientType: "Demo Showcase",
    featured: false,
    statusLabel: "DEMO SHOWCASE",
    summary:
      "An interactive real estate portal demonstration showcasing property discovery, search and browsing experiences.",
    highlights: [
      "Property image carousel.",
      "Property search interface.",
      "Filters.",
      "Property type selection.",
      "Property category navigation.",
      "Special Offers section.",
      "Property promotion section.",
    ],
    visualIdentity: [
      "Clean modern interface",
      "Architectural photography",
      "Blue and teal accents",
    ],
    stack: [],
    role: "Real Estate Portal Demo Showcase",
    deploymentNote: "Demo showcase hosted on Render",
    media: {
      cover: {
        src: "/projects/demoprop/cover.webp",
        alt: "DemoProp real estate showcase homepage with architectural villa carousel, floating search bar, and property category grid",
        width: 1248,
        height: 857,
      },
      gallery: [],
    },
    links: {
      liveUrl: "https://demo-realestate-prop-demo.onrender.com/",
    },
    isConcept: false,
  },

  // ---------------------------------------------------------------------------
  // Existing Founder Projects & Concept Demo (Preserved)
  // ---------------------------------------------------------------------------
  {
    slug: "freelancechain",
    index: "08",
    title: "FreelanceChain Collaboration Platform",
    subtitle: "Multi-role MERN collaboration & milestone workspace",
    category: "Full-Stack",
    clientType: "Founder Project",
    featured: true,
    statusLabel: "Founder Project",
    summary:
      "A full-stack collaboration platform with three dedicated workspaces—for clients, freelancers, and administrators—featuring authenticated hiring flows, milestone management, and an interactive drag-and-drop task board.",
    highlights: [
      "Three role-specific workspaces with protected routes and RBAC.",
      "Cookie-based authentication with CSRF token validation.",
      "Authenticated hiring and milestone endpoints backed by MongoDB & Mongoose.",
      "Interactive drag-and-drop task board for day-to-day execution tracking.",
      "Google Gemini integrations for assisted platform workflows.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini",
      "Vercel",
      "Render",
    ],
    role: "Full Stack Development & Architecture",
    deploymentNote: "Frontend on Vercel · API on Render",
    media: {
      gallery: [],
    },
    links: {
      liveUrl: optionalUrl(siteConfig.projectUrls.freelanceChain.live),
      repoUrl: optionalUrl(siteConfig.projectUrls.freelanceChain.repo),
    },
    isConcept: false,
    mockupKey: "freelancechain",
  },
  {
    slug: "interactive-portfolio",
    index: "09",
    title: "Interactive Developer Portfolio",
    subtitle: "Three custom browser-native interactive experiences",
    category: "Frontend",
    clientType: "Founder Project",
    featured: false,
    statusLabel: "Founder Project",
    summary:
      "Built purely with semantic HTML, CSS, and JavaScript to demonstrate interactive UI thinking without heavy frameworks—featuring three distinct interactive tools with full keyboard accessibility.",
    highlights: [
      "Interactive Milestone Simulator for visualizing delivery steps.",
      "Azure Resource Explorer UI for structured cloud service discovery.",
      "Browser-native Memory Game engineered with responsive state handling.",
      "Accessible tab controls and full keyboard navigation support.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Accessible Tabs", "GitHub Pages"],
    role: "UI Design & Frontend Engineering",
    deploymentNote: "Automated GitHub Pages deployment",
    media: {
      gallery: [],
    },
    links: {
      liveUrl: optionalUrl(siteConfig.projectUrls.interactivePortfolio.live),
      repoUrl: optionalUrl(siteConfig.projectUrls.interactivePortfolio.repo),
    },
    isConcept: false,
    mockupKey: "interactive-portfolio",
  },
  {
    slug: "question-paper-hub",
    index: "10",
    title: "Question Paper Hub Data Layer",
    subtitle: "Relational PostgreSQL schema & TypeScript API foundation",
    category: "Backend / Data",
    clientType: "Founder Project",
    featured: false,
    statusLabel: "Founder Project",
    summary:
      "A structured backend data layer designed for reliability and clean querying—modeled in PostgreSQL with UUID primary keys, strict foreign-key constraints, targeted indexes, and service health endpoints.",
    highlights: [
      "Normalized relational database design in PostgreSQL.",
      "UUID primary keys and strict foreign-key integrity rules.",
      "Targeted query indexes to support fast lookups as data grows.",
      "TypeScript data layer with dedicated health-check endpoints.",
    ],
    stack: ["TypeScript", "PostgreSQL", "SQL", "Prisma", "REST APIs"],
    role: "Database Architecture & Backend Engineering",
    deploymentNote: "Backend data layer & health endpoints",
    media: {
      gallery: [],
    },
    links: {
      liveUrl: optionalUrl(siteConfig.projectUrls.questionPaperHub.live),
      repoUrl: optionalUrl(siteConfig.projectUrls.questionPaperHub.repo),
    },
    isConcept: false,
    mockupKey: "question-paper-hub",
  },
  {
    slug: "kofi-hearth-concept",
    index: "11",
    title: "Kofi & Hearth Roastery",
    subtitle: "Illustrative local café & hospitality website direction",
    category: "Concept Demo",
    clientType: "Concept Demo",
    featured: false,
    statusLabel: "CONCEPT DEMO",
    summary:
      "An illustrative concept preview showing how we craft atmospheric, mobile-first websites for independent cafés, restaurants, and local businesses running Instagram and Facebook ads.",
    highlights: [
      "Note: This is a fictional demonstration concept, not a commercial client project.",
      "Designed to demonstrate local-business visual storytelling and menu hierarchy.",
      "Includes quick table/location discovery and mobile-first WhatsApp ordering cues.",
    ],
    stack: [
      "Concept Exploration",
      "Editorial Layout",
      "Mobile-First UI",
      "Conversion UX",
    ],
    role: "Visual Concept Showcase",
    deploymentNote: "Illustrative studio demonstration only",
    media: {
      gallery: [],
    },
    links: {},
    isConcept: true,
    mockupKey: "kofi-hearth-concept",
  },
];

export const projectCategories: ReadonlyArray<"All" | ProjectCategory> = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem | undefined {
  if (projects.length <= 1) return undefined;
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return undefined;
  return projects[(idx + 1) % projects.length];
}

export function getPrevProject(currentSlug: string): ProjectItem | undefined {
  if (projects.length <= 1) return undefined;
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return undefined;
  return projects[(idx - 1 + projects.length) % projects.length];
}
