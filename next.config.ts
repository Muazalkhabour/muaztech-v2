import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return [
      { source: "/consultation", destination: "/consultation.html" },
      { source: "/links", destination: "/links.html" },
    ];
  },
};

export default nextConfig;
