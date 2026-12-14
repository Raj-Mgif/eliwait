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

Home · Solutions · Industries · About · Contact · Privacy Policy · Terms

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
| [prd.md](prd.md) | Product requirements: goals, users, scope |
| [Feature.md](Feature.md) | Every feature with acceptance criteria |
| [Design.md](Design.md) | Brand, colours, type, components, page layouts |
| [Architecture.md](Architecture.md) | Stack, structure and key decisions |
| [Database.md](Database.md) | The `leads` table |
| [API.md](API.md) | The `/api/contact` endpoint |
| [Integration.md](Integration.md) | WhatsApp, Supabase, Resend, analytics, Search Console |
| [Setup.md](Setup.md) | Local setup, environment variables, deployment |
| [Plan.md](Plan.md) | Build phases and milestones |
| [Testing.md](Testing.md) | What to test and how |
| [Debugging.md](Debugging.md) | Common problems and fixes |
| [Agent.md](Agent.md) | Rules for AI coding agents |

## Changelog

Every change to the project is recorded here, and the affected docs are updated in the same step.

| Date | Change | Docs updated |
|---|---|---|
| 2026-12-14 | Project scaffolded: Next.js 16.5, Tailwind 4, brand colour and font tokens, package scripts, `.env.example` | Architecture.md, Setup.md, Readme.md |
| 2026-12-14 | Logo finalised: concept 9 (clock e + spinner a, lowercase), locked | Design.md |
| 2026-12-14 | Colour theme set; Soft combination uses a Signal Orange accent | Design.md |
| 2026-12-14 | Logo suite: primary, alternate, favicon | Design.md |
| 2026-12-14 | Website plan: brief corrected (name, taglines, service 03, legal pages) | prd.md, Plan.md, Feature.md |
| 2026-12-14 | Project docs created (Auth.md and MCP.md not needed: no logins, no MCP servers) | All |

## Deployment

Pushing to `main` deploys to production on Vercel. Pull requests get preview URLs. See [Setup.md](Setup.md).

## License

© ELIWAIT Technologies. All rights reserved. The ELIWAIT name and logo may not be used without permission.
