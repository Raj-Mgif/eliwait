import { createClient } from "@supabase/supabase-js";
import type { Lead } from "./validation";

// Service role key: server only. Row level security is on with no policies (docs/Database.md).
export async function saveLead(lead: Lead) {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { error } = await supabase.from("leads").insert({
    name: lead.name,
    business_name: lead.businessName,
    phone: lead.phone,
    email: lead.email ?? null,
    industry: lead.industry,
    service: lead.service,
    message: lead.message ?? null,
    consent: lead.consent,
    source_page: lead.sourcePage ?? null,
    utm_source: lead.utmSource ?? null,
  });
  // code and message only: Postgres puts row values in `details`, which must not reach the logs.
  if (error) throw new Error(`leads insert failed: ${error.code} ${error.message}`);
}
