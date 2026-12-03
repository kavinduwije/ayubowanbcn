import type { NextConfig } from "next";
const config: NextConfig = {
  output: process.env.NODE_ENV === "development" ? undefined : "export",
  images: { unoptimized: true },
  trailingSlash: true,
  allowedDevOrigins: ["127.0.0.1", "[::1]"],
  ...(process.env.NODE_ENV === "development" ? {
    async rewrites() {
      return [{ source: "/api/weather/", destination: "http://127.0.0.1:3004/api/weather" }];
    },
  } : {}),
};
export default config;
