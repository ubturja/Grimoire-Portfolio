import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "grim-dark": "#0B1021",
        rust: "#D1D5DB",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        crimson: ["var(--font-crimson)", "serif"],
      },
      boxShadow: {
        "anti-magic": "0 0 15px 5px rgba(11, 16, 33, 0.8)",
      },
    },
  },
  plugins: [],
};
export default config;

