/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/scrapline', destination: '/scrapline/support.html' },
      { source: '/scrapline/privacy', destination: '/scrapline/privacy.html' },
    ];
  },
  async headers() {
    return [{
      source: '/scrapline/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, follow' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'Content-Security-Policy', value: "default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" },
      ],
    }];
  },
};

export default nextConfig;
