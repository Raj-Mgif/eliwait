import type { MetadataRoute } from "next";
import { seo, type PagePath } from "@/content/seo";
import { showWorkPage } from "@/content/work";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(seo) as PagePath[])
    .filter((path) => showWorkPage || path !== "/work")
    .map((path) => ({
      url: `${siteUrl}${path === "/" ? "" : path}`,
      lastModified: seo[path].lastModified,
    }));
}
