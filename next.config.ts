import type { NextConfig } from 'next';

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

export default nextConfig;
