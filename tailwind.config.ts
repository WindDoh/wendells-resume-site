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
        background: "var(--background)",
        foreground: "var(--foreground)",
        zinc: {
           950: '#09090b',
           900: '#18181b',
           800: '#27272a',
           700: '#3f3f46',
           600: '#52525b',
           500: '#71717a',
           400: '#a1a1aa',
           300: '#d4d4d8',
           200: '#e4e4e7',
           100: '#f4f4f5',
           50: '#fafafa',
        },
        slate: {
           950: '#020617',
           900: '#0f172a',
           800: '#1e293b',
           700: '#334155',
           600: '#475569',
           500: '#64748b',
           400: '#94a3b8',
           300: '#cbd5e1',
           200: '#e2e8f0',
           100: '#f1f5f9',
           50: '#f8fafc',
        },
        adobe: {
          red: '#DA1A32', // Approximate Adobe Red
        }
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
    },
  },
  plugins: [],
};
export default config;
