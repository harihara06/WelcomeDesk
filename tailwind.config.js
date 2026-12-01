/** @type {import('tailwindcss').Config} */
import forms from "@tailwindcss/forms";
import plugin from "tailwindcss/plugin";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "primary-background": "#2250CE",
      },
    },
  },
  plugins: [
    forms,
    plugin(({ addUtilities }) => {
      addUtilities({
        ".centered-flex": {
          display: "flex",
          "justify-content": "center",
          "align-items": "center",
        },
      });
    }),
  ],
};
