/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0C0D0F',
        surface: {
          DEFAULT: '#14161A',
          elevated: '#1B1E24',
          subtle: '#101216',
        },
        ink: {
          DEFAULT: '#F3EFE6',
          secondary: '#ABA79E',
          muted: '#77736B',
        },
        brass: {
          DEFAULT: '#E0A458',
          soft: '#F0C58A',
          deep: '#B87E34',
        },
        jade: {
          DEFAULT: '#4BAE82',
          soft: '#79CFA8',
        },
        terracotta: {
          DEFAULT: '#D96B52',
        },
        hairline: 'rgba(243, 239, 230, 0.09)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 18px 40px -24px rgba(0, 0, 0, 0.75)',
        'card-hover':
          '0 1px 0 0 rgba(255, 255, 255, 0.07) inset, 0 24px 54px -22px rgba(0, 0, 0, 0.9)',
      },
    },
  },
  plugins: [],
};
