import { createMDX } from "fumadocs-mdx/next";
// import type { NextConfig } from "next";

const nextConfig = {
  /* config options here */
  reactStrictMode: true,
};

const withMDX = createMDX({
  configPath: './source.config.ts'
})

export default withMDX(nextConfig);
// export default nextConfig;
