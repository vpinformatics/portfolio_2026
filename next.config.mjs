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
  // DaySpark's own pages: plain HTML in public/dayspark, built in the vpi-alarm repo by website/build.py.
  async rewrites() {
    return [
      { source: '/dayspark', destination: '/dayspark/index.html' },
      { source: '/dayspark/:page(features|faq)', destination: '/dayspark/:page.html' },
    ];
  },
};

export default nextConfig;
