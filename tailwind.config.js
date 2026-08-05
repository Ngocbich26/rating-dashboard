/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#14161C',
        canvas: '#F1F4F7',
        surface: '#FFFFFF',
        primary: {
          DEFAULT: '#1E3A5F',
          light: '#2F567F',
          dark: '#122438',
        },
        gold: {
          50: '#FCF3E3',
          100: '#F8E4BE',
          200: '#F0CB86',
          300: '#E8A33D',
          400: '#CE8A2A',
          500: '#A8701F',
        },
        line: '#DCE1E6',
        text: {
          DEFAULT: '#1A2029',
          muted: '#5B6572',
          faint: '#8A93A0',
        },
        rating: {
          1: '#B5533C',
          2: '#C97B3E',
          3: '#DDA23F',
          4: '#E8B94A',
          5: '#EFCB55',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 22, 28, 0.04), 0 1px 12px rgba(20, 22, 28, 0.05)',
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
};
