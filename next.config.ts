import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.womsolutions.in",
        pathname: "/static/media/**",
      },
    ],
  },
};

export default nextConfig;
