import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingExcludes: {
    "*": ["./data/**/*", "./scripts/**/*", "./research/**/*"],
  },
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/sitemap_index.xml", destination: "/sitemap-index.xml", permanent: true },
      { source: "/sitemap-index", destination: "/sitemap-index.xml", permanent: true },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: true },
      { source: "/sell-my-house-fast", destination: "/new-jersey", permanent: true },
      { source: "/we-buy-houses-nj", destination: "/services/we-buy-houses-nj", permanent: true },
      { source: "/sell-my-house-fast-nj", destination: "/services/sell-my-house-fast-nj", permanent: true },
      { source: "/cash-home-buyers-nj", destination: "/services/cash-home-buyers-nj", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
