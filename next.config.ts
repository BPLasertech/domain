import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  experimental: { globalNotFound: true },
};

export default config;
