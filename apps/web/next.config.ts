import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@signaldesk/shared", "@signaldesk/ui"],
};

export default nextConfig;
