import { existsSync } from "node:fs";
import type { NextConfig } from "next";

// Which hero photos exist, checked once here: pages can be re-rendered on a server that has no public/ folder.
const heroPhotos = ["salon", "dental", "restaurant"].filter((name) => existsSync(`public/images/hero/${name}.jpg`));

const nextConfig: NextConfig = {
  /* config options here */
  env: { HERO_PHOTOS: heroPhotos.join() },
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
