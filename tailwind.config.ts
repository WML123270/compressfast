import type { Config } from 'tailwindcss'
import defaultColors from 'tailwindcss/colors'

/**
 * 全站配色 —— 「克制糖果」色系
 *
 * 冷调近黑的墨色做文字骨架，紫罗兰做主色，青蓝/薄荷/蜜橙/糖果粉做点缀，
 * 灰阶换成带一点紫的冷灰。原来的 blue/cyan/gray 全家桶在这里被整体重映射，
 * 所有老组件不用逐个改类名就能继承新皮肤。
 */
const ink = {
  50: '#F8F9FC',
  100: '#F1F2F8',
  200: '#E7E8F1',
  300: '#D4D6E4',
  400: '#A9ADC6',
  500: '#7F84A2',
  600: '#5F6482',
  700: '#4A4F6A',
  800: '#333753',
  900: '#22253A',
  950: '#14162A',
}

const violet = {
  50: '#F5F3FF',
  100: '#ECE7FF',
  200: '#DCD3FF',
  300: '#C4B5FF',
  400: '#A38EFF',
  500: '#8B72FF',
  600: '#7C5CFF',
  700: '#6842E8',
  800: '#5433BD',
  900: '#452C96',
  950: '#2A1A63',
}

const blue = {
  50: '#F0F6FF',
  100: '#E0EDFF',
  200: '#C7DDFF',
  300: '#9CC4FF',
  400: '#6FA5FF',
  500: '#4C8DFF',
  600: '#2F6FF0',
  700: '#2458C7',
  800: '#22489E',
  900: '#213F80',
  950: '#152449',
}

const cyan = {
  50: '#EAFCFD',
  100: '#D2F7F9',
  200: '#A9EFF3',
  300: '#71E3E9',
  400: '#43D6DD',
  500: '#35D0D8',
  600: '#22AEB6',
  700: '#1E8C93',
  800: '#1E7076',
  900: '#1D5C61',
  950: '#0C3A3E',
}

const sky = {
  50: '#EFF9FF',
  100: '#DBF1FF',
  200: '#BEE6FF',
  300: '#8FD3FF',
  400: '#59BBFF',
  500: '#3AA0FF',
  600: '#1F82F5',
  700: '#1768D6',
  800: '#1A56AC',
  900: '#1B4A8A',
  950: '#112E58',
}

const amber = {
  50: '#FFF6EF',
  100: '#FFEBDD',
  200: '#FFD5BB',
  300: '#FFB98E',
  400: '#FFA471',
  500: '#FF9A5B',
  600: '#F57A35',
  700: '#CE5E20',
  800: '#A44B1D',
  900: '#833F1B',
  950: '#4A210C',
}

const emerald = {
  50: '#EBFBF4',
  100: '#D3F7E7',
  200: '#A6EED1',
  300: '#6FE0B6',
  400: '#48CD9F',
  500: '#33C08D',
  600: '#229E72',
  700: '#1D7E5D',
  800: '#1B654C',
  900: '#18533F',
  950: '#0A2F24',
}

const rose = {
  50: '#FFF1F6',
  100: '#FFE1EC',
  200: '#FFC7DB',
  300: '#FFA7C4',
  400: '#FF8FB5',
  500: '#FF7BA9',
  600: '#F0558A',
  700: '#C93F6F',
  800: '#A2345B',
  900: '#842E4C',
  950: '#4A1429',
}

const red = {
  50: '#FFF1F3',
  100: '#FFE0E5',
  200: '#FFC4CD',
  300: '#FF9BAB',
  400: '#FF7389',
  500: '#FF5C7A',
  600: '#E83E5F',
  700: '#C22C4C',
  800: '#9E2642',
  900: '#80233C',
  950: '#470F1C',
}

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      ...defaultColors,
      // —— 全站重映射 ——
      blue,
      cyan,
      sky,
      indigo: violet,
      violet,
      purple: violet,
      gray: ink,
      slate: ink,
      neutral: ink,
      zinc: ink,
      stone: ink,
      amber,
      orange: amber,
      yellow: amber,
      emerald,
      green: emerald,
      teal: cyan,
      rose,
      red,
      pink: rose,
      fuchsia: rose,
    },
    borderRadius: {
      none: '0',
      sm: '8px',
      DEFAULT: '12px',
      md: '14px',
      lg: '18px',
      xl: '22px',
      '2xl': '28px',
      '3xl': '34px',
      full: '9999px',
    },
    boxShadow: {
      sm: '0 1px 2px rgba(20, 22, 42, 0.05)',
      DEFAULT: '0 1px 3px rgba(20, 22, 42, 0.06), 0 6px 16px -8px rgba(20, 22, 42, 0.10)',
      md: '0 2px 6px rgba(20, 22, 42, 0.05), 0 14px 30px -16px rgba(20, 22, 42, 0.16)',
      lg: '0 4px 10px rgba(20, 22, 42, 0.05), 0 24px 48px -24px rgba(20, 22, 42, 0.20)',
      xl: '0 8px 18px rgba(20, 22, 42, 0.06), 0 36px 70px -32px rgba(20, 22, 42, 0.24)',
      '2xl': '0 12px 28px rgba(20, 22, 42, 0.07), 0 50px 90px -40px rgba(20, 22, 42, 0.28)',
      inner: 'inset 0 1px 2px rgba(20, 22, 42, 0.06)',
      none: 'none',
    },
    extend: {
      colors: {
        brand: violet,
        accent: {
          violet: '#7C5CFF',
          sky: '#4C8DFF',
          aqua: '#35D0D8',
          mint: '#33C08D',
          candy: '#FF7BA9',
          sun: '#FF9A5B',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'orbit': 'orbit 28s linear infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 92, 255, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(124, 92, 255, 0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
}
export default config