/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NEW THEME COLORS
        'brand-green': '#2ac955',     // Buttons
        'brand-gray': '#eeeeee',      // Navbar
        'brand-purple': '#a168ff',    // Templates/Cards
        'brand-black': '#000000',     // Text/Accents
        
        // PRIMARY BLUE - Trust & Accessibility (Navigation, Core Features)
        primary: '#3498db',      
        'primary-light': '#5dade2',
        'primary-dark': '#2980b9',
        
        // SECONDARY ORANGE - Creativity & Inclusivity (Innovation, CTAs)
        secondary: '#f1c40f',    
        'secondary-light': '#f4d03f',
        'secondary-dark': '#d68910',
        
        // ACCENT GREEN - Success & Energy (Actions, Confirmations)
        accent: '#2ecc71',       
        'accent-light': '#58d68d',
        'accent-dark': '#27ae60',
        
        // NEUTRAL COLORS
        background: '#ecf0f1',   
        dark: '#2c3e50',
        light: '#ffffff',
        
        // SEMANTIC COLORS
        success: '#2ecc71',      // Green for success states
        warning: '#f1c40f',      // Orange for warnings/attention
        info: '#3498db',         // Blue for information
        error: '#e74c3c',        // Red for errors
        
        gray: {
          50: '#f8f9fa',
          100: '#ecf0f1',
          200: '#bdc3c7',
          300: '#95a5a6',
          400: '#7f8c8d',
          500: '#34495e',
          600: '#2c3e50',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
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

