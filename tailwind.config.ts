import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        blob: {
          '0%, 100%': { 'border-radius': '40% 60% 60% 40%' },
          '33%': { 'border-radius': '50% 50% 60% 40%' },
          '66%': { 'border-radius': '60% 40% 50% 50%' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
    },
  },
  plugins: [],
};
export default config;
