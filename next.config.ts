import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/#keywords",
        permanent: true,
      },
      {
        source: "/layanan",
        destination: "/#keywords",
        permanent: true,
      },
      {
        source: "/building-demolition-services-bali",
        destination: "/jasa-bongkar-bangunan-bali",
        permanent: true,
      },
      {
        source: "/hotel-demolition-contractor-bali",
        destination: "/hotel-demolition-bali",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
