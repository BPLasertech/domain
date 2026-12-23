import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: { globalNotFound: true },
};

export default config;
