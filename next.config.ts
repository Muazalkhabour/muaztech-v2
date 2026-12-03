import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return [
      { source: "/consultation", destination: "/consultation.html" },
      { source: "/links", destination: "/links.html" },
      { source: "/ad-budget", destination: "/ad-budget.html" },
      { source: "/checkup", destination: "/checkup.html" },
    ];
  },
};

export default nextConfig;
