# Missing details and dummy data: ELIWAIT Technologies website

Everything on the site that is a placeholder, a sample or a demo, found by running every page on 2026-12-27. Replace these before launch. Search the code for `[` to find the bracketed ones.

## 1. Business details (show on every page)

City (Ghaziabad), phone and WhatsApp (+91 90057 29952) and email (support@eliwait.com) are filled in `content/site.ts` (2026-12-27).

| Placeholder | Where it shows | File | Needed |
|---|---|---|---|
| Social profiles | Footer and JSON-LD `sameAs`. Instagram added (2026-12-27) | `content/site.ts` (`socialProfiles`) | Facebook and LinkedIn URLs, if they exist |

## 2. Environment variables (no `.env.local` exists)

| Variable | Effect while missing |
|---|---|
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Every valid form submission fails with 500 and the visitor sees the error message |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `LEAD_FROM_EMAIL` | No lead email to the team |
| `NEXT_PUBLIC_SITE_URL` | Optional: on Vercel the site uses `siteDomain` (https://www.eliwait.com) from `content/site.ts` |

Also needed: the Supabase project with the `leads` table (SQL in `Database.md`), a verified sending domain in Resend, the domain itself and the Vercel project.

## 3. Page content

### Home (`content/home.ts`, `content/industries.ts`)
- Photos: the hero tiles and industry cards use `public/images/industries/<id>.jpg` (square, at least 1200×1200). Salon, dental and restaurant are AI-generated stand-ins (vidIQ, 2026-12-27), not real clients. Replace each with a real photo (same file name) when you have one.
- Demo content in the mosaic, fine to keep but not real: "Glow Salon" Maps listing, the two chats, booking times, the reminder.
- "Why ELIWAIT" points are proposed and not yet approved.

### Industries (`content/industries.ts`)
- Photo slots use the same industry photos as Home (see above).

### Our work (`content/work.ts`)
- The whole page is hidden for now (`showWorkPage = false`). The items below matter once it's switched back on.
- Five testimonials are **samples**: quotes written for the design, names `[CLIENT NAME]`, businesses `[Salon, city]`, `[Dental clinic, city]`, `[Restaurant, city]`, `[Gym, city]`, `[Retail store, city]`. They show with a "Sample" tag in development and previews and are hidden in production. With none real, the whole feedback section is hidden in production.
- Splitmate link: `[SPLITMATE URL]`, so the "Visit project" button is hidden.
- Splitmate app mockup uses demo data (Weekend trip, ₹1,250, Aman, Riya, hotel split).

### About (`content/about.ts`)
- Story: written 2026-12-27 from the brand idea (local businesses losing customers to waiting). Check it matches how ELIWAIT really started and edit `content/about.ts` if not.
- Team section removed: the team is not shown on the site for now.

### Privacy and Terms (`content/legal.ts`)
- Dated 27 December 2026; the draft notice was taken off the page. Still needs a lawyer's review.
- The analytics sentence was removed from Privacy (no analytics installed). Put it back if analytics is added.

## 4. Brand files

- Favicon: `app/icon.tsx` draws a stand-in "e". Replace with `favicon.ico`, `icon.png`, `apple-icon.png` from the logo suite.
- Alternate logo (`ELIWAIT-Technologies-alternate-*.svg`) is missing; the footer uses the primary logo.

## 5. Decisions still open (`prd.md`, `Plan.md`)

- Confirm service 03 (Digital Marketing & Local SEO)
- Final tagline
- Approve the "Why ELIWAIT" points
- Real photos or drawn mockups at launch
- Domain name

## 6. Specified but not built

- Analytics (Vercel Web Analytics and the `cta_click`, `whatsapp_click`, `form_submit_*` events)
- Logo spinner turn on load and cards fading up on scroll
