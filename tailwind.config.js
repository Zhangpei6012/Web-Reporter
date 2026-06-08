/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        field: {
          bg: {
            light: "#f8fafc",
            DEFAULT: "#0f172a",
            dark: "#020617",
          },
          surface: {
            light: "#ffffff",
            DEFAULT: "#1e293b",
            dark: "#0f172a",
          },
          text: {
            light: "#f8fafc",
            DEFAULT: "#e2e8f0",
            muted: "#94a3b8",
          },
          accent: {
            blue: "#3b82f6",
            purple: "#8b5cf6",
            pink: "#ec4899",
            cyan: "#06b6d4",
            gradient: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
          },
          border: {
            light: "#e2e8f0",
            DEFAULT: "#334155",
            dark: "#1e293b",
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "SF Pro Text", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Noto Sans SC", "sans-serif"],
      },
      borderRadius: {
        field: "12px",
        fieldSm: "8px",
      },
      boxShadow: {
        field: "0 4px 20px rgba(0, 0, 0, 0.3)",
        fieldGlow: "0 0 40px rgba(59, 130, 246, 0.3)",
        fieldGlowPurple: "0 0 40px rgba(139, 92, 246, 0.3)",
        fieldGlowPink: "0 0 40px rgba(236, 72, 153, 0.3)",
      },
      animation: {
        "gradient-shift": "gradientShift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      backgroundSize: {
        "200%": "200%",
      },
    },
  },
  plugins: [],
};
