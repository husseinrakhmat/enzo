import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@enzo/core", "@enzo/agent"],
  /* config options here */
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
