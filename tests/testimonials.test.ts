import { afterEach, describe, expect, it, vi } from "vitest";
import { testimonials } from "@/content/work";
import { visibleTestimonials } from "@/lib/testimonials";

const sample = { quote: "a", name: "[CLIENT NAME]", business: "[Salon, city]", isSample: true };
const real = { ...sample, quote: "b", isSample: false };

describe("visibleTestimonials", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("drops samples in production", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(visibleTestimonials([sample, real])).toEqual([real]);
  });

  it("returns an empty list in production when only samples exist", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(visibleTestimonials([sample, sample])).toEqual([]);
  });

  it.each(["preview", "development", undefined])("shows everything when VERCEL_ENV is %s", (env) => {
    vi.stubEnv("VERCEL_ENV", env);
    expect(visibleTestimonials([sample, real])).toEqual([sample, real]);
  });

  it("every entry with a placeholder name or business is marked as a sample", () => {
    for (const t of testimonials) if (/\[/.test(t.name + t.business)) expect(t.isSample).toBe(true);
  });
});
