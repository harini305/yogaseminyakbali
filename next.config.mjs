/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async headers() {
    // static art never changes under the same name: let browsers and the CDN keep it for a year
    const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/images/:path*', headers: year },
      { source: '/niche.svg', headers: year },
    ];
  },
  async redirects() {
    // Old WordPress pages now live as sections of the single page.
    return [
      { source: '/seminyak-yoga-studio', destination: '/#schedule', permanent: true },
      { source: '/about-us', destination: '/#studio', permanent: true },
      { source: '/workshops-events', destination: '/#training', permanent: true },
      { source: '/bali-yoga-retreats', destination: '/#training', permanent: true },
      { source: '/good-karma-shop', destination: '/#visit', permanent: true },
      { source: '/contact', destination: '/#visit', permanent: true },
    ];
  },
};

export default nextConfig;
