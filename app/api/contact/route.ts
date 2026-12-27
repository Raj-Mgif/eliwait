import { sendLeadEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { saveLead } from "@/lib/supabase";
import { fieldErrors, leadSchema } from "@/lib/validation";

// A form posted before the script loaded (form-encoded, docs/Feature.md F11): read it like the script would.
async function readForm(request: Request) {
  const data = await request.formData();
  const text = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: text("name"),
    businessName: text("businessName"),
    phone: text("phone"),
    email: text("email"),
    industry: text("industry"),
    service: text("service"),
    message: text("message"),
    consent: data.get("consent") === "on",
    sourcePage: "/contact",
    company: text("company"),
  };
}

// Only POST is exported, so Next.js answers every other method with 405.
export async function POST(request: Request) {
  const isForm = !request.headers.get("content-type")?.includes("application/json");
  // A plain form post gets a page back, not JSON: the Contact page with a thank-you or an error note.
  const reply = (json: Record<string, unknown>, status = 200) =>
    isForm ? Response.redirect(new URL(`/contact?${status === 200 ? "sent" : "failed"}=1`, request.url), 303) : Response.json(json, { status });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return reply({ ok: false, error: "rate_limited" }, 429);

  const body = await (isForm ? readForm(request) : request.json()).catch(() => null);
  if (!body || typeof body !== "object") return reply({ ok: false, error: "validation", fields: {} }, 400);

  // Honeypot: bots get the same answer as people, and nothing is saved.
  if (body.company) return reply({ ok: true });

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return reply({ ok: false, error: "validation", fields: fieldErrors(parsed.error) }, 400);

  try {
    await saveLead(parsed.data);
  } catch (error) {
    console.error((error as Error).message); // messages carry codes only, never personal data
    return reply({ ok: false, error: "server" }, 500);
  }

  // The lead is saved, so an email failure must not tell the visitor it failed.
  await sendLeadEmail(parsed.data).catch((error: Error) => console.error(error.message));
  return reply({ ok: true });
}
