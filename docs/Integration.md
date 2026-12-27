# Integrations: ELIWAIT Technologies website

| Service | Purpose | Cost at launch | Where it's used |
|---|---|---|---|
| WhatsApp click-to-chat | Start a chat with ELIWAIT | Free | Floating button, CTAs, form success |
| Supabase | Store leads | Free tier | `/api/contact` |
| Resend | Email the team about new leads | Free tier (3,000 emails/month) | `/api/contact` |
| Vercel | Hosting, SSL, Web Analytics | Free (Hobby) to start | Whole site |
| Google Search Console | Indexing and search performance | Free | Domain verification |
| Google Business Profile | Local search and Maps | Free | Linked from the footer and structured data |
| Google Fonts (via `next/font`) | Poppins | Free | Self-hosted at build time |

Note: Vercel's Hobby plan is for non-commercial use. Move to the Pro plan once the site is used commercially.

## WhatsApp

Phase 1 uses click-to-chat links only, so there is no API, account approval or cost.

```ts
const text = encodeURIComponent("Hi ELIWAIT, I'd like a free consultation");
const href = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || whatsapp.number}?text=${text}`; // falls back to content/site.ts
```

- The number is in international format without `+` or spaces (e.g. `91XXXXXXXXXX`).
- Use the WhatsApp Business app on that number, with a greeting message and quick replies set up.
- Later: the WhatsApp Business Platform (Cloud API) can send an automatic reply to new website leads. This needs Meta business verification and is out of scope for Phase 1.

## Supabase

- Server-only client in `lib/supabase.ts` using `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
- One operation: `insert` into `leads` (see `Database.md`).
- Row level security on, no policies.

```ts
import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false },
});
```

## Resend

- `lib/email.ts` sends one email per lead to `LEAD_NOTIFY_EMAIL`.
- Subject: `New lead: <business name> (<industry>)`.
- Body: every form field, plus a one-tap WhatsApp link to the lead's number. Plain text only (`text`, not `html`): the body contains form input, and HTML would let a visitor plant links in the team's inbox.
- The sending domain must be verified (SPF and DKIM records) or emails go to spam.

## Vercel Web Analytics

```tsx
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react";
// ...inside <body>: <Analytics />
```

Custom events use `track("whatsapp_click")` from `@vercel/analytics`.

## Google Search Console

1. Add a Domain property for `[domain]`, verify with a DNS TXT record.
2. Submit `https://[domain]/sitemap.xml`.
3. Check Coverage and Performance monthly.

## Google Business Profile

- Category: "Software company" or "Marketing agency" (pick the closest).
- Website: `https://[domain]`.
- Use the alternate logo as the profile picture and the favicon icon where a square mark is needed.

## Future integrations (not in Phase 1)

| Integration | When |
|---|---|
| WhatsApp Cloud API auto-reply to leads | When lead volume justifies it |
| CRM (HubSpot free or Zoho) instead of Supabase | When there's a sales process with stages |
| Calendly or Cal.com booking embed on Contact | If consultations are booked online |
| Google Analytics 4 | If ads need conversion tracking |
