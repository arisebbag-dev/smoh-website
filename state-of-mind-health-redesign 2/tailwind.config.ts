import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#F7F2E9", deep: "#EEE7DB" },
        stone: { DEFAULT: "#DED7CB", deep: "#CFC6B7" },
        sage: { DEFAULT: "#AFC0B3", soft: "#E5ECE7", deep: "#738B7B" },
        evergreen: {
          DEFAULT: "#1E4D40",
          deep: "#102F27",
          soft: "#315F52",
          tint: "#DDE9E2",
        },
        charcoal: { DEFAULT: "#242827", soft: "#505957", muted: "#747D7A" },
        bronze: { DEFAULT: "#9A7740", soft: "#D2B77E" },
        alert: { crisis: "#7A2E2E", crisisBg: "#F9EFEC", review: "#8A6D1D", reviewBg: "#FAF4E3" },
      },
      fontFamily: {
        serif: ["Iowan Old Style", "Baskerville", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        sans: ["Aptos", "Avenir Next", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(3rem, 7vw, 6.7rem)", { lineHeight: ".94", letterSpacing: "-.05em" }],
        section: ["clamp(2.45rem, 4.8vw, 4.45rem)", { lineHeight: "1.01", letterSpacing: "-.042em" }],
        headline: ["clamp(2.25rem, 4vw, 3.7rem)", { lineHeight: "1.05", letterSpacing: "-.035em" }],
        title: ["clamp(1.55rem, 2.5vw, 2.15rem)", { lineHeight: "1.16", letterSpacing: "-.02em" }],
        lede: ["clamp(1.08rem, 1.6vw, 1.25rem)", { lineHeight: "1.65" }],
      },
      maxWidth: { measure: "68ch", wide: "86rem" },
      boxShadow: {
        lift: "0 24px 70px rgba(16,47,39,.12)",
        whisper: "0 12px 35px rgba(16,47,39,.07)",
      },
      transitionTimingFunction: { calm: "cubic-bezier(.25,.7,.25,1)" },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { rise: "rise .8s cubic-bezier(.25,.7,.25,1) both" },
    },
  },
  plugins: [],
};

export default config;
