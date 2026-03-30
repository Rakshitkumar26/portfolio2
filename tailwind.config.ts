import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        'cream-dark': '#EDE5D4',
        bone: '#D4C9B0',
        ink: '#1A1208',
        'ink-light': '#2D2416',
        rust: '#C4522A',
        'rust-light': '#E8734A',
        ochre: '#C9922A',
        sage: '#5C7A5E',
        'sage-light': '#7A9E7C',
        charcoal: '#3D3530',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      boxShadow: {
        'ink-sm': '2px 2px 0px #1A1208',
        'ink-md': '4px 4px 0px #1A1208',
        'ink-lg': '6px 6px 0px #1A1208',
        'ink-xl': '8px 8px 0px #1A1208',
        'rust-sm': '2px 2px 0px #C4522A',
        'rust-md': '4px 4px 0px #C4522A',
      },
      animation: {
        'ink-drip': 'inkDrip 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        'stamp': 'stamp 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'marquee': 'marquee 20s linear infinite',
      },
      keyframes: {
        inkDrip: {
          '0%': { clipPath: 'inset(0 0 100% 0)', opacity: '0' },
          '100%': { clipPath: 'inset(0 0 0% 0)', opacity: '1' },
        },
        stamp: {
          '0%': { transform: 'scale(1.4) rotate(-3deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-12px) rotate(1deg)' },
          '66%': { transform: 'translateY(-6px) rotate(-1deg)' },
        },
        rotateSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
