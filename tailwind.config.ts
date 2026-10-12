import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: { DEFAULT: "#10242B", soft: "#4A5E66" },
        frost: "#F3F8F9",
        line: "#D8E5E8",
        brand: { DEFAULT: "#1F6F78", dark: "#14515A", light: "#E3F1F3" },
      },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
export default config;
