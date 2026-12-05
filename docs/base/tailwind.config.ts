// destination: tailwind.config.ts (replaces the current file)
// target: tailwind 3.4 (current version of the project)
import type { Config } from "tailwindcss";

// builds a color that accepts tailwind opacity modifiers (bg-card/60) from a css variable
const token = (name: string) =>
  `color-mix(in oklab, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "var(--font-geist-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        panel: token("panel"),
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        primary: { DEFAULT: token("primary"), foreground: token("primary-foreground") },
        secondary: { DEFAULT: token("secondary"), foreground: token("secondary-foreground") },
        muted: { DEFAULT: token("muted"), foreground: token("muted-foreground") },
        accent: { DEFAULT: token("accent"), foreground: token("accent-foreground") },
        destructive: { DEFAULT: token("destructive"), foreground: token("destructive-foreground") },
        popover: { DEFAULT: token("popover"), foreground: token("popover-foreground") },
        card: { DEFAULT: token("card"), foreground: token("card-foreground") },
        // rgb axes: x = prática, y = progresso, z = foco. "-fg" variants are safe for text.
        axis: {
          x: token("axis-x"),
          y: token("axis-y"),
          z: token("axis-z"),
          "x-fg": token("axis-x-fg"),
          "y-fg": token("axis-y-fg"),
          "z-fg": token("axis-z-fg"),
        },
        light: token("light"),
        // deprecated: kept only while screens are migrated (see docs/migracao). remove in the last pr.
        "main-white": "#F5F6F7",
        "main-black": "#334155",
        "main-red": "#FF4B4B",
        "main-green": "#00D287",
        "main-blue": "#1E88E5",
      },
      borderRadius: {
        // chips 6 · fields 10 · cards 14 · buttons pill
        sm: "6px",
        md: "8px",
        lg: "var(--radius)",
        xl: "14px",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        raise: "var(--ease-raise)",
        "in-out": "var(--ease-in-out)",
        exit: "var(--ease-exit)",
        push: "var(--ease-push)",
        spring: "var(--ease-spring)",
      },
      transitionDuration: {
        fast: "120ms",
        base: "200ms",
        slow: "320ms",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 200ms var(--ease-out)",
        "accordion-up": "accordion-up 200ms var(--ease-exit)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
