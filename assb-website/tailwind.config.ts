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
        'brand-blue': '#0A2B4C',
        'brand-red': '#D93B3B',
        'neutral-900': '#1A1A1A',
        'neutral-200': '#F5F5F5',
        'neutral-0': '#FFFFFF',
        'success': '#28a745',
        'warning': '#ffc107',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        headings: ['var(--font-poppins)'],
      },
    },
  },
  plugins: [],
};
export default config;