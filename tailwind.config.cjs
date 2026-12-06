/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          bg: "#0B0F19",
          surface: "#111827",
          card: "#131B2E",
          elevated: "#1E293B",
        },
        primary: {
          DEFAULT: "#6366F1",
          light: "#818CF8",
          dark: "#4F46E5",
        },
        secondary: {
          DEFAULT: "#38BDF8",
          light: "#7DD3FC",
          dark: "#0284C7",
        },
        accent: {
          DEFAULT: "#A78BFA",
          light: "#C4B5FD",
          dark: "#7C3AED",
        },
        success: {
          DEFAULT: "#10B981",
          light: "#34D399",
        },
        ink: {
          DEFAULT: "#F8FAFC",
          muted: "#94A3B8",
          faint: "#64748B",
        },
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        "glow-primary": "0 0 36px -8px rgba(99, 102, 241, 0.45)",
        "glow-secondary": "0 0 36px -8px rgba(56, 189, 248, 0.4)",
        "glow-accent": "0 0 36px -8px rgba(167, 139, 250, 0.4)",
        glass: "0 12px 40px -12px rgba(2, 6, 23, 0.65)",
        card: "0 20px 50px -20px rgba(2, 6, 23, 0.75)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
        "dot-pattern":
          "radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "float-slow": "float 6.5s ease-in-out infinite",
        "float-slower": "float 9s ease-in-out infinite",
        "spin-slow": "spin 22s linear infinite",
        shimmer: "shimmer 2.8s linear infinite",
        "glow-pulse": "glowPulse 3.5s ease-in-out infinite",
        "border-beam": "borderBeam 6s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 0.95 },
        },
        borderBeam: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};
