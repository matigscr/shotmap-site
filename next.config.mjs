/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/scrapline', destination: '/bolted-and-loaded', permanent: true },
      { source: '/scrapline/privacy', destination: '/bolted-and-loaded/privacy', permanent: true },
      { source: '/scrapline/support.html', destination: '/bolted-and-loaded', permanent: true },
      { source: '/scrapline/privacy.html', destination: '/bolted-and-loaded/privacy', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: '/bolted-and-loaded', destination: '/bolted-and-loaded/support.html' },
      { source: '/bolted-and-loaded/privacy', destination: '/bolted-and-loaded/privacy.html' },
    ];
  },
  async headers() {
    return ['/scrapline/:path*', '/bolted-and-loaded/:path*'].map(source => ({
      source,
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, follow' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'Content-Security-Policy', value: "default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" },
      ],
    }));
  },
};

export default nextConfig;
