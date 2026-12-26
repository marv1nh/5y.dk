import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is rendered at build time into ./out, which Cloudflare serves
  // as static assets. There is no server code to run.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
