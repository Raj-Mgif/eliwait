import { describe, expect, it } from "vitest";
import { isRateLimited } from "@/lib/rate-limit";
import { form } from "@/content/contact";
import { services as serviceContent } from "@/content/services";
import { leadSchema, normalizePhone, services } from "@/lib/validation";

const valid = { name: "Test User", businessName: "Test Salon", phone: "9876543210", industry: "salon", service: "automation", consent: true };
const errors = (input: object) => {
  const r = leadSchema.safeParse(input);
  return r.success ? [] : r.error.issues.map((i) => i.path[0]);
};

describe("leadSchema", () => {
  it("accepts a valid lead", () => expect(errors(valid)).toEqual([]));

  it.each(["name", "businessName", "phone", "industry", "service"])("fails without %s", (field) => {
    expect(errors({ ...valid, [field]: undefined })).toEqual([field]);
  });

  it("offers the six services plus Not sure yet, matching the content and the schema", () => {
    expect(form.services.map((o) => o.value)).toEqual([...services]);
    expect(form.services.slice(0, -1)).toEqual(serviceContent.map((s) => ({ value: s.id, label: s.title })));
  });

  it("rejects the retired web-mobile service", () => expect(errors({ ...valid, service: "web-mobile" })).toEqual(["service"]));

  it("treats empty optional fields as not given", () => {
    const r = leadSchema.parse({ ...valid, email: "", message: "  " });
    expect(r.email).toBeUndefined();
    expect(r.message).toBeUndefined();
  });

  it("rejects a bad email, no consent, and long text", () => {
    expect(errors({ ...valid, email: "not-an-email" })).toEqual(["email"]);
    expect(errors({ ...valid, consent: false })).toEqual(["consent"]);
    expect(errors({ ...valid, message: "x".repeat(1001) })).toEqual(["message"]);
    expect(errors({ ...valid, utmSource: "x".repeat(201) })).toEqual(["utmSource"]);
  });

  it("rejects an unknown industry", () => expect(errors({ ...valid, industry: "casino" })).toEqual(["industry"]));
});

describe("phone", () => {
  it.each(["98765 43210", "+91-98765-43210", "9876543210", "098765 43210"])("%s becomes 919876543210", (raw) => {
    expect(leadSchema.parse({ ...valid, phone: raw }).phone).toBe("919876543210");
  });

  it("keeps other country codes", () => expect(normalizePhone("+44 20 7946 0958")).toBe("442079460958"));

  it.each(["12345", "98765abc10", "+91 98765 43210 12345 6"])("rejects %s", (raw) => {
    expect(errors({ ...valid, phone: raw })).toEqual(["phone"]);
  });
});

describe("isRateLimited", () => {
  it("allows 5 requests in 10 minutes, blocks the 6th, then resets", () => {
    const t = 1_000_000;
    const results = Array.from({ length: 6 }, (_, i) => isRateLimited("1.1.1.1", t + i));
    expect(results).toEqual([false, false, false, false, false, true]);
    expect(isRateLimited("2.2.2.2", t)).toBe(false);
    expect(isRateLimited("1.1.1.1", t + 10 * 60 * 1000)).toBe(false);
  });
});
