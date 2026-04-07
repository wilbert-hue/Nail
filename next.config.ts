import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  output: 'standalone',
  serverExternalPackages: ['fs', 'path'],
  turbopack: {},
  // Add this — prevents issues with binary modules in Cloud Functions
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [...(config.externals || []), 'archiver'];
    }
    return config;
  },
};

export default nextConfig;