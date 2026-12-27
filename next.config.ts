import { existsSync } from "node:fs";
import type { NextConfig } from "next";

// Which industry photos exist, checked once here: pages can be re-rendered on a server that has no public/ folder.
const industryPhotos = ["salon", "dental", "restaurant"].filter((id) => existsSync(`public/images/industries/${id}.jpg`));

const nextConfig: NextConfig = {
  /* config options here */
  env: { INDUSTRY_PHOTOS: industryPhotos.join() },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
