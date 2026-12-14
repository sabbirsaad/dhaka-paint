import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  distDir: process.env.NEXT_DIST_DIR || ".next",
  devIndicators: false,
  // Bundle the demo snapshot (npm run demo:snapshot) into the server functions,
  // so serverless hosts like Netlify can read them at runtime.
  outputFileTracingIncludes: {
    "/": ["./demo-data/**/*"],
    "/**/*": ["./demo-data/**/*"],
  },
};

export default nextConfig;
