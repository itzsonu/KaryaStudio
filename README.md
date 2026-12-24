# Karya Studio

> **Your Business Deserves More Than Just a Website.**

Karya Studio is a developer-led web design and full-stack development studio based in Bengaluru, India. It creates modern, responsive, performance-conscious websites and digital experiences for businesses, startups, entrepreneurs, and personal brands.

**Live website:** https://karyastudio.vercel.app/  
**Source code:** https://github.com/itzsonu/KaryaStudio

---

## Table of Contents

- [Overview](#overview)
- [What Karya Studio Builds](#what-karya-studio-builds)
- [Website Features](#website-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Contact Form and Enquiry Flow](#contact-form-and-enquiry-flow)
- [WhatsApp Integration](#whatsapp-integration)
- [Email Delivery with Resend](#email-delivery-with-resend)
- [Meta Pixel Readiness](#meta-pixel-readiness)
- [SEO and Security](#seo-and-security)
- [Deployment on Vercel](#deployment-on-vercel)
- [Customization Guide](#customization-guide)
- [Available Scripts](#available-scripts)
- [Founder](#founder)
- [Contact](#contact)

---

## Overview

Karya Studio's website is a marketing and lead-generation experience for a developer-led web development studio. It is designed to help prospective clients understand the studio's services, explore selected work, learn about the development process, and start a project conversation.

The experience uses an editorial visual direction, responsive layouts, interactive portfolio presentations, and direct enquiry paths. The implementation is built with the Next.js App Router and is configured for deployment on Vercel.

### Project goals

- Present web design and development services clearly.
- Build confidence through real developer background and project experience.
- Make it simple for visitors to start an enquiry.
- Provide direct WhatsApp contact with contextual messages.
- Offer an enquiry form with validation and honest delivery states.
- Keep the website responsive and performance-conscious.
- Provide a foundation for SEO and optional Meta Ads tracking.

## What Karya Studio Builds

The website communicates services for:

- **Business websites** — professional websites for local businesses and growing companies.
- **Landing pages** — focused pages for campaigns, products, and lead generation.
- **Portfolio websites** — personal and professional portfolio experiences.
- **E-commerce websites** — online storefronts and product-focused experiences.
- **Custom web applications** — tailored frontend and full-stack solutions.
- **Website redesign and optimization** — improving the presentation, usability, and technical quality of an existing website.

Scope, timeline, and implementation details are discussed based on each project's requirements.

## Website Features

### Marketing website

- Responsive navigation and mobile menu.
- Hero section with primary project and contact calls to action.
- Service presentations.
- Selected Work section with category filters and interactive project mockups.
- Why Choose Us section.
- Five-stage development process.
- Technology and capability overview.
- Founder introduction.
- Final project CTA.
- Contact section and footer.
- Mobile quick-action bar.

### Lead generation

- WhatsApp calls to action at multiple points across the website.
- Contextual prefilled WhatsApp messages, including service-specific messages.
- Contact form with name, email, business name, requested service, budget, and project description.
- Client-side and server-side validation.
- Honeypot field and basic per-instance rate limiting.
- Enquiry summary that can be copied or handed off through WhatsApp or an email application when automated email delivery is not configured.
- Clear delivery status: the website must not claim that an enquiry was emailed unless the email provider confirms delivery.

### Project presentation

The portfolio can include real projects and clearly identified concept demonstrations. Concept work must not be represented as paid client engagements. Project links should only be enabled when verified URLs are available.

### Privacy-conscious tracking readiness

Optional Meta Pixel support is configuration-driven and consent-gated. Tracking remains inactive when a valid Pixel ID is not configured.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Email delivery (optional) | Resend |
| Hosting | Vercel |
| Source control | Git and GitHub |

The implementation favors a lightweight dependency set and uses Next.js server rendering where practical.

## Project Structure

The repository is organized around the Next.js App Router, reusable UI components, and centralized studio configuration.

```text
KaryaStudio/
├── public/
│   └──                 # Static assets, icons, and public files
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── enquiry/
│   │   │       └── route.ts   # Enquiry API endpoint
│   │   ├── globals.css        # Global styles and design tokens
│   │   ├── layout.tsx         # Root layout and metadata
│   │   ├── page.tsx           # Homepage composition
│   │   ├── robots.ts          # Robots metadata route
│   │   ├── sitemap.ts         # Sitemap route
│   │   └── opengraph-image.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── SelectedWork.tsx
│   │   ├── ProjectMockups.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── Technologies.tsx
│   │   ├── AboutDeveloper.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── MobileActionBar.tsx
│   └── config/
│       └── site.ts            # Brand, contact, analytics, and project config
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

The exact component inventory may evolve as the project is maintained. The enquiry route and configuration paths above are part of the current implementation.

## Getting Started

### Prerequisites

- Node.js compatible with the installed Next.js release (Node.js 20.9 or later is recommended for Next.js 15).
- npm.
- Git (optional, for cloning and version control).

### 1. Clone the repository

```bash
git clone https://github.com/itzsonu/KaryaStudio.git
cd KaryaStudio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure local environment variables

Copy the example file:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux**
```bash
cp .env.example .env.local
```

Edit `.env.local` and provide the values required for your local setup. Keep this file private and never commit it.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Create a production build locally

```bash
npm run build
npm run start
```

The production server runs at http://localhost:3000 by default.

## Environment Configuration

The project uses environment variables for deployment-specific settings. The repository includes `.env.example` as a template.

| Variable | Exposure | Required | Purpose |
|---|---|---:|---|
| `NEXT_PUBLIC_SITE_URL` | Browser/build | Recommended in production | Canonical production URL and sitemap/metadata base |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | For WhatsApp CTAs | WhatsApp number in digits only, including country code |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | For email contact links | Email address shown on the website |
| `NEXT_PUBLIC_META_PIXEL_ID` | Public | Optional | Numeric Meta Pixel ID; leave empty to keep tracking disabled |
| `RESEND_API_KEY` | Server only | Optional | Resend API key for automated enquiry email |
| `CONTACT_RECEIVER_EMAIL` | Server only | Required with Resend | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Server only | Required with Resend | Sender address on a domain verified with Resend |

Example configuration (replace example values with your own):

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@example.com
NEXT_PUBLIC_META_PIXEL_ID=

RESEND_API_KEY=
CONTACT_RECEIVER_EMAIL=hello@example.com
CONTACT_FROM_EMAIL=
```

**Important security notes**

- Never commit `.env.local`.
- Never prefix private API keys with `NEXT_PUBLIC_`.
- Do not put secrets in source files, client components, screenshots, or public build output.
- Use a sender address on a domain that has been verified in Resend. A recipient Gmail address does not, by itself, verify a sending domain.
- Add production variables in Vercel under **Project Settings → Environment Variables** and redeploy after changing them.

## Contact Form and Enquiry Flow

The contact form sends validated data to:

```text
POST /api/enquiry
```

The form collects:

- Full name.
- Email address.
- Business name (optional).
- Website service required.
- Budget range (optional).
- Project description.

The API validates submitted values on the server. It also includes a hidden honeypot field and basic rate limiting per server instance.

### Delivery behavior

**When Resend is configured:** the API attempts to send the enquiry to `CONTACT_RECEIVER_EMAIL` using `CONTACT_FROM_EMAIL`. The UI should show an email-delivery success state only after the provider confirms the send operation.

**When Resend is not configured:** the API returns a non-delivery status. The visitor can use the prepared enquiry summary with WhatsApp, an email application, or the copy-summary action. Preparing a message is not the same as delivering it.

The in-memory rate limiter is instance-local. For high-volume production use, consider a shared rate-limit store and additional abuse monitoring.

## WhatsApp Integration

WhatsApp links are generated from the configured number and use URL-encoded, prefilled messages.

Set:

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
```

Use the full international number with country code, digits only (no plus sign, spaces, or hyphens). The current Karya Studio contact number is configured in the deployment/local environment separately from this public template.

WhatsApp actions are available from the navigation, hero, service section, selected-work details, final CTA, contact section, and mobile action bar. Service-specific links can include the selected service in the prefilled message.

## Email Delivery with Resend

Automated email delivery is optional.

To enable it:

1. Create or sign in to a Resend account.
2. Add a domain you own to Resend.
3. Complete the DNS verification steps provided by Resend.
4. Create an API key.
5. Set `RESEND_API_KEY` in the server environment.
6. Set `CONTACT_RECEIVER_EMAIL` to the inbox that should receive enquiries.
7. Set `CONTACT_FROM_EMAIL` to an address using the verified sending domain.
8. Restart the local server or redeploy the Vercel project.
9. Submit a test enquiry and verify that the message reaches the recipient inbox.

Do not claim automated email delivery is active until a real test message has been received. The public contact email may be a Gmail address; the Resend sender must meet Resend's domain verification requirements.

## Meta Pixel Readiness

Meta Pixel support is optional and is disabled when `NEXT_PUBLIC_META_PIXEL_ID` is empty or invalid.

To enable it:

1. Create or select the relevant Pixel/Dataset in Meta Events Manager.
2. Copy its numeric ID.
3. Add it as `NEXT_PUBLIC_META_PIXEL_ID` in the deployment environment.
4. Configure and review the consent behavior for the site.
5. Redeploy and verify events in Meta Events Manager / Test Events.

The implementation is designed to gate tracking behind consent and avoid sending personal form fields to Meta. Review applicable privacy and consent obligations for the locations where the website operates before enabling advertising tracking.

## SEO and Security

The project includes a technical SEO foundation:

- Page metadata and descriptive titles.
- Open Graph image generation.
- `robots.txt` via the Next.js metadata route.
- `sitemap.xml` via the Next.js metadata route.
- JSON-LD structured data based on the founder and services information.
- Semantic page structure and heading hierarchy.

The Next.js configuration also sets HTTP security headers, including content-type sniffing protection, frame protection, referrer policy, and permissions policy.

Set `NEXT_PUBLIC_SITE_URL` to the final canonical production URL so canonical metadata and sitemap URLs resolve correctly. Review generated metadata after connecting a custom domain.

## Deployment on Vercel

### 1. Import the GitHub repository

1. Sign in to https://vercel.com/.
2. Select **Add New → Project**.
3. Import `itzsonu/KaryaStudio`.
4. Confirm that Vercel detects Next.js.
5. Keep the default build settings unless the project configuration requires otherwise.

### 2. Add environment variables

In **Project → Settings → Environment Variables**, configure the variables listed in [Environment Configuration](#environment-configuration).

At minimum, configure the production site URL, WhatsApp number, and public contact email. Add Resend variables only after the sender domain and API key are ready. Add Meta Pixel ID only when tracking is intentionally enabled.

### 3. Deploy

Deploy the project. Vercel should install dependencies and run the configured Next.js production build.

### 4. Verify the deployment

After deployment, check:

- Homepage loads on desktop and mobile.
- Navigation and section links work.
- Portfolio filters show the expected projects.
- WhatsApp buttons open the correct conversation.
- Contact validation and fallback work.
- Email delivery works only when Resend is configured.
- `/robots.txt` and `/sitemap.xml` are reachable.
- Open Graph metadata uses the production domain.

### 5. Connect a custom domain (optional)

Add the domain in Vercel's project settings and follow the DNS instructions. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain and redeploy.

Live website: https://karyastudio.vercel.app/

## Customization Guide

### Update brand and contact details

Edit `src/config/site.ts` or set the supported environment variables. Environment overrides are useful for separating local, preview, and production configuration.

### Update services and homepage copy

Update the relevant content definitions and section components. Keep service descriptions accurate and avoid unsupported guarantees.

### Update portfolio projects

Update the project's content data and project URL configuration. Before adding an external destination, verify that it is a real, working URL. Clearly label demonstration/concept projects so they are not mistaken for client engagements.

### Add social links

Add verified profile URLs to the social configuration. Do not leave placeholder handles visible to visitors.

### Add founder imagery

Place an approved image in `public/` and set the corresponding local asset path in the founder configuration.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run typecheck` | Run TypeScript validation without emitting files |

## Founder

**Mritunjai Kumar**  
Full Stack Developer  
Bengaluru, Karnataka, India

Karya Studio is developer-led. The website's founder profile highlights experience with React, Next.js, TypeScript, Node.js, Express, Python, Flask, MongoDB, PostgreSQL, Prisma, Docker, AWS, and Vercel.

The studio's approach combines thoughtful visual design with practical engineering: responsive interfaces, maintainable components, secure application patterns, and performance-conscious implementation.

## Contact

For website enquiries and project discussions:

- **Website:** https://karyastudio.vercel.app/
- **WhatsApp:** +91 99399 93890
- **Email:** forty5060@gmail.com
- **Location:** Bengaluru, India
- **Availability:** Projects across India and remotely

---

Built with care by **Karya Studio**.
