/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(220 13% 91%)',
        bg: 'hsl(220 15% 97%)',
        accent: 'hsl(260 80% 55%)',
        danger: 'hsl(0 70% 50%)',
        primary: 'hsl(220 80% 50%)',
        success: 'hsl(140 60% 45%)',
        surface: 'hsl(220 15% 100%)',
        warning: 'hsl(40 90% 45%)',
        'text-primary': 'hsl(220 15% 15%)',
        'text-secondary': 'hsl(220 15% 45%)',
        ring: 'hsl(220 80% 50%)',
        background: 'hsl(220 15% 97%)',
        foreground: 'hsl(220 15% 15%)',
        muted: 'hsl(220 13% 96%)',
        'muted-foreground': 'hsl(220 15% 45%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 10%, 0.08)',
        'modal': '0 16px 48px hsla(220, 15%, 10%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}