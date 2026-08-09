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
        background: '#F8FAFC',
        card: '#FFFFFF',
        primary: '#4F46E5',
        secondary: '#7C3AED',
        highlight: '#2563EB',
        text: '#0F172A',
        muted: '#64748B',
        body: '#475569',
        subheading: '#1E293B',
        nav: '#334155',
        border: '#E2E8F0',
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
