import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  cacheLife: {
    // Portfolio content: served from the static cache, regenerated in the background
    // at most once an hour (ISR). Use POST /api/revalidate for instant updates.
    portfolio: {
      stale: 60 * 5,
      revalidate: 60 * 60,
      expire: 60 * 60 * 24 * 30,
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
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
