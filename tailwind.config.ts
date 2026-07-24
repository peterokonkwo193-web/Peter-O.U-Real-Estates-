import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        manrope: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        navy: {
          DEFAULT: "#0A1628",
          50: "#EAEEF5",
          100: "#CBD5E5",
          200: "#9FB0CC",
          300: "#728AB2",
          400: "#4C6494",
          500: "#2E4570",
          600: "#1D2F52",
          700: "#141F3A",
          800: "#0A1628",
          900: "#060D18",
          950: "#03070D",
        },
        gold: {
          DEFAULT: "#B8874F",
          50: "#FBF4E9",
          100: "#F4E2C4",
          200: "#EACB98",
          300: "#DFB26B",
          400: "#CB9C5A",
          500: "#B8874F",
          600: "#996D3D",
          700: "#7A5630",
          800: "#5B3F23",
          900: "#3D2917",
        },
        royal: {
          DEFAULT: "#2447CC",
          50: "#EBEFFC",
          100: "#CBD6F7",
          200: "#9FB2EF",
          300: "#728EE7",
          400: "#4A6BE0",
          500: "#2447CC",
          600: "#1C38A3",
          700: "#152A7A",
          800: "#0D1C52",
          900: "#060E29",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
        xl: "calc(var(--radius) + 6px)",
        "2xl": "calc(var(--radius) + 14px)",
        "3xl": "calc(var(--radius) + 22px)",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(10, 22, 40, 0.06), 0 8px 24px -8px rgba(10, 22, 40, 0.08)",
        card: "0 4px 14px -4px rgba(10, 22, 40, 0.10), 0 16px 40px -12px rgba(10, 22, 40, 0.12)",
        lift: "0 12px 28px -8px rgba(10, 22, 40, 0.18), 0 24px 60px -20px rgba(10, 22, 40, 0.22)",
        gold: "0 8px 24px -8px rgba(184, 135, 79, 0.45)",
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
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        shimmer: "shimmer 1.6s infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
