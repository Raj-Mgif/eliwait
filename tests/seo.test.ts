import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import { faq } from "@/content/faq";
import { seo, type PagePath } from "@/content/seo";
import { services } from "@/content/services";
import { structuredData } from "@/lib/seo";

const paths = Object.keys(seo) as PagePath[];

describe("page titles and descriptions", () => {
  it.each(paths)("%s: title under 60, description under 155 characters", (path) => {
    expect(seo[path].title.length).toBeLessThanOrEqual(60);
    expect(seo[path].description.length).toBeLessThanOrEqual(155);
  });

  it("are unique", () => {
    expect(new Set(paths.map((p) => seo[p].title)).size).toBe(paths.length);
    expect(new Set(paths.map((p) => seo[p].description)).size).toBe(paths.length);
  });
});

describe("robots.txt", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("allows everything on production and lists the sitemap", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(robots()).toMatchObject({ rules: { userAgent: "*", allow: "/" }, sitemap: expect.stringMatching(/\/sitemap\.xml$/) });
  });

  it.each(["preview", "development", undefined])("blocks everything when VERCEL_ENV is %s", (env) => {
    vi.stubEnv("VERCEL_ENV", env);
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});

describe("structured data", () => {
  const types = (path: PagePath) => structuredData(path)["@graph"].map((n) => n["@type"]);

  it.each(paths)("%s has a BreadcrumbList", (path) => expect(types(path)).toContain("BreadcrumbList"));

  it("Home has Organization and LocalBusiness, with no invented address or ratings", () => {
    expect(types("/")).toEqual(["Organization", "LocalBusiness", "BreadcrumbList"]);
    const text = JSON.stringify(structuredData("/"));
    expect(text).not.toMatch(/streetAddress|aggregateRating|review/);
  });

  it("Solutions has one Service per service and Contact has the whole FAQ", () => {
    expect(types("/solutions").filter((t) => t === "Service")).toHaveLength(services.length);
    const faqNode = structuredData("/contact")["@graph"][0] as { mainEntity: unknown[] };
    expect(faqNode.mainEntity).toHaveLength(faq.length);
  });
});
