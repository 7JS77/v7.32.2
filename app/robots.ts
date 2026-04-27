/**
 * app/robots.ts — v7.32.1
 *
 * FIX: Fully self-contained — no external imports.
 * Same reasoning as sitemap.ts: Next.js metadata-route webpack pipeline
 * must not resolve any @/ path-alias imports.
 */
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://aurexon.at';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/builder-preview',
          '/*/impressum',
          '/*/datenschutz',
          '/*/agb',
          '/*/haftungsausschluss',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host:    baseUrl,
  };
}
