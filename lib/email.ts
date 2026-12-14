import { Resend } from "resend";
import type { Lead } from "./validation";

// Plain text, never HTML: form input goes into this email, and HTML would let anyone add fake links.
export async function sendLeadEmail(lead: Lead) {
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.LEAD_FROM_EMAIL!,
    to: process.env.LEAD_NOTIFY_EMAIL!,
    subject: `New lead: ${lead.businessName} (${lead.industry})`,
    text: [
      `Name: ${lead.name}`,
      `Business: ${lead.businessName}`,
      `Phone: +${lead.phone}`,
      `WhatsApp: https://wa.me/${lead.phone}`,
      `Email: ${lead.email ?? "-"}`,
      `Industry: ${lead.industry}`,
      `Service: ${lead.service}`,
      `Message: ${lead.message ?? "-"}`,
      `Page: ${lead.sourcePage ?? "-"}`,
      `Source: ${lead.utmSource ?? "-"}`,
    ].join("\n"),
  });
  if (error) throw new Error(`lead email failed: ${error.name}`);
}
