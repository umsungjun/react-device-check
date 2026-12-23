import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Linting is owned by the repo root; the website has no eslint install of its own
  eslint: { ignoreDuringBuilds: true },
  // The repo root has its own lockfile, so pin tracing here so Next doesn't infer the wrong root
  outputFileTracingRoot: path.join(__dirname),
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
};

export default nextConfig;
