export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"Spline Sans"', "sans-serif"],
      },
      colors: {
        ink: "#0b0f14",
        night: "#0f172a",
        mist: "#111827",
        ember: "#f97316",
        tide: "#22d3ee",
        bloom: "#f59e0b",
        cloud: "#e5e7eb",
        haze: "#9ca3af",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px rgba(34,211,238,0.18)",
      },
    },
  },
  plugins: [],
};
