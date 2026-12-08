/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        belikan: {
          bg: "#FAF5F2",
          surface: "#FFFFFF",
          dark: "#110B08",
          primary: "#9E3E1F",
          primaryHover: "#823117",
          secondary: "#5A4134",
          accent: "#B85430",
          softRose: "#F6EBE4",
          rosePill: "#D9A791",
          border: "#EAE0DA",
          neutral: "#A6968D",
          slate: "#757A98",
          gold: "#D4AF37",
          green: "#2D5A27",
        },
        artisan: {
          ivory: "#FAF5F2",
          terracotta: "#9E3E1F",
          brown: "#5A4134",
          olive: "#757A98",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
        primary: "1.25rem",
        secondary: "9999px",
        'belikan': "1.5rem",
      },
      boxShadow: {
        'belikan-sm': "0 2px 8px -2px rgba(17, 11, 8, 0.05)",
        'belikan-card': "0 8px 24px -4px rgba(158, 62, 31, 0.09), 0 2px 6px -1px rgba(17, 11, 8, 0.04)",
        'belikan-hover': "0 14px 32px -6px rgba(158, 62, 31, 0.18), 0 4px 12px -2px rgba(17, 11, 8, 0.06)",
        'belikan-nav': "0 -4px 20px -2px rgba(17, 11, 8, 0.05)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("tailwind-scrollbar-hide")],
};
