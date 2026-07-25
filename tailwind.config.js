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
        brand: {
          red: '#D32F2F',
          'red-dark': '#9A0007',
          'red-light': '#FF6659',
          blue: '#1E3A8A',
          'blue-dark': '#0F172A',
          navy: '#0B132B',
          amber: '#D97706',
          green: '#15803D'
        }
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      }
    },
  },
  plugins: [],
}
