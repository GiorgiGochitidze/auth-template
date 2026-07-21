import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // Intercepts all client calls to /api/...
        source: '/api/:path*',
        // Rewrites them to your NestJS backend server
        destination: 'http://localhost:3001/:path*',
      },
    ];
  },
};

export default nextConfig;