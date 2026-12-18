import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Only the App Router (.tsx) files in src/app are real pages. The legacy Vite
  // src/pages/*.jsx files must not be compiled as Next.js Pages Router routes.
  pageExtensions: ["ts", "tsx"],
};

export default nextConfig;