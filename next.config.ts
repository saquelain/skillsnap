import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Diagnostic only: fail a hung prerender in 15s instead of 60s while tracing /blog.
  staticPageGenerationTimeout: 15,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-27e6aaae47ec45618815ff1f7543c382.r2.dev",
      },
    ],
  },
  async redirects() {
    return [
      // Dead pages — redirect to home
      {
        source: '/download',
        destination: '/',
        permanent: true,
      },
      {
        source: '/webinar',
        destination: '/',
        permanent: true,
      },
      {
        source: '/webinar/success',
        destination: '/',
        permanent: true,
      },
      // free-resources/* → root equivalent path
      // e.g. /free-resources/worksheets/class-6/maths → /worksheets/class-6/maths
      {
        source: '/free-resources',
        destination: '/',
        permanent: true,
      },
      {
        source: '/free-resources/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/classes',
        destination: '/',
        permanent: true,
      },
      {
        source: '/classes/:path*',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;