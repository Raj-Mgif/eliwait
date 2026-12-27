import { beforeEach, describe, expect, it, vi } from "vitest";

const saveLead = vi.fn();
const sendLeadEmail = vi.fn();
vi.mock("@/lib/supabase", () => ({ saveLead }));
vi.mock("@/lib/email", () => ({ sendLeadEmail }));

const valid = { name: "Test User", businessName: "Test Salon", phone: "98765 43210", industry: "salon", service: "automation", consent: true, company: "" };
let ipCount = 0;
const post = async (body: unknown, ip = `10.0.0.${++ipCount}`) => {
  const { POST } = await import("@/app/api/contact/route");
  const res = await POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
  return { status: res.status, body: await res.json() };
};

beforeEach(() => {
  vi.clearAllMocks();
  saveLead.mockResolvedValue(undefined);
  sendLeadEmail.mockResolvedValue(undefined);
});

describe("POST /api/contact", () => {
  it("saves a valid lead with the cleaned phone, and emails it", async () => {
    expect(await post(valid)).toEqual({ status: 200, body: { ok: true } });
    expect(saveLead).toHaveBeenCalledOnce();
    expect(saveLead.mock.calls[0][0].phone).toBe("919876543210");
    expect(sendLeadEmail).toHaveBeenCalledOnce();
  });

  it("answers 200 to a filled honeypot without saving or emailing", async () => {
    expect(await post({ ...valid, company: "Spam Inc" })).toEqual({ status: 200, body: { ok: true } });
    expect(saveLead).not.toHaveBeenCalled();
    expect(sendLeadEmail).not.toHaveBeenCalled();
  });

  it("returns 400 with the field error for a bad phone", async () => {
    const res = await post({ ...valid, phone: "12345" });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ ok: false, error: "validation", fields: { phone: "Enter a valid phone number" } });
    expect(saveLead).not.toHaveBeenCalled();
  });

  it("returns 400 for a body that isn't JSON", async () => {
    expect((await post("not json")).status).toBe(400);
  });

  it("returns 429 on the 6th request from one IP", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await post(valid, "9.9.9.9")).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });

  it("returns 500 and sends no email when the insert fails", async () => {
    saveLead.mockRejectedValue(new Error("leads insert failed: 23514"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await post(valid)).toEqual({ status: 500, body: { ok: false, error: "server" } });
    expect(sendLeadEmail).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledWith("leads insert failed: 23514");
  });

  it("still returns 200 when the email fails, and logs no personal data", async () => {
    sendLeadEmail.mockRejectedValue(new Error("lead email failed: validation_error"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post(valid)).status).toBe(200);
    const logged = JSON.stringify(log.mock.calls);
    expect(logged).toContain("lead email failed");
    expect(logged).not.toMatch(/9876543210|Test User|Test Salon/);
  });

  it("handles a form posted without JavaScript: saves it and sends the visitor back to /contact", async () => {
    const { POST } = await import("@/app/api/contact/route");
    const form = (fields: Record<string, string>) =>
      POST(new Request("http://localhost/api/contact", { method: "POST", headers: { "x-forwarded-for": `10.1.0.${++ipCount}` }, body: new URLSearchParams(fields) }));
    const ok = await form({ name: "Test User", businessName: "Test Salon", phone: "98765 43210", industry: "salon", service: "automation", consent: "on", company: "" });
    expect(ok.status).toBe(303);
    expect(ok.headers.get("location")).toBe("http://localhost/contact?sent=1");
    expect(saveLead.mock.calls[0][0].phone).toBe("919876543210");
    const bad = await form({ name: "", phone: "1", consent: "on" });
    expect(bad.headers.get("location")).toBe("http://localhost/contact?failed=1");
    expect(saveLead).toHaveBeenCalledOnce();
  });
});
