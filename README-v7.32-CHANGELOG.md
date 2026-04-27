# Aurexon GmbH — v7.32 Audit Remediation Changelog

> **Upgrade path:** v7.30 → v7.32
> **Scope:** Security hardening, SEO fixes, performance improvements, DX clean-up
> All changes are non-breaking and backwards-compatible.

---

## Phase 1 — Configuration, Tooling & DX

### `.env.example`
- Added `REDIS_URL=redis://localhost:6379` with inline documentation explaining
  that Upstash Redis provides a free tier on Vercel via the Marketplace integration.

### `package.json` (v7.30.0 → v7.32.0)
- **Fixed** the `format` script: now targets
  `{app,components,contexts,lib,services,types}/**/*.{ts,tsx,json}`
  (was pointing at the non-existent `src/` prefix).
- **Added** `@next/bundle-analyzer` to `devDependencies`
  (activated via `ANALYZE=true npm run build`).
- **Added** `eslint-plugin-jsx-a11y` to `devDependencies`.
- **Added** `.eslintrc.json` extending `next/core-web-vitals` +
  `plugin:jsx-a11y/recommended`.

### `tailwind.config.ts`
- **Removed** the dead `./pages/**/*.{js,ts,jsx,tsx,mdx}` content glob
  (project uses App Router only; no `pages/` directory exists).
- **Added** a TODO comment for `darkMode: 'media'` for when a light-mode
  variant is implemented.
- **Consolidated** `fadeIn` + `slideUp` keyframes into a single `fadeSlideUp`
  (see Phase 5).

### `next.config.mjs`
- **Wrapped** the exported config with
  `withBundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })`.
- **Added** `contentDispositionType: 'attachment'` to the `images` config
  object alongside the existing `dangerouslyAllowSVG: true`. Without this
  pairing, browsers can content-sniff SVG responses and execute embedded scripts.

---

## Phase 2 — SEO & Next.js Metadata API

### `app/sitemap.ts`
- **Added** per-URL `alternates.languages` map containing `de`, `en`, `es`,
  and `x-default` (pointing to `/de`). This generates
  `<link rel="alternate" hreflang="...">` signals that Google requires for
  international SEO.
- **Changed** legal page `changeFrequency` from `'yearly'` to `'never'`.
- **Changed** legal page `priority` from `0.3` to `0.2`.

### `app/robots.ts`
- **Added** explicit `Disallow` rules for:
  - `/builder-preview` — internal Builder.io preview URL must never be indexed.
  - `/*/impressum`, `/*/datenschutz`, `/*/agb`, `/*/haftungsausschluss`
    — legal boilerplate pages provide no search-engine value.

### `app/[locale]/layout.tsx`
- **Added** `alternates.languages` to the `generateMetadata()` return value,
  causing Next.js to emit `<link rel="alternate" hreflang="de|en|es|x-default">`
  tags in `<head>` for every page under the locale layout.

---

## Phase 3 — Performance & Architecture

### `components/LazyRechartsWrapper.tsx` *(new file)*
- Wraps `CommodityChart` with `next/dynamic({ ssr: false })` to prevent
  Cumulative Layout Shift (CLS) caused by Recharts' server-side rendering
  mismatch.
- Provides an explicit skeleton with `minHeight: '340px'` that reserves layout
  space before hydration — eliminating the layout shift entirely.
- **Usage:** replace
  `import CommodityChart from '@/components/CommodityChart'`
  with
  `import { LazyCommodityChart } from '@/components/LazyRechartsWrapper'`.

### `services/newsService.ts`
- **Added** `next: { revalidate: 1800 }` to every `fetch()` call inside
  `fetchFeed()`. This hooks each HTTP request into Next.js's Data Cache,
  preventing the same RSS URL from being fetched multiple times across
  concurrent server renders within the same 30-minute window.
  The `unstable_cache` layer (unchanged) stores the *parsed* result;
  the fetch-level cache prevents the upstream HTTP round-trip.

### `builder-config.ts`
- **Added** a `console.warn()` in non-production environments when the
  placeholder API key is still present. Developers now get an explicit
  server-log warning instead of a silent 404.

---

## Phase 4 — Security (CSP & Headers)

### `middleware.ts` + `next.config.mjs`
- **Removed** `X-XSS-Protection: 1; mode=block`. This header is deprecated and
  can [introduce XSS vulnerabilities in legacy IE](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection).
  Modern browser security relies entirely on CSP.
- **Added** `base-uri 'self'` to CSP. Prevents an attacker from injecting
  `<base href="https://evil.com">` to redirect all relative URLs.
- **Added** `object-src 'none'` to CSP. Blocks Flash, Java applets, and
  all browser plugin execution.
- **Added** `preload` to `Strict-Transport-Security`
  (`max-age=31536000; includeSubDomains; preload`). Register the domain at
  <https://hstspreload.org> to be baked into browser HSTS preload lists.
- **Documented** a complete nonce-based `script-src` implementation in
  `middleware.ts` comments. When uncommented, this replaces `'unsafe-inline'`
  with `'nonce-<random>'` on every request, hardening the CSP against inline
  script injection while preserving Builder.io compatibility.

---

## Phase 5 — CSS Cleanup

### `app/globals.css`
- **Consolidated** the `fadeIn` and `slideUp` `@keyframes` blocks — they were
  byte-for-byte identical:
  `from { opacity:0; transform:translateY(20px) }` →
  `to { opacity:1; transform:translateY(0) }`.
- Both replaced by a single `fadeSlideUp` keyframe.
- `tailwind.config.ts` `animation` entries for `fade-in` and `slide-up` both
  reference `fadeSlideUp`.
- Both `.animate-fade-in` and `.animate-slide-up` utility classes continue to
  work without any component changes required.

---

## Files Modified / Created

| File | Type | Change |
|------|------|--------|
| `.env.example` | Modified | Added `REDIS_URL` with Upstash docs |
| `package.json` | Modified | Format script fix; added `@next/bundle-analyzer`, `eslint-plugin-jsx-a11y` |
| `.eslintrc.json` | **New** | jsx-a11y plugin + recommended rules |
| `tailwind.config.ts` | Modified | Dead glob removed; keyframes consolidated |
| `next.config.mjs` | Modified | Bundle-analyzer wrapper; `contentDispositionType`; HSTS `preload`; `base-uri`/`object-src` in CSP |
| `app/robots.ts` | Modified | Added `/builder-preview` + legal page Disallow rules |
| `app/sitemap.ts` | Modified | Per-URL `alternates.languages` hreflang map; legal pages `changeFrequency: 'never'` |
| `app/[locale]/layout.tsx` | Modified | `alternates.languages` via Next.js Metadata API |
| `components/LazyRechartsWrapper.tsx` | **New** | `next/dynamic ssr:false` CLS-free wrapper for Recharts |
| `services/newsService.ts` | Modified | `next: { revalidate: 1800 }` on every `fetch()` inside `fetchFeed()` |
| `builder-config.ts` | Modified | `console.warn` in non-production for placeholder key |
| `middleware.ts` | Modified | `X-XSS-Protection` removed; `base-uri`/`object-src`/`preload`/nonce pattern added |
| `app/globals.css` | Modified | Duplicate keyframes consolidated into `fadeSlideUp` |

---

## Post-Deployment Checklist

- [ ] `npm install` — picks up `@next/bundle-analyzer` + `eslint-plugin-jsx-a11y`
- [ ] `npm run lint` — verify jsx-a11y rules pass across all components
- [ ] `ANALYZE=true npm run build` — inspect bundle; target Recharts code-split
- [ ] Set `REDIS_URL` in Vercel (add Upstash integration from Marketplace)
- [ ] Set `NEXT_PUBLIC_BUILDER_API_KEY` in Vercel environment variables
- [ ] Register `aurexon.at` at <https://hstspreload.org> (requires HSTS preload directive already deployed)
- [ ] Uncomment the NONCE BLOCK in `middleware.ts` for full `'unsafe-inline'` removal
- [ ] Update `MarketsPageClient.tsx` to use `LazyCommodityChart` instead of `CommodityChart`
