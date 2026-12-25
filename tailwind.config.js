/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#64748B",

        background: "#F8FAFC",
        surface: "#FFFFFF",

        dark: "#172554",
        heading: "#1E293B",
        body: "#475569",
        muted: "#94A3B8",

        success: "#16A34A",
        danger: "#DC2626",
        warning: "#F59E0B",

        border: "#E2E8F0",
      },

      fontSize: {
        xs: ["12px", { lineHeight: "18px" }],
        sm: ["14px", { lineHeight: "20px" }],
        base: ["16px", { lineHeight: "24px" }],
        lg: ["18px", { lineHeight: "28px" }],
        xl: ["20px", { lineHeight: "28px" }],
        "2xl": ["24px", { lineHeight: "32px" }],
        "3xl": ["30px", { lineHeight: "36px" }],
      },
    },
  },

  plugins: [],
};
