import { z } from "zod";
import { form } from "@/content/contact";

// One schema for the form (browser) and /api/contact (server). Rules from docs/API.md.

export const industries = ["salon", "dental", "restaurant", "gym", "retail", "other"] as const;
// Must match the ids in content/services.ts (tests/validation.test.ts checks) and the database check (docs/Database.md).
export const services = ["website", "mobile-apps", "custom-software", "marketing-seo", "automation", "customer-experience", "not-sure"] as const;

// Turns what people type into digits with the country code, the form WhatsApp links need:
// "98765 43210", "098765-43210" and "+91 98765 43210" all become "919876543210".
// A bare 10-digit number is taken as Indian (the form's +91 hint).
export function normalizePhone(raw: string) {
  const digits = raw.replace(/[\s-]/g, "").replace(/^\+/, "").replace(/^0(?=\d{10}$)/, "");
  return /^\d{10}$/.test(digits) ? `91${digits}` : digits;
}

// An empty input arrives as "" or whitespace: treat it as "not given".
const blank = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

const e = form.errors;

export const leadSchema = z.object({
  name: z.string(e.name).trim().min(2, e.name).max(80, e.name),
  businessName: z.string(e.businessName).trim().min(2, e.businessName).max(120, e.businessName),
  phone: z.string(e.phone).transform(normalizePhone).pipe(z.string().regex(/^\d{10,15}$/, e.phone)),
  email: z.preprocess(blank, z.email(e.email).max(200, e.email).optional()),
  industry: z.enum(industries, e.industry),
  service: z.enum(services, e.service),
  message: z.preprocess(blank, z.string().trim().max(1000, e.message).optional()),
  consent: z.literal(true, e.consent),
  sourcePage: z.preprocess(blank, z.string().max(200).optional()),
  utmSource: z.preprocess(blank, z.string().max(200).optional()),
});

export type Lead = z.infer<typeof leadSchema>;

// First message per field, in the shape docs/API.md returns: { phone: "Enter a valid phone number" }.
export function fieldErrors(error: z.ZodError) {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    fields[key] ??= issue.message;
  }
  return fields;
}
