import { siteConfig } from "@/config/site";

export type ProjectCategory =
  | "Full-Stack"
  | "Frontend"
  | "Backend / Data"
  | "Concept Demo";

export type ProjectClientType =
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
 * Canonical project portfolio dataset.
 * ----------------------------------
 * Image convention for real assets (added when verified screenshots are supplied):
 *   public/projects/<slug>/cover.webp      (desktop hero, 16:10 recommended)
 *   public/projects/<slug>/mobile.webp     (optional mobile preview)
 *   public/projects/<slug>/gallery-01.webp (optional gallery frames)
 *
 * Only verified project data belongs here. Do not fabricate descriptions,
 * client claims, metrics, dates, technologies, or screenshots.
 */
export const projects: ReadonlyArray<ProjectItem> = [
  {
    slug: "freelancechain",
    index: "01",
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
    index: "02",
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
    index: "03",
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
    index: "04",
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
