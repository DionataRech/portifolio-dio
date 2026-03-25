/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Paleta Typebot-inspired
        typebot: {
          // Primary colors - vibrant and bold
          purple: "#8B5CF6",
          pink: "#EC4899",
          blue: "#3B82F6",
          cyan: "#06B6D4",
          orange: "#F97316",
          green: "#10B981",
          yellow: "#EAB308",
          red: "#EF4444",

          // Dark mode colors
          "dark-bg": "#0A0A0A",
          "dark-surface": "#1A1A1A",
          "dark-card": "#2A2A2A",
          "dark-border": "#3A3A3A",
          "dark-text": "#FAFAFA",
          "dark-text-secondary": "#A1A1AA",
          "dark-accent": "#8B5CF6",

          // Light mode colors
          "light-bg": "#FFFFFF",
          "light-surface": "#F8F8F8",
          "light-card": "#F1F1F1",
          "light-border": "#E4E4E7",
          "light-text": "#0A0A0A",
          "light-text-secondary": "#71717A",
          "light-accent": "#8B5CF6",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        // Typebot-inspired gradients
        "gradient-typebot":
          "linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #3B82F6 100%)",
        "gradient-typebot-dark":
          "linear-gradient(135deg, #6D28D9 0%, #BE185D 50%, #2563EB 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #2A2A2A 100%)",
        "gradient-hero-light":
          "linear-gradient(135deg, #FFFFFF 0%, #F8F8F8 50%, #F1F1F1 100%)",
        "gradient-accent": "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)",
        "gradient-accent-dark":
          "linear-gradient(135deg, #6D28D9 0%, #BE185D 100%)",

        // Section gradients
        "gradient-section-1":
          "linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%)",
        "gradient-section-2":
          "linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)",
        "gradient-section-3":
          "linear-gradient(135deg, #2A2A2A 0%, #3A3A3A 100%)",
        "gradient-section-1-light":
          "linear-gradient(135deg, #FFFFFF 0%, #F8F8F8 100%)",
        "gradient-section-2-light":
          "linear-gradient(135deg, #F8F8F8 0%, #F1F1F1 100%)",
        "gradient-section-3-light":
          "linear-gradient(135deg, #F1F1F1 0%, #E4E4E7 100%)",
      },
      animation: {
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 3s ease-in-out infinite",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-in": "slideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fadeIn 0.8s ease-out",
        "scale-up": "scaleUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "bounce-gentle": "bounceGentle 2s infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.5)" },
          "100%": { boxShadow: "0 0 40px rgba(139, 92, 246, 0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(100px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        slideIn: {
          "0%": { transform: "translateX(-100px)", opacity: 0 },
          "100%": { transform: "translateX(0)", opacity: 1 },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        scaleUp: {
          "0%": { transform: "scale(0.8)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(139, 92, 246, 0.3)",
        "glow-lg": "0 0 40px rgba(139, 92, 246, 0.5)",
        card: "0 10px 40px rgba(0, 0, 0, 0.1)",
        "card-dark": "0 10px 40px rgba(0, 0, 0, 0.3)",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
      },
    },
  },
  plugins: [],
};
