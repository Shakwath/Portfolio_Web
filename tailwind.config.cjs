/** @type {import('tailwindcss').Config} */
module.exports = {
<<<<<<< HEAD
  darkMode: "class",
=======
   darkMode: "class", 
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
<<<<<<< HEAD
    extend: {
      colors: {
        base: {
          bg: "#050816",
          surface: "#0A0F24",
        },
        primary: {
          DEFAULT: "#10B981",
          light: "#34D399",
          dark: "#059669",
        },
        secondary: {
          DEFAULT: "#22D3EE",
          light: "#67E8F9",
          dark: "#0891B2",
        },
        accent: {
          DEFAULT: "#F59E0B",
          light: "#FBBF24",
          dark: "#D97706",
        },
        ink: {
          DEFAULT: "#F8FAFC",
          muted: "#94A3B8",
          faint: "#64748B",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl: "20px",
        "2xl": "22px",
        "3xl": "24px",
      },
      boxShadow: {
        "glow-primary": "0 0 40px -8px rgba(16, 185, 129, 0.45)",
        "glow-secondary": "0 0 40px -8px rgba(34, 211, 238, 0.45)",
        "glow-accent": "0 0 40px -8px rgba(245, 158, 11, 0.45)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      backgroundImage: {
        "grid-glow":
          "linear-gradient(rgba(248,250,252,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(248,250,252,0.035) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "float-slow": "float 7s ease-in-out infinite",
        "float-slower": "float 10s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: 0.55 },
          "50%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
=======
    extend: {},
  },
  plugins: [],
}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
