import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Only the homepage moves; /data/runs/*.json stays available here.
        source: "/",
        destination: "https://www.policyengine.org/ai-beliefs",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
