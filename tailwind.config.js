/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          black: '#020305',
          deep: '#04070e',
          elevated: '#080d18',
        },
        accent: {
          DEFAULT: '#38bdf8',
          indigo: '#6366f1',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 12px 40px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        glow: '0 0 36px rgba(56, 189, 248, 0.22)',
      },
    },
  },
  plugins: [],
};
