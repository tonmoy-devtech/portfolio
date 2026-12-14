/** @type {import('tailwindcss').Config} */
const channel = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: channel("--bg"),
        surface: channel("--surface"),
        "surface-2": channel("--surface-2"),
        fg: channel("--fg"),
        muted: channel("--muted"),
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        soft: "var(--soft)",
      },
    },
  },
  plugins: [],
};
