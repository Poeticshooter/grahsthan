import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: {
          DEFAULT: "var(--accent)",
          dark: "var(--accent-dark)",
        },
        card: "var(--card)",
        border: "var(--border)",
        muted: "var(--muted)",
      },
    },
  },
  plugins: [],
};

export default config;
