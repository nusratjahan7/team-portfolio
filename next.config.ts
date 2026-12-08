import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Local art direction only needs a couple of entry points.
    qualities: [75, 92],
  },
};

export default nextConfig;
