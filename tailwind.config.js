import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-high": "#2c292a",
        "on-secondary-fixed": "#3b0812",
        "on-error": "#690005",
        "surface-bright": "#3b3839",
        "error": "#ffb4ab",
        "on-primary-fixed": "#3e030f",
        "secondary-fixed": "#ffdadb",
        "surface-container-lowest": "#100e0f",
        "secondary": "#ffb2b9",
        "tertiary": "#c8c6c3",
        "outline-variant": "#544343",
        "inverse-surface": "#e7e1e2",
        "surface-container": "#211f20",
        "surface-container-highest": "#373435",
        "on-secondary": "#561d25",
        "error-container": "#93000a",
        "on-surface": "#e7e1e2",
        "primary-container": "#5c1a24",
        "background": "#151314",
        "inverse-primary": "#95464e",
        "secondary-container": "#75353d",
        "primary": "#ffb2b8",
        "on-tertiary-fixed": "#1c1c1a",
        "tertiary-fixed": "#e5e2df",
        "on-primary-fixed-variant": "#772f38",
        "on-primary-container": "#dc7f87",
        "on-tertiary": "#31302f",
        "on-tertiary-container": "#9b9a97",
        "surface-dim": "#151314",
        "on-tertiary-fixed-variant": "#474745",
        "on-background": "#e7e1e2",
        "outline": "#a18c8c",
        "inverse-on-surface": "#333031",
        "surface": "#151314",
        "surface-tint": "#ffb2b8",
        "secondary-fixed-dim": "#ffb2b9",
        "on-secondary-container": "#f7a1a9",
        "tertiary-fixed-dim": "#c8c6c3",
        "surface-variant": "#373435",
        "tertiary-container": "#323230",
        "on-primary": "#5a1923",
        "primary-fixed": "#ffdadb",
        "surface-container-low": "#1d1b1c",
        "primary-fixed-dim": "#ffb2b8",
        "on-secondary-fixed-variant": "#72333b",
        "on-surface-variant": "#d9c1c1",
        "on-error-container": "#ffdad6",
        // Extended custom colors used across the live site
        "cream": "#F2EDE9",
        "canvas": "#0C0A0B",
        "card-dark": "#161213",
        "card-border": "#3A2A2D",
        "wine": "#49131C",
        "burgundy-light": "#7A2B37",
        "burgundy-deep": "#3A0E15",
        "burgundy": "#5C1A24",
        "coral-soft": "#FFB4B4",
        "stone-body": "#D8D3D0",
        "stone-muted": "#B8B0AD",
        "espresso-body": "#4A3E41",
        "warm-gray": "#EFEBE7",
        "bronze": "var(--bronze)",
        "bronze-divider": "var(--bronze-divider)"
      },
      borderRadius: {
        "sm": "0.125rem",
        "DEFAULT": "0.25rem",
        "md": "0.375rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "base": "8px",
        "stack-sm": "12px",
        "stack-md": "24px",
        "stack-lg": "48px",
        "gutter": "24px",
        "container-margin-mobile": "20px",
        "container-margin-desktop": "40px"
      },
      fontFamily: {
        "heading": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "body": ["'DM Sans'", "system-ui", "sans-serif"],
        "quote": ["'Newsreader'", "Georgia", "serif"],
        "body-md": ["'DM Sans'", "system-ui", "sans-serif"],
        "display-hero": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "label-caps": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "headline-lg-mobile": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "headline-md": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "body-lg": ["'DM Sans'", "system-ui", "sans-serif"],
        "headline-lg": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "label-sm": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        "glacial": ["'DM Sans'", "system-ui", "sans-serif"]
      },
      fontSize: {
        // Fluid scale: each token keeps its DESIGN.md desktop size (upper clamp bound)
        // and shrinks proportionally on phones/tablets so layouts never overflow.
        "body-md": ["clamp(0.9375rem, 0.2vw + 0.89rem, 1rem)", { lineHeight: "1.6", fontWeight: "400" }],
        "display-hero": [
          "clamp(2rem, 6.2vw, 3rem)",
          { lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "700" },
        ],
        "label-caps": ["14px", { lineHeight: "20px", letterSpacing: "0.1em", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "headline-md": [
          "clamp(1.25rem, 3.4vw, 1.5rem)",
          { lineHeight: "1.3", letterSpacing: "0.04em", fontWeight: "700" },
        ],
        "body-lg": ["clamp(0.9375rem, 0.5vw + 0.82rem, 1.125rem)", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": [
          "clamp(1.5rem, 4vw, 2rem)",
          { lineHeight: "1.25", letterSpacing: "-0.015em", fontWeight: "600" },
        ],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }]
      }
    }
  },
  plugins: [forms, containerQueries],
}
