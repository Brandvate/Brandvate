const color = (name) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-body)'], mono: ['var(--font-body)'] },
      colors: {
        bg: color('bg-canvas'),
        fg: color('text-heading'),
        alt: color('cta-bg'),
        'alt-fg': color('cta-text'),
        card: color('bg-card'),
        line: color('border-subtle'),
        body: color('text-body'),
        accent: color('accent-primary'),
        'accent-2': color('accent-secondary'),
        metric: color('badge-metric'),
      },
    },
  },
  plugins: [],
}
