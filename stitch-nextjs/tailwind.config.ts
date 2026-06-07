import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#18181B",
        "on-primary": "#FFFFFF",
        secondary: "#3F3F46",
        accent: "#2563EB",
        "accent-dark": "#1d4ed8",
        "accent-light": "#DBEAFE",
        background: "#FAFAFA",
        foreground: "#09090B",
        muted: "#E8ECF0",
        border: "#E4E4E7",
        destructive: "#DC2626",
        ring: "#18181B",
      },
      fontFamily: {
        headline: ["Archivo", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
