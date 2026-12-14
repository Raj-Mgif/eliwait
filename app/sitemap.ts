import type { MetadataRoute } from "next";
import { seo, type PagePath } from "@/content/seo";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(seo) as PagePath[]).map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: seo[path].lastModified,
  }));
}
