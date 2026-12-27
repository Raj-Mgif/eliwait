# ELIWAIT Technologies website

**Your customers stop waiting. Your business keeps moving.**

The company website for ELIWAIT Technologies: business automation, web and mobile development, digital marketing and customer-experience solutions for small and medium-sized businesses.

## Quick start

```bash
git clone <repo-url> eliwait-website
cd eliwait-website
npm install
cp .env.example .env.local   # then fill in the keys (see Setup.md)
npm run dev                  # http://localhost:3000
```

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS · Supabase (leads) · Resend (email) · Vercel (hosting and analytics)

## Pages

Home · Solutions · Industries · Our work · About · Contact · Privacy Policy · Terms

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the local server |
| `npm run build` | Production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

## Documentation

| File | Contents |
|---|---|
| [prd.md](docs/prd.md) | Product requirements: goals, users, scope |
| [Feature.md](docs/Feature.md) | Every feature with acceptance criteria |
| [Design.md](docs/Design.md) | Brand, colours, type, components, page layouts |
| [Architecture.md](docs/Architecture.md) | Stack, structure and key decisions |
| [Database.md](docs/Database.md) | The `leads` table |
| [API.md](docs/API.md) | The `/api/contact` endpoint |
| [Integration.md](docs/Integration.md) | WhatsApp, Supabase, Resend, analytics, Search Console |
| [Setup.md](docs/Setup.md) | Local setup, environment variables, deployment |
| [Plan.md](docs/Plan.md) | Build phases and milestones |
| [Testing.md](docs/Testing.md) | What to test and how |
| [Debugging.md](docs/Debugging.md) | Common problems and fixes |
| [Agent.md](docs/Agent.md) | Rules for AI coding agents |
| [Missing-details.md](docs/Missing-details.md) | Placeholders, sample data and details still needed before launch |

## Changelog

Every change to the project is recorded here, and the affected docs are updated in the same step.

| Date | Change | Docs updated |
|---|---|---|
| 2026-12-27 | Canonicals, sitemap and share images use https://www.eliwait.com on Vercel (`siteDomain`); `public/llms.txt` added; sitemap dates refreshed | Feature.md, Missing-details.md, Readme.md |
| 2026-12-27 | Contact form works without JavaScript (form posts are saved, then redirect to /contact?sent=1); Home problem rows link to their service | API.md, Feature.md, Missing-details.md, Readme.md |
| 2026-12-27 | Home mosaic: Automate, Innovate and Elevate word cards, one per column; About: "Our story" written, with a drawn phone illustration (`components/StoryIllustration.tsx`) | Design.md, Missing-details.md, Readme.md |
| 2026-12-27 | Launch prep: AI-generated dental and restaurant photos; About story placeholder removed; legal pages dated, draft notice and analytics sentence removed | Missing-details.md, Readme.md |
| 2026-12-27 | New "Problems it solves" lists for websites, marketing & SEO, automation and customer experience; Instagram link in the footer and JSON-LD | Missing-details.md, Readme.md |
| 2026-12-27 | Industry photos: one square photo per industry in `public/images/industries/`, shared by the hero tiles and the cards (`components/IndustryPhoto.tsx`); AI-generated salon photo added | Design.md, Missing-details.md, Readme.md |
| 2026-12-27 | Real city, phone/WhatsApp and email in `content/site.ts`; WhatsApp links fall back to that number when `NEXT_PUBLIC_WHATSAPP_NUMBER` isn't set | Missing-details.md, Readme.md |
| 2026-12-27 | Branded "Photo coming soon" placeholder (`components/PhotoPlaceholder.tsx`) in the 9 photo slots on Home and Industries; About team section removed | Design.md, Feature.md, Missing-details.md, Readme.md |
| 2026-12-27 | Our work page hidden for now: route moved to `app/_work` (404) and `showWorkPage = false` in `content/work.ts` drops its nav and footer link and sitemap entry | Feature.md, Readme.md |
| 2026-12-27 | Footer tagline says "custom software" (also used to check that Vercel deploys on push) | Readme.md |
| 2026-12-27 | List of every placeholder, sample and missing detail, from a full run of every page | Missing-details.md, Readme.md |
| 2026-12-16 | New Home hero: headline and buttons beside a moving mosaic of tiles, with a load entrance for the header, headline and mosaic, and animated mobile menu items; the WhatsApp phone mockup is gone | Design.md, Feature.md, Testing.md, Debugging.md |
| 2026-12-16 | Our work page (`/work`): featured project (Splitmate), moving client feedback row, sample quotes hidden in production; added to the nav, sitemap and share images | Feature.md, Design.md, prd.md, Plan.md, Testing.md |
| 2026-12-15 | Full-service positioning in the copy (design and pages unchanged): six services on Solutions with anchors `#website`, `#mobile-apps`, `#custom-software`, `#marketing-seo`, `#automation`, `#customer-experience`; new hero, problems, How it works (4 steps) and Why ELIWAIT (4 points); "Get a free quote" button; form, API and database take the six services (`supabase/migrations/20261215_six_services.sql`); new SEO titles and descriptions | prd.md, Feature.md, Design.md, API.md, Database.md |
| 2026-12-15 | Primary logo added (`public/brand/`, originals in `design/`): header, footer, share images and Organization JSON-LD | Design.md, Feature.md |
| 2026-12-14 | SEO pass: titles and descriptions per page, canonicals, Open Graph and Twitter share images, JSON-LD (Organization, LocalBusiness, Service, FAQPage, BreadcrumbList), sitemap, robots (production only), branded 404, `lang="en-IN"`, industry links to Contact, stand-in favicon | Feature.md |
| 2026-12-14 | Contact form validates with the shared Zod schema before sending; Playwright and axe end-to-end tests added (installed Chrome, port 3200) | Setup.md, Testing.md |
| 2026-12-14 | `/api/contact` built: phone saved with country code, blank optional fields allowed, plain-text lead email, in-memory rate limit, 24-month delete job, Privacy wording matches it | API.md, Database.md, Integration.md, Testing.md |
| 2026-12-14 | Docs moved to `docs/`, design screenshots to `design/`, `docs/Agent.md` copied to `CLAUDE.md` | Readme.md, CLAUDE.md |
| 2026-12-14 | Project scaffolded: Next.js 16.5, Tailwind 4, brand colour and font tokens, package scripts, `.env.example` | Architecture.md, Setup.md, Readme.md |
| 2026-12-14 | Logo finalised: concept 9 (clock e + spinner a, lowercase), locked | Design.md |
| 2026-12-14 | Colour theme set; Soft combination uses a Signal Orange accent | Design.md |
| 2026-12-14 | Logo suite: primary, alternate, favicon | Design.md |
| 2026-12-14 | Website plan: brief corrected (name, taglines, service 03, legal pages) | prd.md, Plan.md, Feature.md |
| 2026-12-14 | Project docs created (Auth.md and MCP.md not needed: no logins, no MCP servers) | All |

## Deployment

Pushing to `main` deploys to production on Vercel. Pull requests get preview URLs. See [Setup.md](docs/Setup.md).

## License

© ELIWAIT Technologies. All rights reserved. The ELIWAIT name and logo may not be used without permission.
