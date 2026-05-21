import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@cursor/sdk'],
  transpilePackages: [],
  // Explicitly set the workspace root to suppress the multiple lockfiles warning
  outputFileTracingRoot: path.join(__dirname, '../../..'),
  experimental: {
    externalDir: true,
  },
  outputFileTracingIncludes: {
    '/api/**': ['./data/reports/**/*'],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@src': path.join(__dirname, '../../src'),
    };
    return config;
  },
};

export default nextConfig;
