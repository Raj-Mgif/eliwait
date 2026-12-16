# Testing: ELIWAIT Technologies website

## What gets tested

| Level | Tool | Covers |
|---|---|---|
| Unit | Vitest | Zod schema, phone normalising, rate limiter, honeypot logic |
| API | Vitest (route handler called directly, Supabase and Resend mocked) | Every response code in `API.md` |
| End-to-end | Playwright (mobile Chrome + desktop Chrome) | Navigation, menu, form success and error, WhatsApp link |
| Accessibility | `@axe-core/playwright` in e2e + manual keyboard pass | WCAG 2.1 AA |
| Performance and SEO | Lighthouse (Chrome DevTools or PageSpeed Insights) | Scores of 90+ on mobile |
| Manual | Real Android and iPhone | Form, WhatsApp button, layout |

## Unit tests (must have)

- Valid payload passes the schema.
- Missing name, business name, phone, industry or service fails with the right field error.
- Phone: `98765 43210`, `+91-98765-43210` and `9876543210` pass after normalising; `12345` fails.
- `consent: false` fails.
- Message over 1000 chars fails.
- Rate limiter allows 5 requests in 10 minutes and blocks the 6th.

## API tests (must have)

| Case | Expected |
|---|---|
| Valid lead | 200, one insert, one email |
| Honeypot filled | 200, no insert, no email |
| Invalid phone | 400 with `fields.phone` |
| GET request | 405 (Next.js does this; checked with `curl`, not Vitest) |
| 6th request from one IP | 429 |
| Supabase insert fails | 500, no email |
| Email fails after insert | 200, error logged without personal data |

## End-to-end tests (must have)

1. Home loads; hero heading and both buttons visible at 360×640.
2. Mobile menu opens, links work, Escape closes it.
3. Every nav link reaches its page with the right `<title>`.
4. Contact form: submit empty → field errors shown; fill correctly → success message (API mocked with `page.route`).
5. `/contact?industry=dental` preselects Dental clinics.
6. WhatsApp button `href` starts with `https://wa.me/` and contains the prefilled text.
7. Unknown URL shows the 404 page.
8. axe finds no serious or critical violations on each page.
9. Each page has one h1, a canonical URL and valid JSON-LD.
10. Our work: loads at 360 px, the nav link is current, duplicate cards can't be focused, the row stops on hover and focus, and stays still with reduced motion.
11. Home hero: the headline reads as one sentence; the mosaic is hidden from screen readers, can't be focused and loops without a seam; nothing animates with reduced motion.

## Manual launch checklist

- [ ] All pages on Android Chrome, iPhone Safari, desktop Chrome, Firefox and Edge
- [ ] Keyboard only: every link, button and field reachable, focus ring visible
- [ ] Screen reader (TalkBack or VoiceOver) reads the form labels and errors
- [ ] Lighthouse mobile 90+ on Home and Contact
- [ ] Real lead submitted on production arrives in Supabase and in the inbox
- [ ] WhatsApp button opens the app on a phone with the right number and text
- [ ] Share preview (OG image) looks right on WhatsApp and LinkedIn
- [ ] No placeholder text left (search the code for `[` placeholders and `TODO`)
- [ ] Favicon shows in the browser tab and on a phone home screen

## Running

```bash
npm test             # unit + API
npm run test:e2e     # end-to-end: starts the dev server on port 3200, runs e2e/ in mobile and desktop Chrome
```

Tests run on every pull request before merging into `main`.
