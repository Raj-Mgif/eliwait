import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Only the production deployment may be indexed; previews and local builds are blocked.
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
