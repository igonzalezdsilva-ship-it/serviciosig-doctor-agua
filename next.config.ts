import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // El proyecto vive en Google Drive (macOS bloquea binarios nativos como sharp).
    unoptimized: true,
  },
};

export default nextConfig;
