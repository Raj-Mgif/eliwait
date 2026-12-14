# Setup: ELIWAIT Technologies website

## Requirements

- Node.js 20 LTS or newer
- npm 10 or newer
- Git
- Free accounts: GitHub, Vercel, Supabase, Resend

## 1. Create the project (first time only)

```bash
npx create-next-app@latest eliwait-website --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
cd eliwait-website
npm install @supabase/supabase-js resend zod
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @playwright/test @axe-core/playwright
```

The end-to-end tests drive the installed Google Chrome (`channel: "chrome"` in `playwright.config.ts`), so no Playwright browser download is needed. Without Chrome, run `npx playwright install chrome`.

Copy the logo suite files (`ELIWAIT-Technologies-logo-suite.zip`) into `public/brand/`, and the favicons into `app/` (`favicon.ico`, `icon.png`, `apple-icon.png`).

## 2. Environment variables

Create `.env.example` (committed) and `.env.local` (never committed):

```bash
# Supabase (server only)
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=

# Resend (server only)
RESEND_API_KEY=
LEAD_NOTIFY_EMAIL=team@[domain]
LEAD_FROM_EMAIL=ELIWAIT Website <website@[domain]>

# Public (safe in the browser)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@[domain]
```

## 3. Supabase

1. Create a project (region: Mumbai, `ap-south-1`).
2. SQL Editor → run the SQL in `Database.md`.
3. Settings → API → copy the project URL and the **service role** key into `.env.local`.

## 4. Resend

1. Add and verify your domain (adds DNS records at your registrar).
2. Create an API key and put it in `.env.local`.
3. Until the domain is verified, send from `onboarding@resend.dev` to your own address for testing.

## 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000, submit the contact form, and check that the lead appears in Supabase and the email arrives.

## 6. Package scripts

Add to `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "typecheck": "next typegen && tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

## 7. Deploy to Vercel

1. Push the repo to GitHub.
2. Vercel → Add New Project → import the repo.
3. Add all variables from `.env.local` under Settings → Environment Variables (set `NEXT_PUBLIC_SITE_URL` to `https://[domain]` for Production).
4. Deploy. Every push to `main` deploys production; every pull request gets a preview URL.
5. Settings → Domains → add `[domain]` and `www.[domain]`, then set the DNS records Vercel shows at your registrar.
6. Enable Web Analytics in the Vercel project.

## 8. After going live

- Verify the domain in Google Search Console and submit `https://[domain]/sitemap.xml`.
- Add the website link to the Google Business Profile.
- Submit a real test lead from a phone.
