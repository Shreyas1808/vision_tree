import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/**": ["./storage/**/*"],
  },
};

export default nextConfig;
