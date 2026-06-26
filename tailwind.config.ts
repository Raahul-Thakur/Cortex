import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080908",
        panel: "#10120F",
        panel2: "#171A16",
        line: "#282C25",
        fog: "#92998C",
        bone: "#F3F5ED",
        violet: "#C8FF3D",
        azure: "#A6D5FF",
        signal: "#C8FF3D",
        warn: "#FFCB66",
        danger: "#FF6B6B",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(200,255,61,.24), 0 18px 70px -28px rgba(200,255,61,.48)",
      },
    },
  },
  plugins: [],
};

export default config;
