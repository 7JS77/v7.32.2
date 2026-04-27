/**
 * middleware.ts — v7.32
 *
 * AUDIT FIXES:
 *   1. Removed X-XSS-Protection (deprecated, can introduce IE XSS vectors).
 *   2. Added base-uri 'self' to CSP (blocks <base> tag injection).
 *   3. Added object-src 'none' to CSP (blocks Flash/plugins).
 *   4. Added `preload` to Strict-Transport-Security.
 *   5. Documents a nonce-based script-src implementation to remove
 *      'unsafe-inline' in production (uncomment NONCE BLOCK to activate).
 *
 * ─── NONCE IMPLEMENTATION ───────────────────────────────────────────────────
 * How it works:
 *   1. Middleware generates a crypto-random nonce on every request.
 *   2. Nonce is injected into CSP script-src.
 *   3. Nonce is forwarded to the layout via x-nonce request header.
 *   4. Layout reads it with headers() and passes it to <Script nonce={nonce}>.
 *
 * To activate, uncomment the NONCE BLOCK and update layout.tsx:
 *   import { headers } from 'next/headers';
 *   const nonce = headers().get('x-nonce') ?? '';
 * ─────────────────────────────────────────────────────────────────────────────
 */
import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware({
  locales: ["de", "en", "es"],
  defaultLocale: "de",
  localePrefix: "always",
});

const isDev = process.env.NODE_ENV === "development";
const BUILDER_CDN = "https://cdn.builder.io";
const BUILDER_FRAME_ANCESTOR = "https://app.builder.io";

export function middleware(request: NextRequest) {
  // Step 1: next-intl locale routing
  const response = intlMiddleware(request) ?? NextResponse.next();

  // ── NONCE BLOCK — uncomment to activate nonce-based CSP ──────────────────
  //
  // const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  // const requestHeaders = new Headers(request.headers);
  // requestHeaders.set("x-nonce", nonce);
  // const nonceResponse = NextResponse.next({ request: { headers: requestHeaders } });
  // response.headers.forEach((v, k) => nonceResponse.headers.set(k, v));
  // nonceResponse.headers.set("Content-Security-Policy", buildCSP(nonce));
  // return nonceResponse;
  //
  // ── End NONCE BLOCK ───────────────────────────────────────────────────────

  // Step 2: Remove deprecated header
  // AUDIT FIX: X-XSS-Protection is deprecated and harmful in legacy IE.
  response.headers.delete("X-XSS-Protection");

  // Step 3: Apply hardened security headers
  response.headers.set("Content-Security-Policy", buildCSP());
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (!isDev) {
    // AUDIT FIX: Added `preload` — register domain at https://hstspreload.org
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload"
    );
  }

  return response;
}

function buildCSP(nonce?: string): string {
  const scriptSrc = nonce
    ? `'self' 'nonce-${nonce}' ${BUILDER_CDN}${isDev ? " 'unsafe-eval'" : ""}`
    : `'self' ${BUILDER_CDN}${isDev ? " 'unsafe-eval' 'unsafe-inline'" : " 'unsafe-inline'"}`;

  return [
    "default-src 'self'",
    "base-uri 'self'",       // AUDIT FIX: blocks <base href="..."> injection
    "object-src 'none'",     // AUDIT FIX: blocks Flash/browser plugins
    `script-src ${scriptSrc}`,
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${BUILDER_CDN}`,
    `font-src 'self' data: https://fonts.gstatic.com ${BUILDER_CDN}`,
    `img-src 'self' data: blob: ${BUILDER_CDN} https://*.builder.io`,
    `connect-src 'self' ${BUILDER_CDN} https://builder.io${isDev ? " wss://localhost:* ws://localhost:*" : ""}`,
    `frame-ancestors 'self' ${BUILDER_FRAME_ANCESTOR}`,
    `frame-src 'self' ${BUILDER_CDN}`,
  ].join("; ");
}

export const config = {
  matcher: [
    "/",
    "/(de|en|es)/:path*",
    "/((?!api|_next|_vercel|builder-preview|.*\\..*).*)",
  ],
};
