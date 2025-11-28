/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-color)",
        foreground: "var(--text-color)",
        muted: "var(--text-muted)",
        surface: "var(--surface-color)",
        accent: {
          DEFAULT: "var(--accent-color)",
          light: "var(--accent-light)",
        },
        mood: "var(--mood-color)",
        energy: "var(--energy-color)",
        sleep: "var(--sleep-color)",
        gut: "var(--gut-color)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'pill': '100px',
      }
    },
  },
  plugins: [],
}
