import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // El proyecto vive en Google Drive (macOS bloquea binarios nativos como sharp).
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/certificates/[codigo]/pdf": [
      "./public/images/brand/logo-servicios-ig.png",
      "./src/assets/firma-ivan-gonzalez.png",
    ],
  },
};

export default nextConfig;
