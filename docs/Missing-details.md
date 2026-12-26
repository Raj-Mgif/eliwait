# Missing details and dummy data: ELIWAIT Technologies website

Everything on the site that is a placeholder, a sample or a demo, found by running every page on 2026-12-27. Replace these before launch. Search the code for `[` to find the bracketed ones.

## 1. Business details (show on every page)

| Placeholder | Where it shows | File | Needed |
|---|---|---|---|
| `[YOUR CITY]` | Footer, Contact, Privacy, share images, JSON-LD, and the titles and descriptions of Home, About and Contact | `content/site.ts` (`business.city`) | City name. After changing it, check `npm test` still passes: `tests/seo.test.ts` checks title lengths |
| `[YOUR NUMBER]` | Footer, Contact page, LocalBusiness JSON-LD | `content/site.ts` (`contact.whatsappDisplay`) | Phone written as the Google Business Profile shows it, e.g. `+91 98765 43210` |
| `[YOUR EMAIL]` | Footer, Contact page, Privacy, Terms | `content/site.ts` (`contact.email`) | Public email address |
| Social profiles | Nothing (footer has no social links yet), JSON-LD `sameAs` | `content/site.ts` (`socialProfiles`, empty) | Instagram, Facebook, LinkedIn URLs |

## 2. Environment variables (no `.env.local` exists)

| Variable | Effect while missing |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Every WhatsApp button opens `https://wa.me/?text=...` with **no number** |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Every valid form submission fails with 500 and the visitor sees the error message |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `LEAD_FROM_EMAIL` | No lead email to the team |
| `NEXT_PUBLIC_SITE_URL` | Canonicals, sitemap and share images point at `localhost` or the Vercel domain |

Also needed: the Supabase project with the `leads` table (SQL in `Database.md`), a verified sending domain in Resend, the domain itself and the Vercel project.

## 3. Page content

### Home (`content/home.ts`, `content/industries.ts`)
- Hero mosaic photos: `[PHOTO: salon]`, `[PHOTO: dental]`, `[PHOTO: restaurant]`. Add `public/images/hero/salon.jpg`, `dental.jpg`, `restaurant.jpg` (portrait 4:5, at least 600×750).
- Industry photo slots: "Salon interior photo", "Clinic reception photo", "Restaurant photo" (grey boxes, 4:3).
- Demo content in the mosaic, fine to keep but not real: "Glow Salon" Maps listing, the two chats, booking times, the reminder.
- "Why ELIWAIT" points are proposed and not yet approved.

### Industries (`content/industries.ts`)
- Photo slots: "Salon photo", "Clinic photo", "Restaurant photo" (grey boxes).

### Our work (`content/work.ts`)
- The whole page is hidden for now (`showWorkPage = false`). The items below matter once it's switched back on.
- Five testimonials are **samples**: quotes written for the design, names `[CLIENT NAME]`, businesses `[Salon, city]`, `[Dental clinic, city]`, `[Restaurant, city]`, `[Gym, city]`, `[Retail store, city]`. They show with a "Sample" tag in development and previews and are hidden in production. With none real, the whole feedback section is hidden in production.
- Splitmate link: `[SPLITMATE URL]`, so the "Visit project" button is hidden.
- Splitmate app mockup uses demo data (Weekend trip, ₹1,250, Aman, Riya, hotel split).

### About (`content/about.ts`)
- Story: `[YOUR STORY: why ELIWAIT was started, who started it and the first problem you saw local businesses struggle with.]`
- Team: three members as `[NAME]` / `[ROLE]`, with grey "Team photo" boxes (1:1).

### Privacy and Terms (`content/legal.ts`)
- `Last updated: [DATE]. Draft: have this reviewed by a lawyer before publishing.`
- Privacy says "Our analytics count page visits", but no analytics is installed.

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
- Footer social links
- Links from the Home problem rows to their services
- Logo spinner turn on load and cards fading up on scroll
- The form without JavaScript: it posts form data, which the API rejects, so the lead is lost
