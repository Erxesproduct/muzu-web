import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.zochil.shop" },
      { protocol: "https", hostname: "*.zochil.shop" },
      { protocol: "https", hostname: "muzu.mn" },
    ],
  },
};

export default nextConfig;
