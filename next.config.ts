import type { NextConfig } from "next";

// GitHub Pages serves the site from /portfolio. Set NEXT_PUBLIC_BASE_PATH="" for a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  // Upgrade Next.js deliberately rather than via AI-tool reminders in AGENTS.md.
  experimental: { agentUpgrade: false },
};

export default nextConfig;
