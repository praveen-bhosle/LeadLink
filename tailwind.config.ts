import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",    // Next.js app folder
    "./pages/**/*.{ts,tsx,js,jsx}",  // Pages folder
    "./components/**/*.{ts,tsx,js,jsx}", // Components folder
  ],
  theme: {
    extend: {
      // You can extend fonts, colors, spacing etc. here
      colors: {
        primary: "#1d4ed8",
        secondary: "#9333ea",
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide') // hides scrollbar when using .scrollbar-hide
  ],
};

export default config;
