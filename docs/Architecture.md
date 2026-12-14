# Architecture: ELIWAIT Technologies website

A statically generated marketing site with one server endpoint for the consultation form. No user accounts, no payments.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), TypeScript | Static pages for speed and SEO, plus API routes for the form |
| Styling | Tailwind CSS 4 with the brand tokens | Fast to build, small CSS |
| Fonts | `next/font/google` (Poppins) | Self-hosted, no layout shift |
| Forms | Server route `/api/contact` with Zod validation | One place to validate, store and notify |
| Database | Supabase (Postgres), one `leads` table | Free tier, simple dashboard to see leads |
| Email | Resend | Sends the "new lead" email to the team |
| Analytics | Vercel Web Analytics + Google Search Console | Privacy-friendly page views, search performance |
| Hosting | Vercel | Built for Next.js, free SSL, preview deploys |
| Domain and DNS | Domain registrar → Vercel | |

## Diagram

```
Visitor (phone / desktop)
   │
   ▼
Vercel CDN ── static pages (Home, Solutions, Industries, About, Contact, Legal)
   │
   ├── WhatsApp button ──► wa.me link ──► WhatsApp app (no server involved)
   │
   └── Consultation form ──► POST /api/contact (Vercel serverless function)
                                 │ 1. honeypot + rate limit
                                 │ 2. validate with Zod
                                 ├──► Supabase: insert into leads
                                 └──► Resend: email to the team
```

## Folder structure

```
eliwait-website/
├── app/
│   ├── layout.tsx            # fonts, header, footer, WhatsApp button, metadata
│   ├── page.tsx              # Home
│   ├── solutions/page.tsx
│   ├── industries/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── api/contact/route.ts  # the only server endpoint
│   ├── sitemap.ts
│   └── robots.ts
├── components/               # Header, Footer, Button, ServiceCard, ContactForm, WhatsAppButton...
├── content/                  # services.ts, industries.ts, problems.ts, faq.ts (all site copy)
├── lib/
│   ├── supabase.ts           # server-only client
│   ├── email.ts              # Resend helper
│   ├── validation.ts         # Zod schema shared by form and API
│   └── rate-limit.ts
├── public/                   # logos, favicons, OG images
├── tests/                    # Vitest unit tests + Playwright e2e
└── docs/                     # these .md files
```

## Key decisions

- **Content lives in `content/*.ts`, not a CMS.** The site has a few pages that change rarely. Add a CMS only if non-developers need to edit often.
- **All pages are static.** Only `/api/contact` runs on the server.
- **WhatsApp uses click-to-chat links (`wa.me`).** No WhatsApp Business API is needed for the website itself.
- **Server-only secrets.** The Supabase service key and Resend key are used only in the API route, never sent to the browser.
- **Lead is saved before the email is sent.** If email fails, the lead is not lost.

## Environments

| Environment | Branch | URL |
|---|---|---|
| Local | any | http://localhost:3000 |
| Preview | pull requests | Vercel preview URL |
| Production | `main` | https://[domain] |
