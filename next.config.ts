import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images straight from /public. They are already resized WebP,
  // so skip Vercel's image optimiser (and its usage limits).
  images: { unoptimized: true },
};

export default nextConfig;
