import type { NextConfig } from "next";

const tunnelOrigins = [
  "*.ngrok-free.app",
  "*.ngrok.io",
  "*.ngrok.app",
  "*.trycloudflare.com",
  ...(process.env.ALLOWED_DEV_ORIGINS?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? []),
];

const nextConfig: NextConfig = {
  // Required for ngrok / Cloudflare Tunnel when previewing localhost in dev.
  allowedDevOrigins: tunnelOrigins,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
