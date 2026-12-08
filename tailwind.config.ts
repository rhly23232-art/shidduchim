import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

/**
 * Design tokens — "דיו, קלף וחוט זהב" (from Figma).
 * Every color, size, radius and shadow used in the app comes from here
 * (values live as CSS variables in src/index.css). See docs/DESIGN_SYSTEM.md.
 */
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1440px' } },
    // Breakpoints (Tailwind defaults, documented): sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536
    fontFamily: {
      sans: ['Rubik', 'system-ui', 'Arial', 'sans-serif'],
    },
    // Type scale — replaces Tailwind's defaults so no ad-hoc sizes can sneak in.
    fontSize: {
      // Figma "טקסט/…" styles (Rubik)
      hero: ['2.5rem', { lineHeight: '1.1', fontWeight: '700' }], // Display 40
      display: ['2.25rem', { lineHeight: '1.15', fontWeight: '700' }], // כותרת ענק 36
      h1: ['1.5rem', { lineHeight: '1.3', fontWeight: '700' }], // כותרת דף 24
      dialog: ['1.375rem', { lineHeight: '1.3', fontWeight: '700' }], // כותרת חלון 22
      h2: ['1.25rem', { lineHeight: '1.35', fontWeight: '600' }], // כותרת 2
      h3: ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }], // כותרת 3
      h4: ['0.9375rem', { lineHeight: '1.45', fontWeight: '600' }], // כותרת 4
      'body-lg': ['0.9375rem', { lineHeight: '1.55' }], // גוף גדול
      body: ['0.875rem', { lineHeight: '1.5' }], // גוף
      'body-sm': ['0.8125rem', { lineHeight: '1.5' }], // קטן
      caption: ['0.75rem', { lineHeight: '1.4' }], // כיתוב
      tiny: ['0.6875rem', { lineHeight: '1.3', fontWeight: '500' }], // זעיר
      label: ['0.8125rem', { lineHeight: '1.5', fontWeight: '500' }], // קטן בינוני
      button: ['0.875rem', { lineHeight: '1.5', fontWeight: '500' }], // גוף בינוני
      table: ['0.875rem', { lineHeight: '1.5' }],
    },
    borderRadius: {
      none: '0',
      sm: 'var(--radius-sm)',
      DEFAULT: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
      full: '9999px',
    },
    boxShadow: {
      none: 'none',
      sm: 'var(--shadow-sm)',
      md: 'var(--shadow-md)',
      lg: 'var(--shadow-lg)',
      btn: 'var(--shadow-btn)',
      gold: 'var(--shadow-gold)',
      danger: 'var(--shadow-danger)',
      seal: 'var(--shadow-seal)',
      nav: 'var(--shadow-nav)',
      focus: 'var(--shadow-focus)',
      field: 'var(--shadow-field)',
    },
    extend: {
      backgroundImage: {
        ink: 'var(--fill-ink)',
        gold: 'var(--fill-gold)',
        'gold-chip': 'var(--fill-gold-chip)',
        danger: 'var(--fill-danger)',
        'nav-active': 'var(--fill-nav-active)',
        'seal-male': 'var(--fill-seal-male)',
        'seal-female': 'var(--fill-seal-female)',
        'seal-gold': 'var(--fill-seal-gold)',
        thread: 'var(--fill-thread)',
      },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: { DEFAULT: token('card'), foreground: token('foreground') },
        popover: { DEFAULT: token('card'), foreground: token('foreground') },
        primary: {
          DEFAULT: token('primary'),
          hover: token('primary-hover'),
          foreground: token('primary-foreground'),
        },
        secondary: {
          DEFAULT: token('secondary'),
          hover: token('secondary-hover'),
          foreground: token('foreground'),
        },
        muted: { DEFAULT: token('muted'), foreground: token('muted-foreground') },
        accent: { DEFAULT: token('accent'), foreground: token('accent-foreground') },
        brand: token('brand'),
        destructive: {
          DEFAULT: token('destructive'),
          hover: token('destructive-hover'),
          foreground: token('primary-foreground'),
          soft: token('destructive-soft'),
          line: token('destructive-line'),
        },
        success: { DEFAULT: token('success'), soft: token('success-soft') },
        warning: {
          DEFAULT: token('warning'),
          soft: token('warning-soft'),
          dot: token('warning-dot'),
        },
        info: { DEFAULT: token('info'), soft: token('info-soft') },
        border: token('border'),
        input: { DEFAULT: token('input'), hover: token('input-hover') },
        ring: token('ring'),
        overlay: token('overlay'),
        dim: token('dim-foreground'),
        line: token('line'),
        ink: {
          900: token('ink-900'),
          800: token('ink-800'),
          600: token('ink-600'),
          500: token('ink-500'),
        },
        gold: {
          700: token('gold-700'),
          600: token('gold-600'),
          500: token('gold-500'),
          400: token('gold-400'),
          300: token('gold-300'),
          100: token('gold-100'),
        },
        male: { DEFAULT: token('male'), soft: token('male-soft') },
        female: { DEFAULT: token('female'), soft: token('female-soft') },
        'on-dark': { DEFAULT: token('on-dark'), muted: token('on-dark-muted') },
        nav: token('nav-foreground'),
        online: token('online'),
      },
      transitionDuration: { fast: '150ms', base: '200ms', slow: '250ms' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(-100%)' } },
        // a target that just received a dragged candidate
        'drop-flash': {
          '0%': { backgroundColor: 'hsl(var(--success-soft))', transform: 'scale(1.06)' },
          '100%': { backgroundColor: 'transparent', transform: 'scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite',
        'drop-flash': 'drop-flash 1.2s ease-out',
      },
    },
  },
  plugins: [animate],
} satisfies Config
