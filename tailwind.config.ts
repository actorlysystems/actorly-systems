import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-white': '#F8F8F5',
        'soft-grey': '#ECEEEB',
        'pure-white': '#FFFFFF',
        charcoal: '#171B1A',
        'dark-elevated': '#1F2422',
        graphite: '#202321',
        teal: {
          DEFAULT: '#5B8F88',
          dark: '#3F6B65',
          light: '#7AA9A3',
        },
        cyber: {
          blue: '#38BDF8',
          violet: '#818CF8',
        },
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        site: '1240px',
        narrow: '860px',
      },
      borderRadius: {
        card: '20px',
        panel: '28px',
      },
    },
  },
  plugins: [],
};

export default config;
