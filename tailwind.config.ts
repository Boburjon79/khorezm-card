import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        khorezm: { ink: "#10120f", paper: "#f1efe8", gold: "#c9a86a", lime: "#d8ed8b" },
      },
    },
  },
  plugins: [],
};

export default config;
