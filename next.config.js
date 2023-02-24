/** @type {import('next').NextConfig} */

const nextConfig = {
  distDir: 'build',
  exportPathMap: async function () {
    return {
      '/': { page: '/' },
      '/projects': { page: '/projects/lyra-finance' },
      '/projects/lyra-finance': { page: '/projects/lyra-finance' },
    };
  },
  reactStrictMode: false,
  ...(process.env.NODE_ENV === 'production' && {
    typescript: {
      ignoreBuildErrors: true,
    },
    eslint: {
      ignoreDuringBuilds: true,
    },
  }),
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
