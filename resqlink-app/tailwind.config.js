/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#DC2626',      // Primary Emergency Red (High Visibility)
          darkred: '#991B1B',  // Dark red hover state
          blue: '#2563EB',     // Secondary Safety Blue
          darkblue: '#1D4ED8',
          green: '#16A34A',    // Available / Safe Status
          amber: '#D97706',    // Moderate / Warning Status
          slate: '#0F172A',    // High contrast typography text
          neutral: '#475569',  // Body text
          bg: '#F8FAFC',       // Clean Emergency White/Light Slate background
          card: '#FFFFFF',     // Clean White Cards
          border: '#E2E8F0',   // Subtle grey borders
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'emergency': '0 10px 25px -5px rgba(220, 38, 38, 0.4), 0 8px 10px -6px rgba(220, 38, 38, 0.3)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
