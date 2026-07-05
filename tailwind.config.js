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
        background: '#050816',
        card: '#111827',
        primary: '#6366F1',
        secondary: '#8B5CF6',
        highlight: '#06B6D4',
        text: '#F8FAFC',
        muted: '#94A3B8',
        success: '#22C55E',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
