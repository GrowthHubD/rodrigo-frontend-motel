/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#09090B",
        card: "#111116",
        "card-hover": "#141420",
        inner: "#18181F",
        input: "#1C1C28",
        "border-subtle": "rgba(255,255,255,0.06)",
        "border-hover": "rgba(59,130,246,0.2)",
        "border-focus": "#3B82F6",
        "blue-primary": "#2563EB",
        "blue-mid": "#3B82F6",
        "blue-light": "#60A5FA",
        "blue-dark": "#1E3A5F",
        "blue-glow": "rgba(59,130,246,0.3)",
        "text-primary": "#F8FAFC",
        "text-secondary": "#94A3B8",
        "text-muted": "#64748B",
        "text-placeholder": "#475569",
        "success-bg": "#14532D",
        "success-text": "#4ADE80",
        "warning-bg": "#451A03",
        "warning-text": "#FBBF24",
        "error-bg": "#450A0A",
        "error-text": "#F87171",
        "info-bg": "#1E3A5F",
        "info-text": "#60A5FA",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        mono: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "blue-glow": "0 0 16px rgba(59,130,246,0.4)",
        "blue-rest": "0 4px 20px rgba(37,99,235,0.25)",
        "sidebar-active": "-3px 0 12px rgba(59,130,246,0.25)",
      },
      animation: {
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "slow-pulse": "slowPulse 3s ease-in-out infinite",
        "soft-pulse": "softPulse 3s ease-in-out infinite",
        "fade-up": "fadeUp 250ms ease-out both",
      },
      keyframes: {
        pulseDot: {
          "0%,100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.4)", opacity: "0" },
        },
        slowPulse: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        softPulse: {
          "0%,100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
