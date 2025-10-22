import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static exports for better Netlify compatibility
  output: 'export',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,

  // Image optimization configuration for static export
  images: {
    unoptimized: true,
  },

  // Disable server-side features not compatible with static export
  experimental: {
    // Set Turbopack root explicitly to avoid workspace root inference issues
    turbo: {
      root: __dirname,
    },
  }
};

export default nextConfig;
