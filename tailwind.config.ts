import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07080a",
        surface: "#101217",
        border: "rgba(255, 255, 255, 0.085)",
        accent: "#f5f7fa",
      },
    },
  },
  plugins: [],
};

export default config;
