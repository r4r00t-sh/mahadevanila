import type { NextConfig } from "next";
import { normalizeAdminBasePath } from "./src/config/admin-path";

const isProd = process.env.NODE_ENV === "production";
const adminBasePath = normalizeAdminBasePath(process.env.ADMIN_BASE_PATH ?? process.env.NEXT_PUBLIC_ADMIN_BASE_PATH);

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }] : []),
];

const nextConfig: NextConfig = {
  output: "standalone",
  images: { unoptimized: true },
  trailingSlash: true,
  serverExternalPackages: ["@prisma/client", "prisma"],
  env: {
    NEXT_PUBLIC_ADMIN_BASE_PATH: adminBasePath,
    NEXT_PUBLIC_GOOGLE_SIGNIN: "false",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
