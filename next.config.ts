import type { NextConfig } from "next";

// The branch preview is mounted without changing the legacy main deployment.
const mounted = process.env.DABANNA_MOUNT === "1" || process.env.CF_PAGES_BRANCH === "dabanna-nog-integration";
const nextConfig: NextConfig = {
  basePath: mounted ? "/names-of-god" : "",
  env: { NEXT_PUBLIC_DABANNA_MOUNT: mounted ? "1" : "0" },
  // Cloudflare Pages compatibility
  images: {
    unoptimized: true, // Cloudflare doesn't support Next.js image optimization
  },
};

export default nextConfig;
