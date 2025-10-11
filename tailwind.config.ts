/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./globals.css",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./UI/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['var(--font-nunito)', 'sans-serif'],
        geistSans: ['var(--font-geist-sans)', 'sans-serif'],
        geistMono: ['var(--font-geist-mono)', 'monospace'],
        sans: ['var(--font-nunito)', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
  prefix: 'tw-', // pastikan semua class Tailwind pakai prefix ini
};
