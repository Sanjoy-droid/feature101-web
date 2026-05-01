import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.feature101.xyz" }],
        destination: "https://feature101.xyz/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
