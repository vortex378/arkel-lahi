import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/service", destination: "/about", permanent: true },
      // Old site's services page, still listed in Bing.
      { source: "/services", destination: "/studio", permanent: true },
      { source: "/services/:path*", destination: "/studio", permanent: true },
    ]
  },
  partialPrefetching: true,
  // Two root layouts (English and Albanian), so unmatched URLs need one shared 404.
  experimental: { globalNotFound: true },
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
