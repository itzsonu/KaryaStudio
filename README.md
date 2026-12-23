# Karya Studio

Modern, mobile-first marketing and lead-generation website for **Karya Studio** — a developer-led web design and full-stack development studio based in Bengaluru, India.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4** for fast loading, clean responsiveness, and zero-config deployment on Vercel.

## Features

- Editorial responsive homepage (Navigation, Hero, Services, Selected Work with interactive mockups & category filters, Why Choose Us, Development Process, Technologies, About Mritunjai Kumar, Final CTA, Contact, Footer, and Mobile Action Bar).
- Centralized studio configuration (`src/config/site.ts`) with env-driven overrides.
- WhatsApp enquiry integration with contextual prefilled messages across 7 placements.
- Contact enquiry form with client/server validation, honeypot spam protection, rate limiting, optional Resend email delivery (`/api/enquiry`), and polished **WhatsApp / Email App / Copy Summary** fallback.
- Privacy-safe, consent-gated Meta Pixel readiness (`NEXT_PUBLIC_META_PIXEL_ID`).
- Technical SEO (`robots.txt`, `sitemap.xml`, Open Graph image, SVG favicon, JSON-LD) and HTTP security headers.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Serve production build
- `npm run typecheck` — Run TypeScript validation

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides, and configure production variables in **Vercel → Project Settings → Environment Variables**:

- `NEXT_PUBLIC_SITE_URL` — Final production domain (e.g. `https://your-domain.com`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number (digits only with country code)
- `NEXT_PUBLIC_CONTACT_EMAIL` — Public business email address
- `NEXT_PUBLIC_META_PIXEL_ID` — Optional numeric Meta Pixel ID (disabled when empty)
- `RESEND_API_KEY` — Optional server-only Resend API key
- `CONTACT_RECEIVER_EMAIL` — Server-only enquiry recipient email
- `CONTACT_FROM_EMAIL` — Verified sender address on a domain verified in Resend
