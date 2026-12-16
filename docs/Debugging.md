# Debugging: ELIWAIT Technologies website

## Where to look first

| Problem area | Look at |
|---|---|
| Page or layout | Browser DevTools (Console, Elements), test at 360 px |
| Form or API | Browser Network tab → `/api/contact` response; Vercel → Project → Logs |
| Leads | Supabase → Table Editor → `leads`; Supabase → Logs |
| Emails | Resend → Emails (shows delivered, bounced, spam) |
| Build or deploy | Vercel → Deployments → the failed build's log |
| Search and indexing | Google Search Console → Pages and URL Inspection |

## Common problems

### The form shows an error for every submission
1. Network tab: what status does `/api/contact` return?
2. **500:** check Vercel logs. Usually `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY` is missing in that environment, or the `leads` table doesn't exist.
3. **400:** compare the request body to `API.md`. Usually a select value doesn't match the allowed list.
4. **429:** you sent more than 5 tests in 10 minutes. Wait, or restart the dev server locally.

### Lead is saved but no email arrives
- Resend dashboard: is the email there? If "bounced", check `LEAD_NOTIFY_EMAIL`.
- Not there: check `RESEND_API_KEY` in Vercel and the server logs.
- In spam: the sending domain isn't verified. Finish SPF and DKIM in Resend.

### Works locally, fails on Vercel
- Environment variables are set per environment (Production / Preview / Development). Check all three.
- After changing variables, redeploy; they aren't applied to old builds.

### `NEXT_PUBLIC_...` value is empty in the browser
Public variables are baked in at build time. Set them in Vercel, then redeploy.

### WhatsApp button opens the wrong chat or a blank page
- The number must be digits only with the country code: `91XXXXXXXXXX` (no `+`, spaces or leading 0).
- The prefilled text must be URL-encoded with `encodeURIComponent`.

### Fonts flash or look different
Use `next/font/google` in `app/layout.tsx`, not a `<link>` to Google Fonts. Apply the font's `className` on `<html>`.

### Layout breaks on phones
- Look for fixed widths (`w-[600px]`), long words or URLs without `break-words`, and images without `max-w-full`.
- Check DevTools device mode at 360 px and with the menu open.

### Lighthouse performance is low
- Use `next/image` with `width`, `height` and `priority` on the hero image only.
- Keep the hero mosaic tiles as HTML and SVG; only the three photo slots are images.
- Check that no client-side library was added to every page.

### Pages aren't showing on Google
- Search Console → URL Inspection → Request indexing.
- Check `robots.ts` doesn't block production and `sitemap.ts` uses the production `NEXT_PUBLIC_SITE_URL`.
- New sites can take 1–4 weeks to appear.

### Build fails with a type error
Run `npm run typecheck` locally, fix, push again.

## Logging rules

- Log the error type and request ID, never the phone number, email or message.
- Use `console.error("contact_insert_failed", { code })` style messages so they're easy to search in Vercel logs.

## Rolling back

Vercel → Deployments → pick the last working deployment → **Promote to Production**. It takes seconds and doesn't touch the database.
