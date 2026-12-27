# API: ELIWAIT Technologies website

The site has one endpoint. Everything else is static.

## `POST /api/contact`

Saves a consultation request and emails the team.

### Request

`Content-Type: application/json`

A form posted before the page's script has loaded arrives form-encoded instead. It is validated and saved the same way, but the answer is a `303` redirect to `/contact?sent=1` (saved, or honeypot) or `/contact?failed=1` (any error), and the Contact page shows the success or error message.

```json
{
  "name": "Priya Sharma",
  "businessName": "Glow Salon",
  "phone": "+919876543210",
  "email": "priya@example.com",
  "industry": "salon",
  "service": "automation",
  "message": "We miss a lot of WhatsApp booking messages.",
  "consent": true,
  "sourcePage": "/contact",
  "utmSource": "instagram",
  "company": ""
}
```

| Field | Type | Required | Rules |
|---|---|---|---|
| `name` | string | yes | 2–80 chars |
| `businessName` | string | yes | 2–120 chars |
| `phone` | string | yes | Spaces, dashes and a leading `+` or `0` are removed; a 10-digit number gets `91` in front. The result must be 10–15 digits and is what gets saved (`919876543210`), ready for `wa.me` links |
| `email` | string | no | valid email, max 200 chars; `""` counts as not given |
| `industry` | enum | yes | `salon`, `dental`, `restaurant`, `gym`, `retail`, `other` |
| `service` | enum | yes | `website`, `mobile-apps`, `custom-software`, `marketing-seo`, `automation`, `customer-experience`, `not-sure` (since 2026-12-15) |
| `message` | string | no | max 1000 chars; blank counts as not given |
| `consent` | boolean | yes | must be `true` |
| `sourcePage` | string | no | max 200 chars |
| `utmSource` | string | no | max 200 chars |
| `company` | string | no | **Honeypot.** Hidden from people; if filled, the request is treated as spam |

### Responses

| Status | Body | When |
|---|---|---|
| 200 | `{ "ok": true }` | Lead saved (also returned for honeypot spam, so bots learn nothing) |
| 400 | `{ "ok": false, "error": "validation", "fields": { "phone": "Enter a valid phone number" } }` | Invalid input or a body that isn't JSON. Messages come from `content/contact.ts` |
| 405 | Empty body (sent by Next.js) | Not a POST: the route only exports `POST` |
| 429 | `{ "ok": false, "error": "rate_limited" }` | More than 5 requests from one IP in 10 minutes. Counted in memory per server instance: see `lib/rate-limit.ts` |
| 500 | `{ "ok": false, "error": "server" }` | Database insert failed |

If the database insert succeeds and the email fails, the response is still 200. The email failure is logged without personal data. The email is plain text, never HTML, because it contains form input.

### Steps inside the handler

1. Rate limit by IP (Next.js has already rejected anything but POST).
2. If `company` is filled, return 200 and stop.
3. Validate with the shared Zod schema in `lib/validation.ts`.
4. Insert into `leads` (Supabase, service role key).
5. Send the "New lead" email with Resend.
6. Return `{ ok: true }`.

### Example

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","businessName":"Test Salon","phone":"9876543210","industry":"salon","service":"automation","consent":true,"company":""}'
```

## Links, not endpoints

| Link | Format |
|---|---|
| WhatsApp | `https://wa.me/<number>?text=Hi%20ELIWAIT%2C%20I%27d%20like%20a%20free%20consultation` |
| Phone | `tel:+91XXXXXXXXXX` |
| Email | `mailto:[email]` |
