import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/dashboard", destination: "/portal", permanent: false }];
  },
};

export default nextConfig;
