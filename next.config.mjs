/**
 * next.config.mjs — v7.32
 *
 * AUDIT FIXES:
 *   1. Wrapped with withBundleAnalyzer (ANALYZE=true npm run build to activate).
 *   2. Added contentDispositionType: 'attachment' alongside dangerouslyAllowSVG.
 *   3. Removed X-XSS-Protection from headers() (moved to middleware.ts).
 *   4. Added base-uri + object-src to CSP, preload to HSTS.
 */
import createNextIntlPlugin from "next-intl/plugin";
import bundleAnalyzer from "@next/bundle-analyzer";

const withNextIntl = createNextIntlPlugin("./lib/i18n.ts");

// AUDIT FIX: Bundle analyzer — activated via ANALYZE=true env var only.
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const isDev = process.env.NODE_ENV === "development";
const BUILDER_FRAME_ANCESTOR = "https://app.builder.io";
const BUILDER_CDN = "https://cdn.builder.io";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    // AUDIT FIX: contentDispositionType prevents SVG content-sniffing XSS.
    // Must be set alongside dangerouslyAllowSVG: true.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.builder.io" },
      { protocol: "https", hostname: "*.builder.io" },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          // NOTE: X-XSS-Protection intentionally omitted (see middleware.ts).
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              `script-src 'self' ${BUILDER_CDN} ${isDev ? "'unsafe-eval' 'unsafe-inline'" : "'unsafe-inline'"}`,
              `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${BUILDER_CDN}`,
              `font-src 'self' data: https://fonts.gstatic.com ${BUILDER_CDN}`,
              `img-src 'self' data: blob: ${BUILDER_CDN} https://*.builder.io`,
              `connect-src 'self' ${BUILDER_CDN} https://builder.io${isDev ? " wss://localhost:* ws://localhost:*" : ""}`,
              `frame-ancestors 'self' ${BUILDER_FRAME_ANCESTOR}`,
              `frame-src 'self' ${BUILDER_CDN}`,
            ].join("; "),
          },
          {
            key: "Strict-Transport-Security",
            // AUDIT FIX: Added `preload` directive.
            value: isDev ? "" : "max-age=31536000; includeSubDomains; preload",
          },
        ].filter((h) => h.value !== ""),
      },
      {
        source: "/_next/static/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/api/(.*)",
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
    ];
  },
};

export default withBundleAnalyzer(withNextIntl(nextConfig));
