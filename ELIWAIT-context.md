# Project context: ELIWAIT Technologies website

You are being given the full context of an existing codebase so you can help with it. Snapshot date: 2026-12-16. You cannot see the files themselves. If you need the exact contents of one, ask for it by path instead of guessing.

## 1. What it is

A marketing website for **ELIWAIT Technologies**, a full-service digital solutions company in India for small and medium businesses. It explains the services in terms of problems owners already have, then turns visitors into quote requests through a form or a WhatsApp chat.

- **Positioning:** "ELIWAIT Technologies builds websites, mobile apps, software and digital marketing that help growing businesses win and keep customers."
- **Secondary message:** no more waiting (speed, quick replies).
- **Audience, in priority order:** salons and barber shops, dental clinics, restaurants and cafes; then gyms, retail and other service businesses. Most visitors are on phones.
- **Main call to action:** "Get a free quote" → `/contact`. Second: "Chat on WhatsApp" → a `wa.me` link.
- **Not in Phase 1:** logins, payments, blog, case studies, products, careers, CMS.

**Status:** all eight pages, the form, the API and the SEO work are coded. Nothing in the repo shows a launch: real business details are placeholders, analytics is not built, and there is no `.env.local` in this checkout.

## 2. Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript strict |
| Styling | Tailwind CSS 4.3.3, configured in CSS with `@theme` in `app/globals.css` (no `tailwind.config`) |
| Font | Poppins 400/500/600/700 through `next/font/google`; `@fontsource/poppins` only for share images |
| Validation | Zod 4, one schema shared by browser and server |
| Database | Supabase Postgres, one `leads` table |
| Email | Resend |
| Tests | Vitest 5 (unit and route), Playwright with axe (e2e) |
| Planned hosting | Vercel; `main` is production, pull requests get previews |

`next.config.ts` sets `cacheComponents: true`, `partialPrefetching: true` and a Turbopack rule that runs `*.css` through `@tailwindcss/turbopack`. The import alias is `@/*` → repo root. There is no `src/` folder.

**Next.js warning:** this version has breaking changes compared with older ones. Read the guides in `node_modules/next/dist/docs/` before writing Next.js code. With `cacheComponents` on, request-time data such as `useSearchParams` must sit inside `<Suspense>`, and the footer year uses a `"use cache"` function.

## 3. Rules for any change

1. The stack is fixed: no new framework, UI kit or state library. Prefer the platform and existing components over new dependencies.
2. Brand tokens only. No new colours, no gradients, no emoji.
3. Signal Orange is for actions and speed only. Small orange text uses Ember.
4. Page copy lives in `content/*.ts`, never hard-coded in components.
5. Never invent clients, testimonials, numbers, awards or team members. Use a marked placeholder such as `[CLIENT QUOTE]`.
6. Mobile first: check at 360 px wide.
7. Accessibility is required (WCAG AA): semantic HTML, labels, alt text, visible focus, contrast.
8. Secrets stay on the server. Only `NEXT_PUBLIC_` variables may reach the browser. Never commit `.env.local`.
9. No personal data in logs.
10. `npm run lint`, `npm run typecheck` and `npm test` must pass.
11. If behaviour changes, update the docs and the changelog in `Readme.md`. `CLAUDE.md` is a copy of `docs/Agent.md` with a short extra header: change both together.

**Naming:** components are `PascalCase.tsx`, content files `camelCase.ts`, routes lowercase. In copy, write "ELIWAIT Technologies" first, then "ELIWAIT", never "Elevate". The wordmark is lowercase "eliwait".

**Copy style:** plain, short sentences a busy shop owner can scan, framed as problem → solution.

## 4. File map

```
app/
  layout.tsx            Poppins, skip link, Header, <main>, CtaBand, Footer, WhatsAppButton on every page; lang="en-IN"
  globals.css           Tailwind import, tokens, hero animations, `wrap` utility, type scale, focus ring
  page.tsx              Home; its sections are local functions in this file
  solutions|industries|about|contact|privacy|terms/page.tsx
  not-found.tsx         Branded 404
  api/contact/route.ts  The only server endpoint
  sitemap.ts robots.ts icon.tsx
  **/opengraph-image.tsx, twitter-image.tsx   One share image per page
components/
  Button.tsx            Link button + `buttonClass()`; variants primary, secondary, dark; `external` opens a new tab
  ContactForm.tsx       Client. ContactForm and PreselectedContactForm (reads the URL)
  Header.tsx            Client. Sticky 72 px bar; full-screen dialog menu under 1024 px
  Footer, CtaBand, WhatsAppButton, PageIntro, LegalPage, JsonLd, Logo
content/
  site.ts               nav, CTA, WhatsApp text, business/contact details, socialProfiles, CTA band, footer, 404, UI labels
  home, services, industries, problems, faq, about, contact (page + form copy), legal, seo
lib/
  validation.ts         Zod leadSchema, normalizePhone, fieldErrors, allowed industries/services
  supabase.ts           saveLead()
  email.ts              sendLeadEmail()
  rate-limit.ts         isRateLimited()
  seo.ts                siteUrl, pageMetadata(), structuredData()
  og.tsx                shareImage() 1200x630
  whatsapp.ts           whatsappHref
tests/                  contact-route, validation, seo
e2e/site.spec.ts        Playwright, mobile and desktop Chrome, port 3200
supabase/migrations/    20261215_six_services.sql
public/brand/           Primary logo SVGs: -light for light backgrounds, -dark for dark ones
design/                 Approved screenshots, desktop and mobile, per page
docs/                   prd, Feature, Design, Architecture, API, Database, Integration, Setup, Plan, Testing, Debugging, Agent
```

`Header.tsx` and `ContactForm.tsx` are the only client components. Everything else is server-rendered or static.

## 5. Design system

Summary for code work. The full guide for generating visuals is section 14.

| Token | Hex | Use |
|---|---|---|
| `ink` | #111111 | Headings, logo, dark sections |
| `signal` | #FF4D17 | Primary buttons, speed highlights |
| `paper` | #FFFFFF | Main background |
| `mist` | #F5F1EB | Alternate sections |
| `ember` | #C2360A | Orange text and links, errors, button hover |
| `peach` | #FFE3D6 | Soft highlights, customer chat bubbles |
| `graphite` | #4A4A4A | Body text |
| `line` | #E6E1D8 | Borders, photo placeholders |

- **Type (mobile / desktop):** h1 40/64 px bold, h2 30/44 bold, h3 20/24 semibold, body 16/18 at 1.6 line height.
- **Layout:** `wrap` utility, 1200 px content width, 20 px side padding (32 px from 1024 px). Section padding is usually `py-16 lg:py-28`.
- **Shape:** buttons are pills, 48 px tall; inputs have a 12 px radius, cards 20 px, large panels 24–28 px.
- **Contrast:** white on Signal Orange only passes as large bold text, so button text is 19 px bold. Do not shrink it.
- **Look:** white header, mist and white sections alternating, one black band, an orange CTA panel, black footer. Links are Ember and underlined.
- **Focus:** 2 px Signal ring; Ink inside the orange CTA panel.
- **Logo idea:** the "e" is a clock, the "a" is a loading spinner. Minimum width 120 px. Never recolour or stretch it.

**The `design/` screenshots show the older copy** (four services, "Book a free consultation", three steps). On 2026-12-15 the copy moved to six services and "Get a free quote". Use the screenshots for look and structure, and `content/*.ts` for wording.

## 6. Pages

| Route | Contents |
|---|---|
| `/` | Hero with a moving 3-column mosaic of tiles (`components/HeroMosaic.tsx`) → 6 problem/solution rows → 6 service cards → top 3 industries → How it works → Why ELIWAIT |
| `/solutions` | One anchored section per service: summary, what we set up, problems it solves, button to `/contact?service=<id>` |
| `/industries` | Top 3 industries, then 3 others; links to `/contact?industry=<id>` |
| `/work` | Our work: hero, featured project (Splitmate, coded app mockup), client feedback. Copy in `content/work.ts`. Sample quotes (`isSample: true`) never show in production (`lib/testimonials.ts`) |
| `/about` | Story, mission, vision, how we work, team |
| `/contact` | Form, WhatsApp card, contact details, 4-question FAQ in `<details>` |
| `/privacy`, `/terms` | Draft legal text in `LegalPage` |

The CTA band, footer and floating WhatsApp button follow every page, from the layout.

**Key copy**
- Hero: "Websites, apps and digital solutions that grow your business"
- Services heading: "Everything your business needs online"
- Steps: Discover → Design → Develop → Launch & support
- Why ELIWAIT (proposed, not yet approved): One team for everything; Built for small and medium businesses; Clear quotes before work starts; Support on WhatsApp
- CTA band: "Tell us what you need. We won't keep you waiting."
- WhatsApp prefill: "Hi ELIWAIT, I'd like a free quote"

**Services: the id is both the page anchor and the form value, in this order everywhere**

| id | Title | Includes |
|---|---|---|
| `website` | Website development | Business websites, redesign, landing pages |
| `mobile-apps` | Mobile app development | Android and iOS apps |
| `custom-software` | Custom software & web applications | Web apps, booking and management systems, integrations |
| `marketing-seo` | Digital marketing & local SEO | Google Business Profile, local SEO, social media, Google and Meta ads, monthly reports |
| `automation` | Business automation | WhatsApp automation and chatbots, reminders, lead management |
| `customer-experience` | CRM & customer experience | CRM, reviews, support tools, loyalty |

The form also offers `not-sure`. **Industry ids:** `salon`, `dental`, `restaurant`, `gym`, `retail`, `other`.

**Changing a service means changing all of these:** `content/services.ts`, `form.services` in `content/contact.ts` (kept separate so page copy doesn't ship to the browser), `services` in `lib/validation.ts`, the `leads_service_check` database constraint through a new migration, the tests, and the docs. A new industry similarly touches `content/industries.ts`, `lib/validation.ts` and its database check.

## 7. Lead flow

1. `ContactForm` builds a payload and checks it with `leadSchema` in the browser. Errors show under each field and focus moves to the first one.
2. It sends JSON to `POST /api/contact`. The handler then runs, in order:
   1. Rate limit: 5 requests per IP per 10 minutes, else **429** `{ok:false,error:"rate_limited"}`.
   2. Body is not a JSON object → **400** `{ok:false,error:"validation",fields:{}}`.
   3. Honeypot field `company` filled → **200** `{ok:true}`, nothing saved.
   4. Schema fails → **400** with `fields: { <name>: <message> }`.
   5. `saveLead()` inserts into Supabase. Failure → **500** `{ok:false,error:"server"}`, no email.
   6. `sendLeadEmail()` sends through Resend. Failure is only logged, because the lead is already saved.
   7. **200** `{ok:true}`.
3. On success the form is replaced by "Thanks, we'll reply on WhatsApp within one working day." On failure an error with a WhatsApp link appears and the typed data stays.

Other methods get 405 from Next.js.

**Fields:** `name` (2–80), `businessName` (2–120), `phone`, `email` (optional, max 200), `industry`, `service`, `message` (optional, max 1000), `consent` (must be `true`), `sourcePage` and `utmSource` (optional, max 200), `company` (honeypot).

**Phone:** spaces, dashes, a leading `+` and a leading `0` before 10 digits are removed. A bare 10-digit number gets `91`. The result must be 10–15 digits and is saved as, for example, `919876543210`, ready for `wa.me`.

**`leads` table:** `id` uuid, `created_at`, `name`, `business_name`, `phone`, `email`, `industry`, `service`, `message`, `source_page`, `utm_source`, `status` (`new`, `contacted`, `qualified`, `won`, `lost`; default `new`), `consent`. Row level security is on with no policies, so only the server's service role key has access. The create SQL is in `docs/Database.md`, not in a migration. The one migration is only for a table created before 2026-12-15. A documented `pg_cron` job deletes leads after 24 months.

**Keep these decisions:** save before emailing; send email as plain text, never HTML, because it contains visitor input; log error codes only, because Postgres `details` can contain row values; the honeypot returns a normal success.

## 8. SEO

- `content/seo.ts` holds the title (max 60 characters), description (max 155) and `lastModified` for each route. `pageMetadata(path)` builds the title, canonical, Open Graph and Twitter tags. Update `lastModified` when a page's content changes.
- JSON-LD: Organization and LocalBusiness on Home, a Service per service on Solutions, FAQPage on Contact, BreadcrumbList everywhere. No street address, ratings or reviews until confirmed.
- `robots.ts` blocks all crawling unless `VERCEL_ENV === "production"`.
- `siteUrl` uses `NEXT_PUBLIC_SITE_URL`, then `siteDomain` (https://www.eliwait.com) on Vercel, then localhost.

**Adding a page:** create `app/<route>/page.tsx` with `pageMetadata` and `<JsonLd>`, its two share-image files, a `content/seo.ts` entry (this also adds it to the sitemap), its copy in `content/`, a `nav` entry if needed, and its path in the `pages` list in `e2e/site.spec.ts`.

## 9. Environment variables

| Variable | Scope |
|---|---|
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Server |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `LEAD_FROM_EMAIL` | Server |
| `NEXT_PUBLIC_SITE_URL` | Public |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code, no `+`) | Public |
| `NEXT_PUBLIC_CONTACT_EMAIL` | In `.env.example`, but no code reads it; the shown email comes from `content/site.ts` |

## 10. Commands and test state

```
npm run dev         http://localhost:3000
npm run lint | typecheck | test | test:e2e | build
```

Checked on 2026-12-16, including the uncommitted changes:
- Lint: passes.
- Type check: passes.
- `npm test`: 56 of 56 pass, after reinstalling `node_modules` with `npm ci`. The earlier copy had native files blocked by macOS, which also stopped the dev server.
- e2e: 71 pass, 3 skipped (desktop-only motion tests on the mobile profile). Production build: passes.

The tests cover the schema, phone cleaning, rate limiter, every API outcome except 405, SEO lengths, robots and JSON-LD. The e2e tests cover navigation, the mobile menu, the form, preselection, the 404 page, and axe checks on every page. There is no CI workflow in the repo, although `docs/Testing.md` says tests run on every pull request.

## 11. Uncommitted work on `main`

- `app/page.tsx`, `components/HeroMosaic.tsx`, `content/home.ts`, `next.config.ts`: new Home hero.
- `app/globals.css`: all hero, header and menu motion; scroll padding so focus isn't hidden behind the header; pointer cursors.
- `app/solutions/page.tsx`, `app/industries/page.tsx`: removed `scroll-mt-[72px]`; the global `scroll-padding-top: 88px` now positions anchor links.
- `components/Header.tsx`: Tab stays inside the open mobile menu.
- `e2e/site.spec.ts`: tests the focus trap and anchor position and runs axe with reduced motion.
- `.claude/`: untracked local dev-server config.

## 12. Known gaps

**Needed from the owner before launch**
- City, phone, email: filled in `content/site.ts` (Ghaziabad, +91 90057 29952, support@eliwait.com). They also appear in page titles, the footer, the Privacy page and JSON-LD.
- About page story, and team names, roles and photos.
- Industry photos, favicon files (`app/icon.tsx` is a stand-in), alternate logo, social profile URLs.
- Lawyer review and date for Privacy and Terms.
- Domain, plus the Supabase, Resend and Vercel settings. Approval of the "Why ELIWAIT" points.

**Specified but not built**
- Analytics: no package and no events, yet the Privacy page says "Our analytics count page visits".
- Logo spinner turn and cards fading up on scroll.
- Links from the Home problem rows to their services.
- Social links in the footer.

**Bugs (from reading the code)**
- If JavaScript hasn't loaded, the form posts form-encoded data, but the API only reads JSON. The visitor would get a raw 400 JSON response and the lead would be lost.
- The rate limiter lives in one server instance's memory, so counts are not shared and reset on a cold start. This is a documented shortcut; the suggested upgrade is a Vercel Firewall rule.

**Docs that are out of date (trust the code)**
- "Book a free consultation" and the old WhatsApp text in `prd.md`, `API.md` and `Integration.md`; "four services" in the goals of `prd.md`.
- `Design.md` says the CTA band is Ink and the nav is centred. The code and the approved screenshots have an orange band and a right-aligned nav.
- `Feature.md` says "Status: all planned", but most of Phase 1 is built.

## 13. Roadmap

- **Phase 1:** fill in the details above, add analytics, QA, launch.
- **Phase 2:** case studies, testimonials and Google reviews, after 2–3 real projects.
- **Phase 3:** industry landing pages for ads, blog. Later: products, careers, WhatsApp Cloud API auto-replies, CRM.

## 14. Visual theme guide (use this to generate visuals)

Use this section for any visual: website sections, social posts, ads, banners, slides, posters, app screens. It is self-contained. Items marked **(suggested)** extend the website's theme to other formats and are not yet approved brand rules.

### 14.1 The feel

Bold, warm, clean and fast. Big black Poppins headlines, lots of empty space, flat colour, rounded shapes and one strong orange accent. It should look like a confident modern tech partner that a local shop owner finds easy to understand.

**Core idea:** ELIWAIT ends the wait. Orange stands for speed, time and action. In the logo, the "e" is a clock and the "a" is a loading spinner.

### 14.2 Colours

| Name | HEX | RGB | Use |
|---|---|---|---|
| Signal Orange | `#FF4D17` | 255, 77, 23 | Buttons, key number, dots, one highlight |
| Ink | `#111111` | 17, 17, 17 | Headlines, dark sections, phone frame |
| Paper | `#FFFFFF` | 255, 255, 255 | Main background, cards |
| Warm Mist | `#F5F1EB` | 245, 241, 235 | Alternate background |
| Ember | `#C2360A` | 194, 54, 10 | Small orange text, links, button hover |
| Peach | `#FFE3D6` | 255, 227, 214 | Tags, customer chat bubbles |
| Graphite | `#4A4A4A` | 74, 74, 74 | Body text |
| Line | `#E6E1D8` | 230, 225, 216 | Borders, photo placeholders |

**Balance:** about 60% Paper or Mist, 30% Ink, 10% Signal Orange.

**Four approved background themes**

| Theme | Background | Text and logo | Accent |
|---|---|---|---|
| Primary | Paper | Ink | Signal Orange |
| Soft | Warm Mist | Ink | Signal Orange |
| Dark | Ink | White | Signal Orange |
| Bold | Signal Orange | White logo, Ink text | Ink |

**Contrast (WCAG AA needs 4.5 for normal text, 3 for large text)**

| Text on background | Ratio | Use |
|---|---|---|
| Ink on Paper / Mist | 18.9 / 16.8 | Any size |
| Graphite on Paper / Mist | 8.9 / 7.9 | Any size |
| Ember on Paper / Mist | 5.5 / 4.9 | Any size |
| Ink on Signal Orange | 5.7 | Any size |
| Signal Orange on Ink | 5.7 | Any size |
| White on Signal Orange | 3.3 | Large bold text only, 19 px bold or more |
| Signal Orange on Mist | 3.0 (just under) | Never for text; shapes only |

### 14.3 Typography

**Font: Poppins only** (free, Google Fonts). Weights: 400 body, 500 small labels, 600 subheads, 700 headlines and buttons. If it is unavailable, use a geometric sans-serif and say so.

| Style | Desktop | Mobile | Weight | Line height |
|---|---|---|---|---|
| Hero headline | 64 px | 40 px | 700 | 1.1 |
| Section heading | 44 px | 30 px | 700 | 1.15 |
| Card heading | 24 px | 20 px | 600 | 1.3 |
| Lead paragraph | 20 px | 16 px | 400 | 1.6 |
| Body | 18 px | 16 px | 400 | 1.6 |
| Button | 19 px | 19 px | 700 | 1.25 |
| Small text | 14 px | 14 px | 400–500 | 1.4 |
| Big step number | 60 px | 60 px | 700 | 1.0 |

Headlines use slightly tight letter spacing (-0.025em), sentence case and left alignment. Never all caps, italics or a second font.

### 14.4 Shapes and spacing

- **Spacing scale:** 8, 16, 24, 32, 48, 64, 96, 128 px.
- **Corners:** inputs 12 px, cards and photos 20 px, large panels 24–28 px, phone frame 44 px, buttons fully rounded.
- **Width:** 1200 px content, 20 px side padding on phones, 32 px on desktop.
- **Lines:** 1 px Line colour for dividers; a 3 px Ink rule above feature points.
- **Depth:** flat. Only the floating WhatsApp button has a shadow.

### 14.5 Components

| Component | Look |
|---|---|
| Primary button | Orange pill, white 19 px bold text, 48 px tall, 24 px side padding; hover Ember |
| Secondary button | Transparent pill, 2 px Ink outline, Ink text; hover fills Ink with white text |
| Dark button | Ink pill, white text, used on orange |
| Header | White, 72 px tall, logo left, links and orange button right, thin Line border; current page has an orange underline |
| Service cards | White cards inside a 28 px-radius Mist panel; title, one line, bullets, underlined Ember link |
| Problem → solution row | Problem in Graphite with strikethrough; solution in bold Ink with a 12 px orange dot; thin divider |
| Steps | Ink background, big orange number, white title, 75% white text |
| CTA panel | Orange panel, 28 px radius, Ink heading, one dark and one outlined button |
| Form | White card on Mist, labels above, 48 px fields, 12 px radius |
| Footer | Ink background, white logo and text |

**Signature visual: the hero mosaic.** Three staggered columns of rounded 4:5 tiles (200×250 px, 12 px gap, 20 px radius) in Ink, Signal, Peach, Mist and Paper: service labels, chat bubbles, a booking list, a reminder, a Maps listing and photos. Neighbouring columns scroll in opposite directions.

**Also usable: a WhatsApp phone mockup** (on the earlier Home page). A phone with a thick 14 px Ink frame and Mist screen. White header with an Ink icon holding a white "e", "Glow Salon" and "Automated by ELIWAIT". Customer bubbles are Peach on the right; business bubbles are white with a Line border on the left. An orange pill with a white border overlaps the bottom edge: "**2 sec** reply time, at 10:42 pm". Glow Salon is a made-up example, so never present it as a real client.

### 14.6 Logo

- Lowercase wordmark "eliwait", heavy geometric letters.
- The "e" has a short orange clock hand. The "a" is a ring of six orange segments fading from 100% to 25% opacity, followed by a solid straight stem.
- Files: `public/brand/ELIWAIT-Technologies-primary-light.svg` for light backgrounds, `-primary-dark.svg` for dark ones. The aspect ratio is about 3.55:1.
- Minimum width 120 px. Keep clear space around it at least as wide as the "e".
- **Never draw, retype or generate the logo.** Leave an empty space and place the real SVG afterwards. Never stretch, recolour, outline or rotate it.

### 14.7 Imagery, icons and motion

- Prefer drawn product mockups: WhatsApp chat, booking screen, reminder, Google Maps listing.
- Photos: real Indian small businesses (salon, dental clinic, restaurant), natural warm light, uncluttered. 4:3 for industries, 1:1 for team. No visible third-party brands. Don't present generated people as real staff or clients.
- Icons: simple line icons, 2 px stroke, rounded ends, Ink or white.
- Motion: short and quick. Text rises 12–14 px and fades in over 700–800 ms; headline lines slide up from a clip over 1000 ms; easing `cubic-bezier(0.25, 1, 0.5, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`. Respect reduced motion.

### 14.8 Do and don't

**Do:** one message per visual, one main orange element, large headline, generous space, real service names.

**Don't:** gradients, emoji, blobs, glows, glass effects, neon, 3D clutter, new colours (including WhatsApp green), extra fonts, stock-tech clichés (robots, circuits, blue holograms), invented statistics, clients, reviews or prices.

### 14.9 Layouts for other formats (suggested)

| Format | Size | Layout |
|---|---|---|
| Instagram post | 1080×1350 | 80 px margins; logo space top left, headline in the upper half, phone mockup or cards below, orange CTA pill at the bottom |
| Story or reel cover | 1080×1920 | Keep content out of the top and bottom 250 px; headline, mockup, CTA |
| Website hero | 1440×800 | Text left (55%), phone mockup right (45%), Paper background |
| Link share image | 1200×630 | Already on the site: Mist, 80 px padding, logo top left, 96×10 px orange bar, 64 px bold headline, 28 px footer line |
| LinkedIn banner | 1584×396 | Ink background, white headline, one orange accent, no small text |
| Slide | 1920×1080 | 96 px margins, one heading and up to three points |

At 1080 px wide, use headlines of 80–110 px, body of 32–40 px, and nothing under 28 px.

**Ready-to-use lines from the website**
- "Websites, apps and digital solutions that grow your business"
- "Tell us what you need. We won't keep you waiting."
- "Six services. One team to grow your business."
- "Everything your business needs online"
- Buttons: "Get a free quote", "Chat on WhatsApp"

### 14.10 CSS tokens

```css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");

:root {
  --ink: #111111;
  --signal: #ff4d17;
  --paper: #ffffff;
  --mist: #f5f1eb;
  --ember: #c2360a;
  --peach: #ffe3d6;
  --graphite: #4a4a4a;
  --line: #e6e1d8;
  --font: "Poppins", ui-sans-serif, system-ui, sans-serif;
  --radius-input: 12px;
  --radius-card: 20px;
  --radius-panel: 28px;
  --radius-pill: 999px;
}
```

This is for standalone HTML visuals. In the website itself, use the existing Tailwind classes (`bg-signal`, `text-ink`, `bg-mist`) and the font already loaded in `app/layout.tsx`.

### 14.11 Prompt templates

**For an LLM that writes HTML, SVG or design code**

```
Using the ELIWAIT visual theme guide, create a [FORMAT, SIZE] about [TOPIC].
Theme: [Primary / Soft / Dark / Bold].
Headline: "[HEADLINE]"
Supporting line: "[ONE SENTENCE]"
Button: "Get a free quote"
Main visual: [WhatsApp phone mockup / service cards / problem → solution rows / big number].
Use only the listed colours and Poppins. Flat colour, rounded corners, generous space, one main orange element.
Leave an empty area marked LOGO at the top left; do not draw the logo.
No gradients, emoji, invented numbers or client names.
Return one self-contained HTML file at the exact size.
```

**For an image generator**

```
Flat, minimal brand graphic for a modern digital solutions company, [ASPECT RATIO].
Background solid [warm off-white #F5F1EB / white #FFFFFF / near-black #111111].
Main subject: [a smartphone with a thick black rounded frame showing a simple chat, pale peach #FFE3D6 and white bubbles].
A single vivid orange #FF4D17 accent shape. Clean geometric composition, rounded corners, crisp edges, lots of empty space.
Empty space at the top left for a logo and on the [left / top] for a headline.
No text, no logo, no watermark, no gradients, no glow, no blobs, no emoji, no blue, no green, no brand marks.
```

Image generators often get text and exact colours wrong. Generate the picture without text, then add the Poppins text, logo and exact HEX colours in Figma, Canva or HTML.

## How to help

Follow section 3, and give the smallest change that fits the existing structure. Name the exact file paths, list every place a change must reach, and ask for a file's current contents before rewriting it.
