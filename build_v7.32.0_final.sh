#!/usr/bin/env bash
# =============================================================================
# build_v7.32.0_final.sh — Aurexon GmbH v7.32.0 Final Assembly Script
#
# Implements:
#   Task 1 — "Institutional Ivory" Light Mode (CSS variables + Tailwind mapping)
#   Task 2 — "Builder.io Fortress" (AurexonButton, builder-registry, CSS guard)
#   Task 3 — Full zip delivery
#
# Usage (run from project root):
#   chmod +x build_v7.32.0_final.sh && ./build_v7.32.0_final.sh
# =============================================================================
set -e

OUTDIR="aurexon-v7.32.0"
ZIPNAME="aurexon-v7.32.0-final.zip"

echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║  Aurexon GmbH — v7.32.0 Final Assembly                           ║"
echo "║  Task 1: Institutional Ivory Light Mode                           ║"
echo "║  Task 2: Builder.io Fortress                                      ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""

# ── Step 1: Clean and scaffold output directory ───────────────────────────────
echo "🗂  Scaffolding ${OUTDIR}/ ..."
rm -rf "${OUTDIR}" "${ZIPNAME}"
mkdir -p "${OUTDIR}"

# ── Step 2: Copy all existing source files ────────────────────────────────────
echo "📋 Copying existing source tree ..."
for item in \
  app components contexts lib services types \
  middleware.ts next.config.mjs package.json \
  tailwind.config.ts tsconfig.json postcss.config.js \
  vitest.config.ts .eslintrc.json .prettierrc .npmrc \
  vercel.json render.yaml docker-compose.yml Dockerfile \
  .env.example README-v7.32-CHANGELOG.md; do
  if [ -e "${item}" ]; then
    cp -r "${item}" "${OUTDIR}/" 2>/dev/null && echo "  ✓  ${item}" || true
  fi
done

# Ensure all required sub-directories exist in OUTDIR
mkdir -p \
  "${OUTDIR}/app" \
  "${OUTDIR}/components/ui" \
  "${OUTDIR}/lib" \
  "${OUTDIR}/services"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  TASK 1 — Institutional Ivory Light Mode"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# =============================================================================
# OVERWRITE: app/globals.css
# =============================================================================
echo "  📝 Writing app/globals.css ..."
cat > "${OUTDIR}/app/globals.css" << 'EOF_GLOBALS_CSS'
/* =============================================================================
   globals.css — v7.32.0
   "Institutional Ivory" Light Mode via CSS Custom Properties

   Architecture:
     :root                           → Default Dark ("Aurexon Obsidian")
     @media (prefers-color-scheme: light) → Light ("Institutional Ivory")

   All Tailwind color utilities that reference CSS variables are declared in
   tailwind.config.ts using `var(--color-*)` tokens, so no `dark:` classes
   are needed anywhere in the component tree.
   ============================================================================= */

/* Fonts are self-hosted via next/font/google in layout.tsx */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* =============================================================================
   CSS CUSTOM PROPERTIES
   ============================================================================= */

@layer base {
  /* ── Default: Dark Mode ("Aurexon Obsidian") ─────────────────────────────── */
  :root {
    /* Backgrounds */
    --color-bg-main:    #0A0B0D;
    --color-bg-surface: #111318;
    --color-bg-card:    #181C22;
    --color-bg-card-2:  #1E2330;
    --color-bg-card-3:  #252B38;

    /* Text */
    --color-text-main:      #E8E4DC;
    --color-text-secondary: #9B9689;
    --color-text-tertiary:  #7A7873;
    --color-text-muted:     #3E3C39;

    /* Borders */
    --color-border:        rgba(200, 169, 110, 0.13);
    --color-border-subtle: rgba(255, 255, 255, 0.06);
    --color-border-muted:  rgba(255, 255, 255, 0.08);

    /* Brand Gold */
    --color-gold:       #C8A96E;
    --color-gold-hover: #E9C176;
    --color-gold-dark:  #8B7040;

    /* Semantic */
    --color-success: #3DAA72;
    --color-error:   #C05050;
    --color-warning: #E8A830;
    --color-info:    #5A9BC8;

    /* Font stacks (injected by next/font) */
    --font-cormorant: 'Cormorant Garamond', Georgia, serif;
    --font-syne:      'Syne', -apple-system, sans-serif;
    --font-jetbrains: 'JetBrains Mono', monospace;
  }

  /* ── Light Mode: "Institutional Ivory" ──────────────────────────────────── */
  /*
     Target audience: Conservative institutional investors who visit on
     corporate laptops / high-brightness displays with system light mode.
     Palette keeps gold accents muted to maintain premium feel on white.
  */
  @media (prefers-color-scheme: light) {
    :root {
      /* Backgrounds — warm ivory, not clinical white */
      --color-bg-main:    #F9F8F4;
      --color-bg-surface: #F3F1EB;
      --color-bg-card:    #EFECE5;
      --color-bg-card-2:  #E8E4DC;
      --color-bg-card-3:  #DDD9D0;

      /* Text — deep charcoal, not pure black */
      --color-text-main:      #1A1C23;
      --color-text-secondary: #4A4740;
      --color-text-tertiary:  #6B6860;
      --color-text-muted:     #9B9689;

      /* Borders — warm stone tones */
      --color-border:        #D8D4CC;
      --color-border-subtle: rgba(26, 28, 35, 0.10);
      --color-border-muted:  rgba(26, 28, 35, 0.14);

      /* Brand Gold — darkened for contrast on ivory backgrounds */
      --color-gold:       #B28F4A;
      --color-gold-hover: #8B7040;
      --color-gold-dark:  #7A6235;

      /* Semantic (lightened for ivory backgrounds) */
      --color-success: #2E8055;
      --color-error:   #A03030;
      --color-warning: #C07820;
      --color-info:    #3A78A8;
    }
  }

  /* ── Base element resets ─────────────────────────────────────────────────── */
  * { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; font-size: 16px; }

  body {
    font-family: var(--font-syne);
    background-color: var(--color-bg-main);
    color: var(--color-text-main);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    /* Smooth background/color transitions when OS theme switches */
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  ::selection {
    background-color: var(--color-gold);
    color: var(--color-bg-main);
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--color-bg-main); }
  ::-webkit-scrollbar-thumb { background: var(--color-gold-dark); border-radius: 2px; }

  :focus-visible { outline: 2px solid var(--color-gold); outline-offset: 2px; }
  :focus:not(:focus-visible) { outline: none; }
}

/* =============================================================================
   COMPONENT CLASSES
   ============================================================================= */

@layer components {
  .skip-link {
    @apply absolute -top-full left-2 z-[9999] bg-gold text-ink font-body text-xs font-bold
           tracking-wider uppercase px-4 py-3 transition-all;
  }
  .skip-link:focus { @apply top-2; }

  .btn-primary {
    @apply inline-block px-5 py-3 bg-gold text-ink font-body text-xs font-bold
           tracking-wider uppercase transition-all duration-fast
           hover:bg-gold-hover active:scale-95 focus-visible:outline-2;
  }

  .btn-outline {
    @apply inline-block px-5 py-3 bg-transparent text-gold border border-gold-dark
           font-body text-xs font-bold tracking-wider uppercase transition-all duration-fast
           hover:border-gold hover:text-gold-hover active:scale-95;
  }

  .btn-text {
    @apply inline-block px-4 py-3 bg-transparent text-text-secondary font-body text-sm
           font-semibold transition-colors duration-fast hover:text-gold;
  }

  .section-eyebrow {
    @apply inline-flex items-center gap-3 text-xs font-bold tracking-ultra uppercase text-gold mb-4;
  }
  .section-eyebrow::before { content: ''; @apply block w-5 h-px bg-gold; }

  .section-title  { @apply font-display text-4xl font-light leading-tight text-text-primary mb-3; }
  .section-subtitle { @apply text-base leading-relaxed text-text-secondary max-w-2xl mb-12; }

  .data-disclaimer { @apply flex items-start gap-3 bg-black/10 border border-border-subtle p-3 mt-4; }
  .data-disclaimer-text { @apply text-xs leading-snug text-text-tertiary font-mono; }

  .form-label { @apply block text-xs font-bold tracking-wider uppercase text-text-secondary mb-2; }
  .form-input {
    @apply w-full bg-card border border-border-subtle text-text-primary font-body text-sm
           px-4 py-3 outline-none transition-colors duration-fast
           focus:border-gold-dark placeholder:text-text-muted;
  }
  .form-input.error { @apply border-error; }
  .form-error { @apply text-xs text-error mt-1 min-h-4; }

  .live-dot {
    @apply flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-success;
  }
  .live-dot::before {
    content: '';
    @apply block w-1.5 h-1.5 rounded-full bg-success animate-pulse-gold;
  }

  .card-border  { @apply border border-border-default; }
  .skeleton     { @apply animate-pulse bg-card-2 rounded-sm; }

  .badge-delayed { @apply inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono font-semibold text-warning bg-warning/10; }
  .badge-daily   { @apply inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono font-semibold text-info   bg-info/10; }
}

/* =============================================================================
   UTILITIES
   ============================================================================= */

@layer utilities {
  .text-balance { text-wrap: balance; }

  .gradient-radial-gold {
    background: radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 68%);
  }

  /* AUDIT FIX (v7.32): Both utilities share the consolidated fadeSlideUp keyframe. */
  .animate-fade-in  { animation: fadeSlideUp 0.65s ease-out forwards; will-change: transform, opacity; }
  .animate-slide-up { animation: fadeSlideUp 0.65s ease-out forwards; will-change: transform, opacity; }
}

/* =============================================================================
   KEYFRAMES
   (fadeIn + slideUp were identical in v7.30 — consolidated into fadeSlideUp)
   ============================================================================= */

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.ticker-scroll {
  animation: ticker-scroll 60s linear infinite;
  will-change: transform;
  transform: translateZ(0);
  backface-visibility: hidden;
}
.ticker-scroll:hover { animation-play-state: paused; }

@keyframes ticker-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.checklist-item {
  opacity: 0;
  transform: translateX(14px);
  transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}
.checklist-item.visible { opacity: 1; transform: translateX(0); }

.toast-enter { animation: toastEnter 0.25s ease-out forwards; will-change: transform, opacity; }
.toast-exit  { animation: toastExit  0.25s ease-in  forwards; will-change: transform, opacity; }

@keyframes toastEnter { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
@keyframes toastExit  { from { opacity: 1; transform: translateX(0); }   to { opacity: 0; transform: translateX(20px); } }

.cookie-slide-up { animation: cookieSlideUp 0.4s ease-out forwards; will-change: transform, opacity; }
@keyframes cookieSlideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

/* Responsive table helpers */
@media (max-width: 768px) {
  .responsive-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .responsive-table-wrap table { min-width: 560px; }
  .sticky-col { position: sticky; left: 0; background: var(--color-bg-card); z-index: 1; }
}

/* =============================================================================
   TASK 2 — BUILDER.IO FORTRESS
   Prevents Builder.io drag-and-drop blocks from breaking the Aurexon aesthetic.

   Rules applied to every element that lives inside a Builder-rendered component
   (.builder-component) to enforce brand typography and prevent rogue border-radii
   on button-like anchors which would conflict with our sharp-edge design language.
   ============================================================================= */

/* Force brand font stack across ALL Builder-rendered content */
.builder-component * {
  font-family: inherit !important;
  /* Prevent Builder's default block styles overriding line-height */
  line-height: inherit;
}

/* Strip builder-injected border-radius from anchor tags styled as buttons.
   Our design language is sharp-edged (border-radius: 0) by design.          */
.builder-component a[role="button"],
.builder-component [class*="builder-button"],
.builder-component [data-builder-component] a {
  border-radius: 0 !important;
}

/* Prevent Builder's inline block wrapper from leaking white backgrounds
   in the dark-mode palette                                                   */
.builder-component > div[class^="builder-blocks"] {
  background: transparent !important;
}
EOF_GLOBALS_CSS
echo "     ✓  app/globals.css written (CSS variables + light-mode + Builder fortress)"

# =============================================================================
# OVERWRITE: tailwind.config.ts
# =============================================================================
echo "  📝 Writing tailwind.config.ts ..."
cat > "${OUTDIR}/tailwind.config.ts" << 'EOF_TAILWIND'
/**
 * tailwind.config.ts — v7.32.0
 *
 * "Institutional Ivory" Light Mode integration:
 *   All color tokens that need light/dark switching are mapped to CSS custom
 *   properties defined in globals.css. Tailwind generates the utility classes;
 *   the actual color value is resolved at runtime by the browser from the
 *   @media (prefers-color-scheme) block — zero dark: classes required.
 *
 * Audit fixes retained from v7.32:
 *   - Removed dead ./pages/** content glob.
 *   - Consolidated fadeIn + slideUp into fadeSlideUp keyframe.
 *   - darkMode: 'media' enabled to align with CSS variable strategy.
 */
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    // ./pages/** intentionally omitted — project uses App Router only
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  // Align with globals.css @media (prefers-color-scheme: light) strategy.
  // Components use semantic tokens (e.g. bg-ink, text-text-primary) that
  // resolve to the correct value via CSS variables — no dark: prefix needed.
  darkMode: 'media',

  theme: {
    extend: {
      letterSpacing: {
        ultra: '0.2em',
      },

      colors: {
        // ── CSS-variable-backed tokens (light/dark aware) ─────────────────────
        // These map Tailwind utility classes to CSS custom properties so the
        // browser resolves the correct value based on the OS color scheme.
        ink: {
          DEFAULT: 'var(--color-bg-main)',
          2:       'var(--color-bg-surface)',
          3:       'var(--color-bg-card)',
          4:       'var(--color-bg-card-2)',
          5:       'var(--color-bg-card-3)',
        },
        card:  'var(--color-bg-card)',
        'card-2': 'var(--color-bg-card-2)',

        text: {
          primary:   'var(--color-text-main)',
          secondary: 'var(--color-text-secondary)',
          tertiary:  'var(--color-text-tertiary)',
          muted:     'var(--color-text-muted)',
        },

        gold: {
          DEFAULT: 'var(--color-gold)',
          hover:   'var(--color-gold-hover)',
          light:   'var(--color-gold-hover)',   // alias — both map to hover token
          dark:    'var(--color-gold-dark)',
          // Static values used where CSS variables cannot be used (e.g. SVG fill)
          xsubtle: 'rgba(200,169,110,0.07)',
          subtle:  'rgba(200,169,110,0.12)',
          muted:   'rgba(200,169,110,0.25)',
        },

        border: {
          default:  'var(--color-border)',
          subtle:   'var(--color-border-subtle)',
          muted:    'var(--color-border-muted)',
          emphasis: 'var(--color-gold-dark)',
        },

        success: {
          DEFAULT: 'var(--color-success)',
          bg: 'rgba(61,170,114,0.12)',
        },
        error: {
          DEFAULT: 'var(--color-error)',
          bg: 'rgba(192,80,80,0.12)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          bg: 'rgba(232,168,48,0.08)',
        },
        info: 'var(--color-info)',
      },

      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'Times New Roman', 'serif'],
        body:    ['var(--font-syne)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'Fira Code', 'Consolas', 'monospace'],
      },

      fontSize: {
        xs:   '0.64rem',
        sm:   '0.8rem',
        base: '1rem',
        lg:   '1.25rem',
        xl:   '1.563rem',
        '2xl':'1.953rem',
        '3xl':'2.441rem',
        '4xl':'3.052rem',
        '5xl':'3.815rem',
      },

      spacing: {
        1: '0.25rem',  2: '0.5rem',  3: '0.75rem',
        4: '1rem',     5: '1.25rem', 6: '1.5rem',
        8: '2rem',    10: '2.5rem', 12: '3rem',
        16: '4rem',   20: '5rem',   24: '6rem',
      },

      boxShadow: {
        'glow-gold':        '0 0 20px rgba(200,169,110,0.15)',
        'glow-gold-strong': '0 0 30px rgba(200,169,110,0.25)',
        sm: '0 1px 2px rgba(0,0,0,0.3)',
        md: '0 4px 6px rgba(0,0,0,0.4)',
        lg: '0 10px 15px rgba(0,0,0,0.5)',
        xl: '0 20px 25px rgba(0,0,0,0.6)',
      },

      borderRadius: {
        sm: '2px', md: '4px', lg: '8px', xl: '12px',
      },

      transitionDuration: {
        fast: '150ms', normal: '250ms', slow: '400ms', slower: '600ms',
      },

      animation: {
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        ticker:       'ticker 60s linear infinite',
        // Both animate-fade-in and animate-slide-up share the consolidated keyframe
        'fade-in':    'fadeSlideUp 0.65s ease-out forwards',
        'slide-up':   'fadeSlideUp 0.65s ease-out forwards',
        'spin-slow':  'spin 0.7s linear infinite',
      },

      keyframes: {
        'pulse-gold': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.5', transform: 'scale(1.3)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // Consolidated from duplicate fadeIn + slideUp (audit fix v7.32)
        fadeSlideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },

      screens: {
        sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px',
      },
    },
  },

  plugins: [],
};

export default config;
EOF_TAILWIND
echo "     ✓  tailwind.config.ts written (CSS-variable color tokens + darkMode: media)"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  TASK 2 — Builder.io Fortress"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# =============================================================================
# NEW FILE: components/ui/AurexonButton.tsx
# =============================================================================
echo "  📝 Writing components/ui/AurexonButton.tsx ..."
mkdir -p "${OUTDIR}/components/ui"
cat > "${OUTDIR}/components/ui/AurexonButton.tsx" << 'EOF_BUTTON'
/**
 * components/ui/AurexonButton.tsx — v7.32.0
 *
 * The canonical, Builder.io-safe button primitive for Aurexon GmbH.
 *
 * WHY THIS EXISTS:
 *   Builder.io's default block library injects rounded corners, generic font
 *   stacks, and inconsistent padding that breaks the "Private Wealth" sharp-
 *   edge aesthetic. This component enforces our .btn-primary / .btn-outline
 *   Tailwind classes so marketing teams can add CTAs in the visual editor
 *   without touching code — while the brand is protected by the class contract.
 *
 * BUILDER.IO REGISTRATION:
 *   Registered in builder-registry.ts. The visual editor exposes:
 *     - label (string)       — button text
 *     - variant (primary|outline) — visual style
 *     - href (string, opt.)  — renders as <a> when set; <button> otherwise
 *     - size (sm|md|lg)      — controls padding scale
 *     - fullWidth (boolean)  — stretches to container width
 *     - disabled (boolean)
 *     - onClick action via Builder event bindings
 *
 * USAGE IN REACT:
 *   <AurexonButton variant="primary" href="/de/intermediation">
 *     Vermittlung anfragen
 *   </AurexonButton>
 */

'use client';

import type { FC, ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

export type AurexonButtonVariant = 'primary' | 'outline';
export type AurexonButtonSize    = 'sm' | 'md' | 'lg';

interface AurexonButtonBaseProps {
  /** Button label text or any inline content */
  children?: ReactNode;
  /** Visual style. Defaults to 'primary'. */
  variant?: AurexonButtonVariant;
  /**
   * Size scale.
   * sm → compact (e.g. table actions)
   * md → default (matches .btn-primary padding)
   * lg → hero / primary CTA
   */
  size?: AurexonButtonSize;
  /** When true the button stretches to 100% of its container */
  fullWidth?: boolean;
  /** Additional CSS classes — appended AFTER the variant class */
  className?: string;
}

// Discriminated union: href makes it an anchor, otherwise a button
type AnchorProps  = AurexonButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement>  & { href: string;    as?: 'a' };
type ButtonProps  = AurexonButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement>  & { href?: undefined; as?: 'button' };
type AurexonButtonProps = AnchorProps | ButtonProps;

// ── Size modifiers ────────────────────────────────────────────────────────────
// These extend — not override — the base .btn-* padding defined in globals.css.

const SIZE_CLASSES: Record<AurexonButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[10px]',
  md: '',           // no override — use .btn-* defaults
  lg: 'px-8 py-4 text-sm',
};

// ── Component ─────────────────────────────────────────────────────────────────

export const AurexonButton: FC<AurexonButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  href,
  ...rest
}) => {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  const sizeClass    = SIZE_CLASSES[size];
  const widthClass   = fullWidth ? 'w-full text-center' : '';

  const combinedClass = [variantClass, sizeClass, widthClass, className]
    .filter(Boolean)
    .join(' ');

  // Render as <a> when href is provided (internal or external link CTAs)
  if (href !== undefined) {
    return (
      <a
        href={href}
        className={combinedClass}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  // Default: semantic <button>
  return (
    <button
      type="button"
      className={combinedClass}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};

export default AurexonButton;
EOF_BUTTON
echo "     ✓  components/ui/AurexonButton.tsx written"

# =============================================================================
# OVERWRITE: builder-registry.ts
# =============================================================================
echo "  📝 Writing builder-registry.ts ..."
cat > "${OUTDIR}/builder-registry.ts" << 'EOF_REGISTRY'
/**
 * builder-registry.ts — v7.32.0
 * "Builder.io Fortress" — Custom Component Registry
 *
 * Registers Aurexon-branded components with the Builder.io visual editor so
 * marketing teams can use approved UI primitives instead of generic blocks.
 *
 * REGISTERED COMPONENTS:
 *   1. AurexonButton  — Brand-safe CTA button (primary | outline variants)
 *   2. PriceTicker    — Live commodity price ticker (read-only, no inputs)
 *   3. DynamicBackground — Full-bleed image/video section wrapper
 *
 * HOW TO ADD MORE:
 *   1. Import the component.
 *   2. Create a registration object following the Builder.io SDK schema.
 *   3. Push it into BUILDER_REGISTERED_COMPONENTS.
 *   4. Re-deploy — Builder editor picks up changes on next page load.
 *
 * SDK Docs: https://www.builder.io/c/docs/custom-components-intro
 */

import AurexonButton   from '@/components/ui/AurexonButton';
import PriceTicker     from '@/components/PriceTicker';
import DynamicBackground from '@/components/DynamicBackground';

// ─────────────────────────────────────────────────────────────────────────────
// 1. AurexonButton
// ─────────────────────────────────────────────────────────────────────────────
const aurexonButtonRegistration = {
  component: AurexonButton,
  name: 'AurexonButton',
  friendlyName: 'Aurexon Button (Brand-Safe)',
  description:
    'The canonical Aurexon CTA button. Enforces .btn-primary / .btn-outline ' +
    'Tailwind classes and sharp-edge design language. Use this instead of ' +
    "Builder's default button block.",

  // No children — label is a prop to prevent editors inserting arbitrary HTML
  canHaveChildren: false,

  defaultStyles: {
    display: 'inline-block',
  },

  inputs: [
    {
      name: 'children',
      friendlyName: 'Label',
      type: 'string',
      defaultValue: 'Request Intermediation Support',
      required: true,
      helperText: 'Button label text. Keep concise — max ~40 characters.',
    },
    {
      name: 'variant',
      friendlyName: 'Variant',
      type: 'string',
      enum: [
        { label: '▶  Primary (Gold Fill)',   value: 'primary' },
        { label: '◻  Outline (Gold Border)', value: 'outline' },
      ],
      defaultValue: 'primary',
    },
    {
      name: 'size',
      friendlyName: 'Size',
      type: 'string',
      enum: [
        { label: 'Small  — table / inline use', value: 'sm' },
        { label: 'Medium — default',            value: 'md' },
        { label: 'Large  — hero CTA',           value: 'lg' },
      ],
      defaultValue: 'md',
    },
    {
      name: 'href',
      friendlyName: 'Link URL (optional)',
      type: 'string',
      helperText:
        'When set, the button renders as an <a> tag. ' +
        'Use locale-prefixed paths, e.g. /en/intermediation.',
    },
    {
      name: 'fullWidth',
      friendlyName: 'Full Width',
      type: 'boolean',
      defaultValue: false,
      helperText: 'Stretches the button to 100% of its container.',
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. PriceTicker
//    Read-only component — no configurable inputs (data is live from the API).
//    Exposed in Builder so editors can place the ticker in custom landing pages.
// ─────────────────────────────────────────────────────────────────────────────
const priceTickerRegistration = {
  component: PriceTicker,
  name: 'PriceTicker',
  friendlyName: 'Live Price Ticker',
  description:
    'Scrolling live commodity price ticker sourced from Twelve Data and ' +
    'MetalpriceAPI. Read-only — no configuration required. The ticker ' +
    'automatically polls /api/market every 60 seconds.',

  canHaveChildren: false,

  defaultStyles: {
    display: 'block',
    width: '100%',
    height: '32px',
    position: 'relative',
    overflow: 'hidden',
  },

  // No inputs — all data is driven by the API route
  inputs: [],
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. DynamicBackground (pre-existing, promoted to v7.32.0 registry)
// ─────────────────────────────────────────────────────────────────────────────
const dynamicBackgroundRegistration = {
  component: DynamicBackground,
  name: 'DynamicBackground',
  friendlyName: 'Dynamic Background (Image / Video)',
  description:
    'A section wrapper with an absolute-positioned full-bleed image or video ' +
    'background. Add any Builder.io blocks inside — they render on top.',

  canHaveChildren: true,

  defaultStyles: {
    position: 'relative',
    minHeight: '400px',
    display: 'block',
  },

  inputs: [
    {
      name: 'backgroundType',
      friendlyName: 'Background Type',
      type: 'string',
      enum: [
        { label: '🖼  Image', value: 'image' },
        { label: '🎬  Video', value: 'video' },
      ],
      defaultValue: 'image',
      required: true,
    },
    {
      name: 'imageUrl',
      friendlyName: 'Background Image',
      type: 'file',
      allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp', 'avif'],
      showIf: `options.get('backgroundType') === 'image'`,
      helperText: 'Recommended: ≥ 1920 × 1080 px.',
    },
    {
      name: 'videoUrl',
      friendlyName: 'Background Video',
      type: 'file',
      allowedFileTypes: ['mp4', 'webm'],
      showIf: `options.get('backgroundType') === 'video'`,
      helperText: 'H.264 MP4 recommended. Keep under 10 MB.',
    },
    {
      name: 'overlayClass',
      friendlyName: 'Colour Overlay (Tailwind)',
      type: 'string',
      defaultValue: '',
      helperText: 'e.g. "bg-black/40" or "bg-gradient-to-b from-ink/80 to-transparent".',
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Export — add further registrations to this array
// ─────────────────────────────────────────────────────────────────────────────
export const BUILDER_REGISTERED_COMPONENTS = [
  aurexonButtonRegistration,
  priceTickerRegistration,
  dynamicBackgroundRegistration,
];
EOF_REGISTRY
echo "     ✓  builder-registry.ts written (AurexonButton + PriceTicker + DynamicBackground)"

# =============================================================================
# OVERWRITE: builder-config.ts
# =============================================================================
echo "  📝 Writing builder-config.ts ..."
cat > "${OUTDIR}/builder-config.ts" << 'EOF_BUILDER_CONFIG'
/**
 * builder-config.ts — v7.32.0
 *
 * Central Builder.io configuration.
 * Imports the component registry so every registered component is exposed
 * to the visual editor whenever this module is loaded.
 *
 * CHANGES v7.32.0:
 *   - Added import of './builder-registry' (Task 2 — Builder.io Fortress).
 *   - console.warn retained from v7.32 for non-production placeholder-key guard.
 *
 * HOW TO SET YOUR API KEY:
 *   Option A (Vercel): Settings → Environment Variables →
 *     NEXT_PUBLIC_BUILDER_API_KEY = <your-public-api-key>
 *   Option B (local):  Edit BUILDER_API_KEY string below (⚠ never commit).
 *   Get your key at:   https://builder.io/account/space
 */

// ── Import registry to expose components to the Builder.io visual editor ─────
// This side-effect import ensures components are registered when the module
// is first loaded by BuilderContent.tsx (client component).
export { BUILDER_REGISTERED_COMPONENTS } from './builder-registry';

// ── API Key ───────────────────────────────────────────────────────────────────

const PLACEHOLDER_KEY = 'YOUR_BUILDER_PUBLIC_API_KEY_HERE';

const resolvedKey: string =
  process.env.NEXT_PUBLIC_BUILDER_API_KEY ?? PLACEHOLDER_KEY;

// Non-production guard (v7.32 audit fix) — warn loudly, never throw, so
// builds succeed even without the key set during local development.
if (resolvedKey === PLACEHOLDER_KEY && process.env.NODE_ENV !== 'production') {
  console.warn(
    '[builder-config] ⚠  NEXT_PUBLIC_BUILDER_API_KEY is not set.\n' +
      '  Builder.io pages will return 404 in the visual editor.\n' +
      '  Add the key to .env.local or Vercel environment variables.\n' +
      '  Get your key at: https://builder.io/account/space',
  );
}

// ▼▼▼ PASTE YOUR BUILDER.IO PUBLIC API KEY HERE (or use env var above) ▼▼▼
export const BUILDER_API_KEY: string = resolvedKey;
// ▲▲▲ ─────────────────────────────────────────────────────────────────── ▲▲▲

/** Builder.io model name for pages (default in the Builder UI is "page"). */
export const BUILDER_PAGE_MODEL = 'page';
EOF_BUILDER_CONFIG
echo "     ✓  builder-config.ts written (imports builder-registry)"

# =============================================================================
# Summary
# =============================================================================
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Staged file list"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
find "${OUTDIR}" -type f | sort | while read -r f; do
  echo "  ${f}"
done

TOTAL=$(find "${OUTDIR}" -type f | wc -l | tr -d ' ')
echo ""
echo "  Total: ${TOTAL} files"
echo ""

# =============================================================================
# Step 4 — Zip
# =============================================================================
echo "📦 Creating ${ZIPNAME} ..."
zip -r "${ZIPNAME}" "${OUTDIR}" \
  -x "*.DS_Store" \
  -x "*node_modules*" \
  -x "*/.next/*" \
  -x "*/.git/*" \
  > /dev/null

ZIPSIZE=$(du -sh "${ZIPNAME}" | cut -f1)

echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║  ✅  Build complete                                               ║"
printf "║     Directory : %-49s ║\n" "${OUTDIR}/"
printf "║     Archive   : %-49s ║\n" "${ZIPNAME} (${ZIPSIZE})"
echo "╠══════════════════════════════════════════════════════════════════╣"
echo "║  Post-deploy checklist                                            ║"
echo "║  1. npm install                                                   ║"
echo "║     Picks up @next/bundle-analyzer + eslint-plugin-jsx-a11y       ║"
echo "║  2. npm run lint                                                  ║"
echo "║     Verify jsx-a11y rules + no TypeScript errors                  ║"
echo "║  3. Test light mode: set OS to light → verify Institutional Ivory ║"
echo "║  4. Set NEXT_PUBLIC_BUILDER_API_KEY in Vercel env vars            ║"
echo "║  5. In Builder.io editor: confirm AurexonButton appears in        ║"
echo "║     Insert > Custom Components panel                              ║"
echo "║  6. ANALYZE=true npm run build → verify Recharts is code-split    ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""
