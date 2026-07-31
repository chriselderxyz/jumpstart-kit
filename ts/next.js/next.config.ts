import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  devIndicators: false,
  // { // Set to false to disable
  //   position: "top-right",
  // },
  compiler: {
    // removeConsole: { exclude: ["error", "warn"] },
  },
  crossOrigin: "anonymous", // Not needed if serving everything from the same domain with something like Vercel
  experimental: {
    browserDebugInfoInTerminal: true,
    cssChunking: true, // Default, but explicitly set because its experimental
    optimizePackageImports: ["my-packages"], // Custom per app
    ppr: true,
    reactCompiler: true,
  },
  expireTime: 86400, // 1 Day build caching

  async headers() {
    return [
      {
        headers: [
          // Prevent clickjacking
          { key: "X-Frame-Options", value: "DENY" },

          // Prevent MIME type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },

          // Control referrer info
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },

          // Lock down browser features
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), vr=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(), clipboard-write=()",
          },

          // Enforce HTTPS everywhere
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },

          // Isolate browsing context (Spectre protection, cross-origin isolation)
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "require-corp",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },

          // Content Security Policy (CSP) — adjust for your app
          {
            key: "Content-Security-Policy",
            // Note: Remove Google font stuff if loading the fonts with Next.JS Font Module
            // Note: Remove unsafe-eval for production builds
            value: isProd
              ? `
			                default-src 'self';
			                script-src 'self';
			                style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
			                font-src 'self' https://fonts.gstatic.com;
			                img-src 'self' data:;
			                connect-src 'self';
			                frame-ancestors 'none';
			                base-uri 'self';
			                form-action 'self';
			              `.replace(/\s{2,}/g, " ")
              : `
			                default-src 'self';
			                script-src 'self' 'unsafe-inline' 'unsafe-eval';
			                style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
			                font-src 'self' https://fonts.gstatic.com;
			                img-src 'self' data:;
			                connect-src 'self' ws: wss:;
			                frame-ancestors 'none';
			                base-uri 'self';
			                form-action 'self';
			              `.replace(/\s{2,}/g, " "),
          },
        ],
        source: "/(.*)",
      },
    ];
  },
  i18n: {
    defaultLocale: "en-US",
    locales: ["en-US", "en-CA", "fr-CA"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  logging: {
    fetches: {
      fullUrl: true,
      hmrRefreshes: true,
    },
  },
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: false,
  serverExternalPackages: ["my-package"], // Consult Next.JS list of incompatible packages for this
  typedRoutes: true,
};

module.exports = nextConfig;
