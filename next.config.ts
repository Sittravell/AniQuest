import type { NextConfig } from 'next';
import withBundleAnalyzer from '@next/bundle-analyzer';

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/jikan/:path*',
        destination: 'https://api.jikan.moe/v4/:path*',
      },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
