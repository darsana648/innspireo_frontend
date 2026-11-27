import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // next/image's default top breakpoint is 3840. The hero photograph is
    // 2400px wide, so a 3840 request is an UPSCALE - the optimizer spends a
    // long WebP encode producing a file no better than the source, and on a
    // cold cache that left the hero blank for 35s. Capping at 1920 keeps the
    // largest real device size and removes the upscale entirely.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
