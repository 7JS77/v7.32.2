/**
 * tailwind.config.ts — v7.32.0
 *
 * "Institutional Ivory" Light Mode:
 *   Color tokens are mapped to CSS custom properties (var(--color-*))
 *   defined in globals.css. The browser resolves the correct value at
 *   runtime via @media (prefers-color-scheme: light/dark).
 *   Zero `dark:` utility classes required in component files.
 *
 * Audit fixes from v7.32 retained:
 *   - Dead ./pages/** content glob removed.
 *   - Duplicate fadeIn + slideUp keyframes consolidated into fadeSlideUp.
 *   - darkMode: 'media' enabled (aligns with CSS variable strategy).
 */
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  darkMode: 'media', // resolves from @media (prefers-color-scheme) in globals.css

  theme: {
    extend: {
      letterSpacing: { ultra: '0.2em' },

      colors: {
        // ── CSS-variable-backed (light/dark aware) ────────────────────────────
        ink: {
          DEFAULT: 'var(--color-bg-main)',
          2:       'var(--color-bg-surface)',
          3:       'var(--color-bg-card)',
          4:       'var(--color-bg-card-2)',
          5:       'var(--color-bg-card-3)',
        },
        card:     'var(--color-bg-card)',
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
          light:   'var(--color-gold-hover)',  // alias → same hover token
          dark:    'var(--color-gold-dark)',
          // Static alpha values for SVG fills / radial gradients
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
          bg:      'rgba(61,170,114,0.12)',
        },
        error: {
          DEFAULT: 'var(--color-error)',
          bg:      'rgba(192,80,80,0.12)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          bg:      'rgba(232,168,48,0.08)',
        },
        info: 'var(--color-info)',
      },

      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'Times New Roman', 'serif'],
        body:    ['var(--font-syne)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'Fira Code', 'Consolas', 'monospace'],
      },

      fontSize: {
        xs: '0.64rem', sm: '0.8rem', base: '1rem', lg: '1.25rem',
        xl: '1.563rem', '2xl': '1.953rem', '3xl': '2.441rem',
        '4xl': '3.052rem', '5xl': '3.815rem',
      },

      spacing: {
        1:'0.25rem', 2:'0.5rem',  3:'0.75rem', 4:'1rem',
        5:'1.25rem', 6:'1.5rem',  8:'2rem',   10:'2.5rem',
        12:'3rem',  16:'4rem',   20:'5rem',   24:'6rem',
      },

      boxShadow: {
        'glow-gold':        '0 0 20px rgba(200,169,110,0.15)',
        'glow-gold-strong': '0 0 30px rgba(200,169,110,0.25)',
        sm: '0 1px 2px rgba(0,0,0,0.3)',
        md: '0 4px 6px rgba(0,0,0,0.4)',
        lg: '0 10px 15px rgba(0,0,0,0.5)',
        xl: '0 20px 25px rgba(0,0,0,0.6)',
      },

      borderRadius: { sm:'2px', md:'4px', lg:'8px', xl:'12px' },

      transitionDuration: {
        fast:'150ms', normal:'250ms', slow:'400ms', slower:'600ms',
      },

      animation: {
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        ticker:       'ticker 60s linear infinite',
        'fade-in':    'fadeSlideUp 0.65s ease-out forwards',
        'slide-up':   'fadeSlideUp 0.65s ease-out forwards',
        'spin-slow':  'spin 0.7s linear infinite',
      },

      keyframes: {
        'pulse-gold': {
          '0%,100%': { opacity:'1', transform:'scale(1)' },
          '50%':     { opacity:'0.5', transform:'scale(1.3)' },
        },
        ticker: {
          '0%':   { transform:'translateX(0)' },
          '100%': { transform:'translateX(-50%)' },
        },
        // Consolidated from duplicate fadeIn + slideUp (audit fix v7.32)
        fadeSlideUp: {
          '0%':   { opacity:'0', transform:'translateY(20px)' },
          '100%': { opacity:'1', transform:'translateY(0)' },
        },
      },

      screens: {
        sm:'640px', md:'768px', lg:'1024px', xl:'1280px', '2xl':'1536px',
      },
    },
  },

  plugins: [],
};

export default config;
