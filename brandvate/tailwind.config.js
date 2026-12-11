const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Kanit', 'sans-serif'] },
      colors: {
        bg: channel('bg'),
        fg: channel('fg'),
        alt: channel('alt'),
        'alt-fg': channel('alt-fg'),
      },
    },
  },
  plugins: [],
}
