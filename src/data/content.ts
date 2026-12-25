export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const audienceTags = [
  "Small & Medium Businesses",
  "Startups & Founders",
  "Local Shops",
  "Cafés & Restaurants",
  "Personal Brands",
  "Consultants",
  "Website Redesigns",
] as const;

export const marqueeItems = [
  "Business Websites",
  "High-Converting Landing Pages",
  "Mobile-First Engineering",
  "Custom Web Applications",
  "E-Commerce Experiences",
  "Website Redesigns",
  "Performance-Focused Builds",
  "Direct Developer Communication",
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  businessValue: string[];
  idealFor: string;
  ctaLabel: string;
  variant: "featured-light" | "contrast-dark" | "linen" | "wide-store" | "blueprint" | "accent-rule";
}

export const services: ServiceItem[] = [
  {
    id: "business-website",
    index: "01",
    title: "Business Website Development",
    shortTitle: "Business Websites",
    tagline: "Turn first impressions into credible enquiries.",
    description:
      "Multi-page websites designed around your services, positioning, and customer journey—built so local businesses and growing companies look established from day one.",
    businessValue: [
      "Clear service positioning & lead paths",
      "Responsive across phone, tablet & desktop",
      "Semantic SEO foundations",
    ],
    idealFor: "SMEs, local businesses, agencies, service providers",
    ctaLabel: "Plan a business website",
    variant: "featured-light",
  },
  {
    id: "landing-page",
    index: "02",
    title: "Landing Page Development",
    shortTitle: "Landing Pages",
    tagline: "Built for Meta Ads and focused conversion.",
    description:
      "Fast, distraction-free campaign pages engineered for Instagram and Facebook ad traffic—helping visitors understand your offer within seconds and reach out immediately.",
    businessValue: [
      "Above-the-fold clarity on mobile screens",
      "Direct WhatsApp & enquiry form routing",
      "Fast load times for paid click retention",
    ],
    idealFor: "Ad campaigns, launches, offers, consultations",
    ctaLabel: "Launch a landing page",
    variant: "contrast-dark",
  },
  {
    id: "portfolio-website",
    index: "03",
    title: "Portfolio Websites",
    shortTitle: "Portfolio Websites",
    tagline: "Present your work with editorial restraint.",
    description:
      "Tailored personal websites for founders, consultants, creatives, and professionals who need a distinctive digital presence instead of a recycled link-in-bio page.",
    businessValue: [
      "Story-first case study presentation",
      "Typography-led visual hierarchy",
      "Simple content updates as you grow",
    ],
    idealFor: "Professionals, coaches, creatives, independent builders",
    ctaLabel: "Build a portfolio",
    variant: "linen",
  },
  {
    id: "ecommerce-website",
    index: "04",
    title: "E-commerce Websites",
    shortTitle: "E-commerce",
    tagline: "Clean storefronts engineered for confident buying.",
    description:
      "Structured product catalogs, intuitive filtering, clear product pages, and smooth mobile checkout journeys designed to reduce friction from discovery to order.",
    businessValue: [
      "Mobile-first browsing & product detail UX",
      "Fast image loading & clear pricing hierarchy",
      "Scalable catalog & backend architecture",
    ],
    idealFor: "Retail brands, D2C founders, local shops going online",
    ctaLabel: "Discuss an online store",
    variant: "wide-store",
  },
  {
    id: "custom-web-app",
    index: "05",
    title: "Custom Web Applications",
    shortTitle: "Custom Web Apps",
    tagline: "Full-stack systems tailored to how you operate.",
    description:
      "Authenticated dashboards, client portals, role-based workspaces, REST APIs, and database-backed tools engineered with modern full-stack practices.",
    businessValue: [
      "Role-based access & secure authentication",
      "Clean relational or document data models",
      "Production API & cloud deployment setup",
    ],
    idealFor: "Startups, internal tools, booking & collaboration platforms",
    ctaLabel: "Scope a web application",
    variant: "blueprint",
  },
  {
    id: "redesign-optimization",
    index: "06",
    title: "Website Redesign & Optimization",
    shortTitle: "Redesign & Optimization",
    tagline: "Bring outdated websites up to modern standards.",
    description:
      "Re-architect slow, cluttered, or mobile-unfriendly sites with sharper visual hierarchy, cleaner code, improved responsiveness, and clearer conversion pathways.",
    businessValue: [
      "Visual & UX modernization",
      "Layout fixes & mobile responsiveness",
      "Asset cleanup & performance engineering",
    ],
    idealFor: "Existing businesses ready to upgrade their online image",
    ctaLabel: "Upgrade my website",
    variant: "accent-rule",
  },
];

export const whyChooseUs = [
  {
    index: "01",
    title: "Design tailored to business requirements",
    description:
      "Every layout, headline hierarchy, and call-to-action is structured around what your visitors actually need to decide—not recycled agency templates.",
    tag: "Strategy",
  },
  {
    index: "02",
    title: "Mobile-first development",
    description:
      "Most Facebook and Instagram ad clicks happen on smartphones. Every breakpoint is designed intentionally for thumb reach, legibility, and zero overflow.",
    tag: "Mobile UX",
  },
  {
    index: "03",
    title: "Modern technology stack",
    description:
      "Built on maintainable foundations—React, Next.js, TypeScript, Node.js, PostgreSQL, and MongoDB—so your site can evolve with your business.",
    tag: "Architecture",
  },
  {
    index: "04",
    title: "Performance-conscious implementation",
    description:
      "Lightweight dependencies, efficient font loading, responsive sizing, and clean markup keep pages crisp even on average mobile connections.",
    tag: "Speed",
  },
  {
    index: "05",
    title: "Responsive user experience",
    description:
      "Fluid grids, considered spacing, and accessible interaction states ensure a consistent experience from compact phones to widescreen displays.",
    tag: "Usability",
  },
  {
    index: "06",
    title: "Secure backend capabilities",
    description:
      "When your project requires logins, dashboards, or APIs, we implement proven authentication, role-based access control, CSRF protection, and clean schemas.",
    tag: "Security",
  },
  {
    index: "07",
    title: "Direct developer communication",
    description:
      "You speak directly with Mritunjai—the engineer designing and building your website—keeping requirements clear and feedback loops fast.",
    tag: "Access",
  },
  {
    index: "08",
    title: "Professional project delivery",
    description:
      "Defined milestones, responsive QA checks, clean code handoff, and deployment support give you a dependable path from initial idea to launch.",
    tag: "Delivery",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    summary: "Understanding the business, requirements, and objectives.",
    details:
      "We start with a focused conversation covering your audience, offer, reference tastes, required pages or features, and how visitors should contact you.",
    deliverable: "Scope brief & site structure outline",
  },
  {
    step: "02",
    title: "Strategy and Design",
    summary: "Planning the structure, visual identity, and user experience.",
    details:
      "Before engineering begins, we map section hierarchy, typography, color direction, responsive breakpoints, and conversion pathways across desktop and mobile.",
    deliverable: "Layout architecture & visual direction",
  },
  {
    step: "03",
    title: "Development",
    summary: "Building the frontend and required backend functionality.",
    details:
      "Clean, modular components, semantic HTML, responsive styling, purposeful motion, and any APIs, authentication, or database integrations your project needs.",
    deliverable: "Working staging preview",
  },
  {
    step: "04",
    title: "Testing and Refinement",
    summary: "Checking responsiveness, usability, and functionality.",
    details:
      "We review layouts across phone, tablet, and desktop widths, verify forms and interactive states, tune asset loading, and refine small visual details.",
    deliverable: "QA-checked release candidate",
  },
  {
    step: "05",
    title: "Launch",
    summary: "Deployment, handover, and launch support.",
    details:
      "We deploy cleanly on platforms like Vercel, verify SEO metadata and mobile experience, hand over project documentation, and remain available for initial launch support.",
    deliverable: "Live deployment & clean handover",
  },
] as const;

export const technologyGroups = [
  {
    index: "01",
    group: "Frontend",
    purpose: "Fast, responsive interfaces crafted for clarity and strong first impressions.",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    index: "02",
    group: "Backend",
    purpose: "Reliable APIs, authentication flows, role-based access, and secure business logic.",
    items: ["Node.js", "Express.js", "Python", "Flask"],
  },
  {
    index: "03",
    group: "Database",
    purpose: "Clean, structured data storage designed for integrity and predictable querying.",
    items: ["MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    index: "04",
    group: "Infrastructure",
    purpose: "Modern deployment workflows, version control, and cloud-ready foundations.",
    items: ["Docker", "AWS", "Vercel", "GitHub"],
  },
] as const;

export const projectTypeOptions = [
  "Business Website Development",
  "Landing Page Development",
  "Portfolio Websites",
  "E-commerce Websites",
  "Custom Web Applications",
  "Website Redesign and Optimization",
  "Not sure yet — let's discuss",
] as const;

export const budgetOptions = [
  "Under ₹25k",
  "₹25k – ₹50k",
  "₹50k – ₹1L",
  "₹1L+",
  "Prefer to discuss",
] as const;
