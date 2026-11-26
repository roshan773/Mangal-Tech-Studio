/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          darkest: "#07201A",
          DEFAULT: "#0B2E23",
          light: "#0F3D2E",
          surface: "#0D3529",
        },
        cream: {
          DEFAULT: "#F4EEE1",
          muted: "rgba(244, 238, 225, 0.7)",
          dim: "rgba(244, 238, 225, 0.15)",
        },
        accent: {
          DEFAULT: "#F28C28",
          hover: "#E07A19",
          glow: "rgba(242, 140, 40, 0.25)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        card: "12px",
        pill: "9999px",
      },
    },
  },
  plugins: [],
};
