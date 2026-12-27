# Features: ELIWAIT Technologies website

Every Phase 1 feature with its acceptance criteria. Status: all planned.

## Site-wide

### F1. Header and navigation
- Logo (links to Home), links: Solutions, Industries, Our work (while it's switched on, see F14), About, Contact; button "Get a free quote" → `/contact`.
- Under 1024 px, links collapse into a menu button that opens a full-screen menu; Escape and the close button shut it.
- Sticky on scroll; current page is marked with `aria-current="page"`.

### F2. Floating WhatsApp button
- Shown bottom right on every page, above other content, 56 px.
- Opens `https://wa.me/<number>` with the prefilled text "Hi ELIWAIT, I'd like a free quote".
- Opens in a new tab on desktop; on phones, opens the WhatsApp app.
- Each click is counted as an analytics event `whatsapp_click`.

### F3. Footer
- Alternate logo, page links, contact details (WhatsApp, email, city), social links, Privacy and Terms, copyright year set automatically.

### F4. SEO basics
- Unique `<title>` (under 60 characters) and meta description (under 155) per page, in `content/seo.ts`; `lib/seo.ts` turns them into the title, description, canonical URL, Open Graph and Twitter tags. `tests/seo.test.ts` checks lengths and uniqueness.
- Open Graph and Twitter image per page (1200×630, the brand's Soft theme), drawn by `lib/og.tsx` from each page's `opengraph-image.tsx` at build time, in Poppins from `@fontsource/poppins`.
- `app/sitemap.ts` lists every page with its `lastModified` date from `content/seo.ts`. `app/robots.ts` allows everything only when `VERCEL_ENV` is `production`; previews and local builds are blocked.
- JSON-LD (`components/JsonLd.tsx`, data in `lib/seo.ts`): Organization and LocalBusiness on Home (name, URL, phone, city, share image; `sameAs` from `socialProfiles` in `content/site.ts`), one Service per service on Solutions, FAQPage on Contact, BreadcrumbList on every page. Organization has the logo (`public/brand/ELIWAIT-Technologies-primary-light.svg`). No street address, opening hours, ratings or reviews until they are confirmed.
- Canonical URLs come from `NEXT_PUBLIC_SITE_URL`, else `siteDomain` in `content/site.ts` (https://www.eliwait.com) on Vercel.
- Name, phone and city are written once (`business` and `contact` in `content/site.ts`) and reused by the footer, Contact page and JSON-LD, so they match the Google Business Profile.
- `<html lang="en-IN">`. Every service links to its Solutions anchor and to `/contact?service=`; every industry links to its Industries anchor and to `/contact?industry=`.
- Target: mobile Lighthouse 90+ in every category, LCP under 2.5 s, CLS under 0.1.

### F5. Analytics
- Page views via Vercel Web Analytics.
- Events: `cta_click` (consultation buttons), `whatsapp_click`, `form_submit_success`, `form_submit_error`.

## Pages

### F6. Home
- Sections in the order in `Design.md`.
- Hero shows the headline and both buttons above the fold on a 360×640 phone.
- Hero mosaic: decorative, CSS-only motion, pauses on hover, still with reduced motion (see `Design.md`).
- Problems → solutions shows 6 pairs, one per service; each card links to its service on `/solutions`.

### F7. Solutions
- Six sections, each with title, one-line summary, what we set up, the problems it solves, and a call to action that preselects the service on the form.
- Each section has an anchor (`/solutions#website`, `#mobile-apps`, `#custom-software`, `#marketing-seo`, `#automation`, `#customer-experience`).

### F8. Industries
- Six sections, salons, dental clinics and restaurants first, each with what ELIWAIT sets up and a call to action that preselects the industry on the form (`/contact?industry=salon`).

### F9. About
- Story, mission, vision, approach (how ELIWAIT works with clients). No team section: the team is not shown on the site for now (2026-12-27).

### F10. Contact
- Consultation form (F11), WhatsApp button, email link, city, and a short FAQ (4–6 questions).

### F11. Consultation form
- Fields: name, business name, phone, email (optional), industry (select), service (select: the six services plus "Not sure yet"), message (optional), consent checkbox, hidden honeypot.
- Reads `?industry=` and `?service=` from the URL to preselect.
- Validates in the browser and on the server with the same Zod schema.
- Errors appear under each field and are announced to screen readers.
- The submit button shows a spinner and is disabled while sending.
- Success: the form is replaced by "Thanks, we'll reply on WhatsApp within one working day" plus a WhatsApp button.
- Failure: a message with the WhatsApp link as a fallback; typed data stays in the form.
- Without JavaScript the form still posts (form-encoded); the API saves it and redirects to `/contact?sent=1` or `?failed=1` (docs/API.md).

### F12. Privacy Policy and Terms
- Plain-language pages; Privacy explains what the form collects, why, how long it's kept (24 months) and how to ask for deletion.

### F13. 404 page
- Brand-styled "Page not found" with links to Home and Contact (`app/not-found.tsx`). Returns status 404 with a noindex tag.

### F14. Our work (`/work`)
- **Hidden for now (2026-12-27).** The route is in `app/_work` (a private folder, so `/work` returns the 404 page) and `showWorkPage` in `content/work.ts` is `false`, which leaves it out of the nav, footer and sitemap. To bring it back: rename `app/_work` to `app/work` and set `showWorkPage` to `true`.
- Hero, the featured project (Splitmate, with a coded app mockup) and client feedback. All copy is in `content/work.ts`.
- "Visit project" stays hidden until `featured.visit.url` is a real `https://` address.
- Testimonials marked `isSample: true` show only in development and previews, with a "Sample" tag. Production (`VERCEL_ENV=production`) shows real ones only; with none, the whole feedback section is left out (`lib/testimonials.ts`). Never invent client names.
- From 1024 px with a mouse, the cards move left to right in a 40 s loop, in CSS only. They stop while the cursor is over the row or a card has focus; keyboard focus also brings the focused button on screen.
- On smaller screens, touch devices and with reduced motion, the row is a still list to swipe or scroll.
- The second copy of the cards (needed for the loop) is hidden from screen readers and Tab.
- Structured data: BreadcrumbList only, no Review or rating.

## Phase 2 and later (not built now)

| Feature | Phase |
|---|---|
| Case studies (detail pages for Our work) | 2 |
| Client testimonials and Google reviews | 2 |
| Industry landing pages for ads | 3 |
| Blog | 3 |
| Products page | Later |
| Careers page | Later |
