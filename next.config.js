/** @type {import('next').NextConfig} */

const securityHeaders =
  process.env.NODE_ENV === 'production'
    ? [
        // Require https
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        // XSS protection
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        // Prevent app from being embedded in an iframe
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN',
        },
      ]
    : [];

const nextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  ...(process.env.NODE_ENV === 'production' && {
    typescript: {
      ignoreBuildErrors: true,
    },
    distDir: 'build',
    exportPathMap: async () => {
      return {
        '/': { page: '/' },
        '/projects': { page: '/projects/lyra-finance' },
        '/projects/lyra-finance': { page: '/projects/lyra-finance' },
      };
    },
    headers: async () => {
      return [
        {
          source: '/:path*',
          headers: securityHeaders,
        },
      ];
    },
  }),
};

module.exports = nextConfig;
