/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        vs: {
          50: "#f0eefb",
          100: "#ddd8f7",
          200: "#bbb1ef",
          300: "#9a8ae7",
          400: "#7a65df",
          500: "#513dd9",
          600: "#4131b3",
          700: "#31258d",
          800: "#211967",
          900: "#100d41",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        vs: "0 1px 3px 0 rgba(81, 61, 217, 0.08), 0 1px 2px -1px rgba(81, 61, 217, 0.08)",
        "vs-md":
          "0 4px 6px -1px rgba(81, 61, 217, 0.1), 0 2px 4px -2px rgba(81, 61, 217, 0.08)",
        "vs-lg":
          "0 10px 15px -3px rgba(81, 61, 217, 0.1), 0 4px 6px -4px rgba(81, 61, 217, 0.08)",
        "vs-xl":
          "0 20px 25px -5px rgba(81, 61, 217, 0.12), 0 8px 10px -6px rgba(81, 61, 217, 0.08)",
        glow: "0 0 20px rgba(81, 61, 217, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
