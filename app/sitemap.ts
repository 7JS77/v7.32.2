/**
 * app/sitemap.ts — v7.32.1
 *
 * FIX: Removed `import { locales } from '@/lib/i18n'`.
 * Next.js compiles metadata routes (sitemap / robots) through a separate
 * webpack pipeline that can fail to resolve path-alias imports even when
 * tsconfig paths are correctly configured.  Inlining the locales array
 * makes this file completely self-contained and eliminates the build error:
 *   "Module not found: Can't resolve '@/lib/i18n'"
 */
import type { MetadataRoute } from 'next';

// Inlined — mirrors locales in lib/i18n.ts; update both if adding a locale.
const LOCALES = ['de', 'en', 'es'] as const;

const STATIC_ROUTES = [
  '',
  '/markets',
  '/commodities',
  '/intelligence',
  '/incoterms',
  '/about',
  '/contact',
  '/intermediation',
  '/impressum',
  '/datenschutz',
  '/agb',
  '/haftungsausschluss',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://aurexon.at';
  const now     = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    const isDynamic = ['/markets', '/intelligence'].includes(route);
    const isHome    = route === '';
    const isLegal   = [
      '/impressum', '/datenschutz', '/agb', '/haftungsausschluss',
    ].includes(route);

    // Build hreflang alternates map for this route
    const languages: Record<string, string> = {};
    for (const locale of LOCALES) {
      languages[locale] = `${baseUrl}/${locale}${route}`;
    }
    languages['x-default'] = `${baseUrl}/de${route}`;

    for (const locale of LOCALES) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: now,
        changeFrequency: isDynamic
          ? 'hourly'
          : isLegal
            ? 'never'
            : isHome
              ? 'weekly'
              : 'monthly',
        priority: isHome
          ? 1.0
          : isDynamic
            ? 0.9
            : isLegal
              ? 0.2
              : 0.7,
        alternates: { languages },
      });
    }
  }

  return entries;
}
