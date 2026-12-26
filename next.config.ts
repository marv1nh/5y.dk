import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is rendered at build time into ./out, which Cloudflare serves
  // as static assets. There is no server code to run.
  output: "export",
  images: { unoptimized: true },
  // Lets `npm run dev` work at 127.0.0.1 as well as localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
