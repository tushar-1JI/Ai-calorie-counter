/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      colors: {
        // Dawn
        dawn: { bg: '#1a1040', accent: '#b48ef0', particle: '#c9b8f8' },
        // Breakfast
        breakfast: { bg: '#ff6b35', accent: '#ffd166', particle: '#fff3b0' },
        // Morning
        morning: { bg: '#0ea5e9', accent: '#fbbf24', particle: '#e0f2fe' },
        // Lunch
        lunch: { bg: '#0d9488', accent: '#84cc16', particle: '#d1fae5' },
        // Afternoon
        afternoon: { bg: '#f59e0b', accent: '#fb7185', particle: '#fef3c7' },
        // Dinner
        dinner: { bg: '#4c1d95', accent: '#8b5cf6', particle: '#ede9fe' },
        // Night
        night: { bg: '#0f172a', accent: '#22d3ee', particle: '#e0f2fe' },
        // Late Night
        latenight: { bg: '#0a0a0f', accent: '#ef4444', particle: '#fef2f2' },
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in': 'slideIn 0.4s ease-out',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor, 0 0 10px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor, 0 0 40px currentColor, 0 0 80px currentColor' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
