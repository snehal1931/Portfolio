/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#070B16',
        card: '#0D1424',
        primary: '#A78BFA',
        secondary: '#22D3EE',
        highlight: '#818CF8',
        text: '#F1F5F9',
        muted: '#94A3B8',
        body: '#A8B4C7',
        subheading: '#E2E8F0',
        nav: '#CBD5E1',
        border: '#1E293B',
        success: '#34D399',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
