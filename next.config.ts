import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ['@sendbird/uikit-react'],
  experimental: {
    optimizePackageImports: ['@sendbird/uikit-react'],
  },
  webpack: (config) => {
    // Optimize WebSocket connections
    config.resolve.fallback = {
      ...config.resolve.fallback,
      net: false,
      tls: false,
      fs: false,
    };

    return config;
  },
  // Improve connection stability
  compress: true,
};

export default nextConfig;
