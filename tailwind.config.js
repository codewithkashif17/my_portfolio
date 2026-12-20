import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";


/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        "secondary-fixed-dim": "var(--theme-secondary-fixed-dim)",
        "on-error-container": "var(--theme-on-error-container)",
        "on-tertiary-container": "var(--theme-on-tertiary-container)",
        "on-primary": "var(--theme-on-primary)",
        "on-secondary-container": "var(--theme-on-secondary-container)",
        "on-background": "var(--theme-on-background)",
        "tertiary-container": "var(--theme-tertiary-container)",
        "outline-variant": "var(--theme-outline-variant)",
        "surface-container": "var(--theme-surface-container)",
        "primary": "var(--theme-primary)",
        "inverse-primary": "var(--theme-inverse-primary)",
        "surface-container-high": "var(--theme-surface-container-high)",
        "tertiary-fixed": "var(--theme-tertiary-fixed)",
        "inverse-surface": "var(--theme-inverse-surface)",
        "primary-fixed": "var(--theme-primary-fixed)",
        "error": "var(--theme-error)",
        "surface": "var(--theme-surface)",
        "on-primary-fixed": "var(--theme-on-primary-fixed)",
        "surface-variant": "var(--theme-surface-variant)",
        "outline": "var(--theme-outline)",
        "on-surface-variant": "var(--theme-on-surface-variant)",
        "error-container": "var(--theme-error-container)",
        "on-surface": "var(--theme-on-surface)",
        "on-error": "var(--theme-on-error)",
        "surface-container-lowest": "var(--theme-surface-container-lowest)",
        "primary-container": "var(--theme-primary-container)",
        "surface-tint": "var(--theme-surface-tint)",
        "secondary-container": "var(--theme-secondary-container)",
        "secondary": "var(--theme-secondary)",
        "on-secondary": "var(--theme-on-secondary)",
        "on-tertiary": "var(--theme-on-tertiary)",
        "tertiary": "var(--theme-tertiary)",
        "inverse-on-surface": "var(--theme-inverse-on-surface)",
        "background": "var(--theme-background)",
        "secondary-fixed": "var(--theme-secondary-fixed)",
        "on-primary-container": "var(--theme-on-primary-container)",
        "primary-fixed-dim": "var(--theme-primary-fixed-dim)",
        "surface-container-low": "var(--theme-surface-container-low)",
        "surface-dim": "var(--theme-surface-dim)",
        "on-secondary-fixed": "var(--theme-on-secondary-fixed)",
        "tertiary-fixed-dim": "var(--theme-tertiary-fixed-dim)",
        "surface-bright": "var(--theme-surface-bright)",
        "on-primary-fixed-variant": "var(--theme-on-primary-fixed-variant)",
        "on-tertiary-fixed": "var(--theme-on-tertiary-fixed)",
        "surface-container-highest": "var(--theme-surface-container-highest)",
      },

      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },

      spacing: {
        gutter: "24px",
        "margin-desktop": "64px",
        "container-max": "1440px",
        unit: "8px",
        "margin-mobile": "16px",
      },

      fontFamily: {
        "body-lg": ["Inter"],
        "headline-lg": ["Playfair Display"],
        "display-lg": ["Playfair Display"],
        "body-md": ["Inter"],
        "headline-md": ["Playfair Display"],
        "label-md": ["Inter"],
        "headline-lg-mobile": ["Playfair Display"],
        caption: ["Inter"],
      },

      fontSize: {
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        "display-lg": [
          "48px",
          {
            lineHeight: "1.2",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "1.4", fontWeight: "500" }],
        "label-md": [
          "14px",
          {
            lineHeight: "1.2",
            letterSpacing: "0.05em",
            fontWeight: "600",
          },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "1.3", fontWeight: "600" },
        ],
        caption: ["12px", { lineHeight: "1.4", fontWeight: "400" }],
      },
    },
  },

  plugins: [forms, containerQueries],
};
