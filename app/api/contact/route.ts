import { sendLeadEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { saveLead } from "@/lib/supabase";
import { fieldErrors, leadSchema } from "@/lib/validation";

// Only POST is exported, so Next.js answers every other method with 405.
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ ok: false, error: "validation", fields: {} }, { status: 400 });

  // Honeypot: bots get the same answer as people, and nothing is saved.
  if (body.company) return Response.json({ ok: true });

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "validation", fields: fieldErrors(parsed.error) }, { status: 400 });
  }

  try {
    await saveLead(parsed.data);
  } catch (error) {
    console.error((error as Error).message); // messages carry codes only, never personal data
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }

  // The lead is saved, so an email failure must not tell the visitor it failed.
  await sendLeadEmail(parsed.data).catch((error: Error) => console.error(error.message));
  return Response.json({ ok: true });
}
