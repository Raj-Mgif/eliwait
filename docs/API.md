# API: ELIWAIT Technologies website

The site has one endpoint. Everything else is static.

## `POST /api/contact`

Saves a consultation request and emails the team.

### Request

`Content-Type: application/json`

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
| `phone` | string | yes | `^\+?[0-9]{10,15}$` after removing spaces and dashes |
| `email` | string | no | valid email |
| `industry` | enum | yes | `salon`, `dental`, `restaurant`, `gym`, `retail`, `other` |
| `service` | enum | yes | `automation`, `web-mobile`, `marketing-seo`, `customer-experience`, `not-sure` |
| `message` | string | no | max 1000 chars |
| `consent` | boolean | yes | must be `true` |
| `sourcePage` | string | no | |
| `utmSource` | string | no | |
| `company` | string | no | **Honeypot.** Hidden from people; if filled, the request is treated as spam |

### Responses

| Status | Body | When |
|---|---|---|
| 200 | `{ "ok": true }` | Lead saved (also returned for honeypot spam, so bots learn nothing) |
| 400 | `{ "ok": false, "error": "validation", "fields": { "phone": "Enter a valid phone number" } }` | Invalid input |
| 405 | `{ "ok": false, "error": "method_not_allowed" }` | Not a POST |
| 429 | `{ "ok": false, "error": "rate_limited" }` | More than 5 requests from one IP in 10 minutes |
| 500 | `{ "ok": false, "error": "server" }` | Database insert failed |

If the database insert succeeds and the email fails, the response is still 200. The email failure is logged without personal data.

### Steps inside the handler

1. Reject anything but POST.
2. Rate limit by IP.
3. If `company` is filled, return 200 and stop.
4. Validate with the shared Zod schema in `lib/validation.ts`.
5. Insert into `leads` (Supabase, service role key).
6. Send the "New lead" email with Resend.
7. Return `{ ok: true }`.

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
