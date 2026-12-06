import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A plain static site: runs on Vercel today and can move to any static host later.
  output: "export",
  // Cache Components / partial prefetching are left off: static export doesn't support them.
  images: { unoptimized: true },
  // Dua root layout (id dan en), jadi halaman 404 butuh app/global-not-found.tsx.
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
