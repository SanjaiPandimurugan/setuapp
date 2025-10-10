/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ISL Bridge Brand Colors
        primary: '#a168ff',      // Purple for main content
        'primary-light': '#b88aff',
        'primary-dark': '#8845ff',
        
        button: '#2ac955',       // Green for buttons/CTAs
        'button-hover': '#24b34a',
        'button-dark': '#1f9d3f',
        
        navbar: '#eeeeee',       // Light gray for navbar
        background: '#ffffff',   
        dark: '#1a1a1a',
        light: '#ffffff',
        
        // SEMANTIC COLORS
        success: '#2ac955',      
        warning: '#ffc107',      
        info: '#a168ff',        
        error: '#e74c3c',        
        
        gray: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
          300: '#e0e0e0',
          400: '#bdbdbd',
          500: '#9e9e9e',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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

