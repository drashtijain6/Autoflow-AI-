/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Standard SaaS light mode background
        base: {
          900: '#f8fafc', // slate-50 used for bg-base-900 
          800: '#f1f5f9', // slate-100
          700: '#e2e8f0',
          600: '#cbd5e1',
          500: '#94a3b8',
        },
        // Standard panels / cards
        surface: {
          900: '#ffffff', // bg-surface-900 used for modals etc
          800: '#ffffff', // bg-surface-800 used for cards
          700: '#f8fafc',
          600: '#f1f5f9',
          500: '#e2e8f0',
        },
        // Accents (Primary corporate blue)
        accent: {
          DEFAULT: '#2563eb', // blue-600
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#3b82f6',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          glow: 'rgba(37, 99, 235, 0.1)',
          muted: 'rgba(37, 99, 235, 0.05)',
        },
        // Violet/Royal blue secondary
        violet: {
          DEFAULT: '#6366f1', // indigo-500
          glow: 'rgba(99, 102, 241, 0.1)',
          muted: 'rgba(99, 102, 241, 0.05)',
        },
        // Standard Status colors
        emerald: {
          DEFAULT: '#059669', // emerald-600
          glow: 'rgba(5, 150, 105, 0.1)',
          muted: 'rgba(5, 150, 105, 0.05)',
        },
        amber: {
          DEFAULT: '#d97706', // amber-600
          glow: 'rgba(217, 119, 6, 0.1)',
          muted: 'rgba(217, 119, 6, 0.05)',
        },
        ruby: {
          DEFAULT: '#dc2626', // red-600
          glow: 'rgba(220, 38, 38, 0.1)',
          muted: 'rgba(220, 38, 38, 0.05)',
        },
        // Text Typography (Inverted from dark mode)
        silver: {
          50: '#0f172a',  // slate-900 used as main h1/headers
          100: '#1e293b', // slate-800 used for subheaders
          200: '#334155', // slate-700 used for main text
          300: '#475569', // slate-600 used for secondary
          400: '#64748b', // slate-500 used for tertiary/icons
          500: '#94a3b8', // slate-400 used for subtle labels
          600: '#cbd5e1', // slate-300
          700: '#e2e8f0', // slate-200
        },
        // Standard gray borders
        border: {
          DEFAULT: '#e2e8f0', // slate-200
          subtle: '#f1f5f9',  // slate-100
          strong: '#cbd5e1',  // slate-300
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'sans-serif'], // Standardized back to inter
        mono: ['JetBrains Mono', 'Fira Code', 'Roboto Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display': ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '700' }],
        'title': ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'subtitle': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
      },
      borderRadius: {
        '2xl': '0.75rem', // Tone down roundedness
        '3xl': '1rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        // Redefined "glows" to standard light mode box-shadows
        'glow-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'glow': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'glow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'glow-violet': '0 4px 6px -1px rgba(99, 102, 241, 0.1)',
        'glow-emerald': '0 4px 6px -1px rgba(5, 150, 105, 0.1)',
        'glow-ruby': '0 4px 6px -1px rgba(220, 38, 38, 0.1)',
        'ambient': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'elevated': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'inner-highlight': 'none',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite', // Standard calm pulse
        'float': 'float 8s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(5px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
