import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return [
      { source: "/consultation", destination: "/consultation.html" },
      { source: "/links", destination: "/links.html" },
      { source: "/ad-budget", destination: "/ad-budget.html" },
      { source: "/checkup", destination: "/checkup.html" },
      { source: "/cost", destination: "/cost.html" },
      { source: "/guide", destination: "/guide.html" },
      { source: "/tools", destination: "/tools.html" },
      { source: "/gifts", destination: "/gifts.html" },
      { source: "/wa-link", destination: "/wa-link.html" },
      { source: "/break-even", destination: "/break-even.html" },
    ];
  },
};

export default nextConfig;
