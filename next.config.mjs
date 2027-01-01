/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  // www is a second copy of the site, so send it to the same page on the main address.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.vpinformatics.in' }],
        destination: 'https://vpinformatics.in/:path*',
        statusCode: 301,
      },
    ];
  },
  // DaySpark's own pages: plain HTML in public/dayspark, built in the vpi-alarm repo by website/build.py.
  async rewrites() {
    return [
      { source: '/dayspark', destination: '/dayspark/index.html' },
      { source: '/dayspark/:page(features|faq)', destination: '/dayspark/:page.html' },
      // The private SEO tracker: plain HTML in public/seo-tracker, with its data behind /api/seo-tracker.
      { source: '/seo-tracker', destination: '/seo-tracker/index.html' },
    ];
  },
  async headers() {
    return [
      {
        source: '/seo-tracker/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Content-Security-Policy', value: "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" },
          { key: 'Referrer-Policy', value: 'same-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
