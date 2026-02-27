/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D4AF37', // Metallic Gold
          dark: '#B8860B',
          light: '#F5E6CC',
        },
        secondary: {
          DEFAULT: '#0A0E1A', // Deep Midnight Blue
          light: '#1E293B',
          dark: '#020617',
        },
        accent: {
          DEFAULT: '#10B981', // Emerald Green
          light: '#D1FAE5',
        }
      },
      fontFamily: {
        sans: ['"Outfit"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        'premium-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.15)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'gradient-mask': {
          '0%': { 'background-position': '0% center' },
          '100%': { 'background-position': '200% center' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'gradient-mask': 'gradient-mask 3s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
      }
    },
  },
  plugins: [],
}
