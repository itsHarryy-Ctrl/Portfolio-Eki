/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5EEE6",
        creamAccent: "#F3DBC7",
        gold: "#FFEEAA",
        charcoal: "#131313",
        pure: "#FFFFFF",
        muted: "#6B635B",
      },
      fontFamily: {
        display: ["Space Grotesk", "Futura", "Century Gothic", "sans-serif"],
        body: ["Outfit", "Gotham", "Trebuchet MS", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "Garamond", "serif"],
        ui: ["Inter", "Arial", "Helvetica", "sans-serif"],
      },
      fontSize: {
        // Fluid typography refined
        'display-huge': ['clamp(4rem, 10vw, 10rem)', '0.9'],
        'display-large': ['clamp(2.5rem, 6vw, 5rem)', '1'],
        'display-medium': ['clamp(1.75rem, 4vw, 2.5rem)', '1.1'],
        'body-xl': ['clamp(1.125rem, 1.5vw, 1.5rem)', '1.5'],
        'body-lg': ['1.25rem', '1.4'],
        'body-base': ['0.875rem', '1.6'],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
