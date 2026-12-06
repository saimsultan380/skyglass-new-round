import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: 'var(--color-bg-base)',
          raised: 'var(--color-bg-raised)',
          alternate: 'var(--color-bg-alternate)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
          text: 'var(--color-accent-text)',
          fg: 'var(--color-accent-fg)',
          subtle: 'var(--color-accent-subtle)',
        },
        brand: {
          amber: 'var(--logo-amber)',
          coral: 'var(--logo-coral)',
          rose: 'var(--logo-rose)',
          orchid: 'var(--logo-orchid)',
          violet: 'var(--logo-violet)',
          cobalt: 'var(--logo-cobalt)',
          navy: 'var(--logo-navy)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
      },
      borderRadius: {
        DEFAULT: 'var(--radius-md)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': '20px',
        '3xl': '26px',
        '4xl': '32px',
        full: '9999px',
      },
      maxWidth: {
        container: 'var(--max-width)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        glow: 'var(--shadow-glow)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      transitionTimingFunction: {
        editorial: 'var(--ease-out)',
      },
      zIndex: {
        nav: '50',
        drawer: '60',
      },
    },
  },
  plugins: [],
};

export default config;
