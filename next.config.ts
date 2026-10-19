import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a production build run alongside `next dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Source photos are all ≤1416px wide, so larger variants or q90 only add
    // bytes and extra cached transformations on Vercel without adding detail.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days: fewer re-optimisations
    // Only our own photos may be optimised, so arbitrary paths can't inflate
    // Vercel's image transformation count. No remote images are allowed.
    localPatterns: [{ pathname: "/img/**", search: "" }],
  },
  poweredByHeader: false,
};

export default nextConfig;
