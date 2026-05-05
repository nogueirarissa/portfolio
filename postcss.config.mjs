/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Including root components folder
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0c",
        panel: "#111114",
        neonCyan: "#00f2ff",
        neonPink: "#ff0080",
        neonLime: "#bcff00",
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};