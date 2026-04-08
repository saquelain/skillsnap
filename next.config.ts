import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-27e6aaae47ec45618815ff1f7543c382.r2.dev",
      },
    ],
  },
};

export default nextConfig;