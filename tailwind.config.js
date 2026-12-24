/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './pt/index.html',
    './academy/index.html',
    './pt/academy/index.html',
    './404.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        xpnd: {
          snow: '#F9F8F6',
          surface: '#F3EFEA',
          oak: '#D4C0AC',
          taupe: '#8B746B',
          espresso: '#5E4B43',
          carbon: '#1A1817',
          sand: '#E5D4C0',
          alabaster: '#DFDDDA',
          grey: '#5C5A58',
          moss: '#3F6A58',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
      },
      borderRadius: {
        'apple-sm': '14px',
        apple: '20px',
        'apple-lg': '28px',
        'apple-xl': '32px',
      },
      boxShadow: {
        subtle:
          '0 0 0 1px rgba(26, 24, 23, 0.055), inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 2px rgba(26, 24, 23, 0.04), 0 6px 16px -4px rgba(26, 24, 23, 0.05)',
        elevated:
          '0 0 0 1px rgba(26, 24, 23, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 2px 6px -1px rgba(26, 24, 23, 0.05), 0 18px 42px -12px rgba(26, 24, 23, 0.09)',
        floating:
          '0 0 0 1px rgba(26, 24, 23, 0.07), inset 0 1px 0.5px rgba(255, 255, 255, 0.95), 0 8px 20px -6px rgba(26, 24, 23, 0.08), 0 28px 60px -16px rgba(26, 24, 23, 0.14)',
        'icon-tile':
          '0 0 0 1px rgba(26, 24, 23, 0.065), inset 0 1px 0.5px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(26, 24, 23, 0.04), 0 2px 4px rgba(26, 24, 23, 0.06), 0 10px 20px -6px rgba(26, 24, 23, 0.11)',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};
