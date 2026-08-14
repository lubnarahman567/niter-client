import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 🟢 MongoDB Brand Colors
        brand: {
          green: '#00ED64', // MongoDB Green
          'green-dark': '#00B34B',
          'green-mid': '#00D670',
          'green-soft': '#E6FFFA',
          'teal-deep': '#001E2B', // Deep Navy/Teal
          teal: '#003D52',
          'teal-mid': '#005C7A',
        },
        // ⚪ Surface Colors
        canvas: {
          white: '#FFFFFF',
          dark: '#00121A',
        },
        surface: {
          DEFAULT: '#F8FAFB',
          soft: '#F1F5F9',
          feature: '#E6FFFA', // Mint highlight
        },
        // 🖋 Text Colors
        ink: {
          DEFAULT: '#001E2B', // Primary deep navy
          charcoal: '#334155',
          slate: '#64748B',
          steel: '#94A3B8',
          stone: '#B2BABB',
          muted: '#CBD5E1',
          'on-dark': '#FFFFFF',
          'on-dark-muted': '#B2BABB',
        },
        // 🌈 Category Accents (for Course Tags/Badges)
        accent: {
          purple: '#8B5CF6',
          orange: '#F97316',
          pink: '#EC4899',
          blue: '#3B82F6',
        },
        hairline: {
          DEFAULT: '#E2E8F0',
          soft: '#F1F5F9',
          strong: '#CBD5E1',
          dark: '#1A3B4B',
        },
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px', // Standard Card Radius
        xl: '16px',
        xxl: '24px',
        full: '9999px', // Pill Buttons
      },
      fontFamily: {
        // Euclid Circular A alternative: Inter or Outfit
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['Source Code Pro', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
