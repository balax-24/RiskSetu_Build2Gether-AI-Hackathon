/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        medblue: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563EB",
          700: "#1d4ed8",
          900: "#1e3a8a",
        },
        riskgreen: "#16A34A",
        riskyellow: "#EAB308",
        riskred: "#DC2626",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.08)",
        cardhover: "0 4px 12px 0 rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};
