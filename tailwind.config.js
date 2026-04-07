/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './app/src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        'restaurant-black': '#000000',
        'restaurant-white': '#ffffff',
        'restaurant-grey': '#e4e4e4',
        'restaurant-orange': '#ffc465',
        'restaurant-sand': '#feb',
        'restaurant-dark-green': '#253627',
        'restaurant-light-green': '#59685b',
      },
      fontFamily: {
        'cormorant': ['Cormorant', 'serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        'h1': ['44px', { lineHeight: '1.1', fontWeight: '300' }],
        'h2': ['36px', { lineHeight: '1.2', fontWeight: '400' }],
        'h3': ['26px', { lineHeight: '1.15', fontWeight: '400' }],
        'h4': ['22px', { lineHeight: '1.1', fontWeight: '400' }],
        'h5': ['17px', { lineHeight: '1.2', fontWeight: '400' }],
        'h6': ['14px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '1px' }],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'card-hover': '0 20px 40px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        '400': '400ms',
        '1000': '1000ms',
        '1700': '1700ms',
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
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(100px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-bottom": {
          "0%": { opacity: "0", transform: "translateY(100px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "fade-in-up": "fade-in-up 1s cubic-bezier(0.165, 0.840, 0.440, 1) forwards",
        "fade-in": "fade-in 1s cubic-bezier(0.165, 0.840, 0.440, 1) forwards",
        "slide-in-right": "slide-in-right 1s cubic-bezier(0.165, 0.840, 0.440, 1) forwards",
        "slide-in-bottom": "slide-in-bottom 1s cubic-bezier(0.165, 0.840, 0.440, 1) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
