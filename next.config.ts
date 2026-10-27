import type { NextConfig } from "next";
const config: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next" : ".next-build",
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;
