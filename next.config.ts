import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  experimental: { globalNotFound: true },
};

export default config;
