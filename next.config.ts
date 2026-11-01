import type { NextConfig } from "next";
import { withWebVersion } from "./scripts/web-version.mjs";

const nextConfig: NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['sharp'],
  reactStrictMode: false, // Disabled: strict mode double-fires effects, causing Fabric.js canvas disposal race conditions
};

export default withWebVersion(nextConfig);
