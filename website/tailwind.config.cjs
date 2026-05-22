/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "system-ui", "sans-serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#030406",
          900: "#06080d",
          850: "#0a0d14",
          800: "#0f131c",
        },
        charcoal: {
          900: "#12161f",
          800: "#181c27",
        },
        cyan: {
          glow: "#22d3ee",
          deep: "#06b6d4",
          muted: "#0891b2",
        },
        chrome: {
          50: "rgba(255,255,255,0.92)",
          100: "rgba(255,255,255,0.86)",
          200: "rgba(255,255,255,0.72)",
          300: "rgba(255,255,255,0.58)",
          400: "rgba(255,255,255,0.44)",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.72)",
        "glow-cyan":
          "0 0 60px rgba(34,211,238,0.12), 0 24px 80px rgba(0,0,0,0.65)",
        float: "0 24px 90px rgba(0,0,0,0.7)",
        soft: "0 10px 40px rgba(0,0,0,0.4)",
      },
      backgroundImage: {
        "hero-radials":
          "radial-gradient(ellipse 100% 80% at 50% -20%, rgba(34,211,238,0.15), transparent 55%), radial-gradient(ellipse 80% 50% at 100% 50%, rgba(6,182,212,0.08), transparent 50%), radial-gradient(ellipse 70% 60% at 0% 80%, rgba(8,145,178,0.06), transparent 45%)",
        noise:
          "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%220.25%22/%3E%3C/svg%3E')",
        grid: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
