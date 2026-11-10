import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 纯静态导出到 out/，可直接托管在 Cloudflare Pages 等静态托管平台。
  output: "export",
  reactStrictMode: true,
};

export default nextConfig;
