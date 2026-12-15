/** @type {import('next').NextConfig} */
const isStaging =
  process.env.VERCEL_ENV === 'preview' ||
  process.env.NEXT_PUBLIC_IS_STAGING === 'true';

const nextConfig = {
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['@phosphor-icons/react'],
  },
  async redirects() {
    return [
      // www -> non-www (permanent single-hop 308)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.skyglassiptv-app.com',
          },
        ],
        destination: 'https://skyglassiptv-app.com/:path*',
        permanent: true,
      },
      // Legacy index paths -> /
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
      },
      // Blog slug aliases -> canonical root article URLs
      {
        source: '/blog/skyglass-iptv-on-iphone',
        destination: '/skyglass-iptv-on-iphone/',
        permanent: true,
      },
      {
        source: '/blog/sky-glass-iptv-keeps-buffering',
        destination: '/sky-glass-iptv-keeps-buffering/',
        permanent: true,
      },
      {
        source: '/blog/sky-glass-iptv-downloader-code-for-firestick',
        destination: '/sky-glass-iptv-downloader-code-for-firestick/',
        permanent: true,
      },
      {
        source: '/blog/sky-glass-iptv-app-for-android',
        destination: '/sky-glass-iptv-app-for-android/',
        permanent: true,
      },
    ];
  },
  async headers() {
    if (!isStaging) return [];
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
