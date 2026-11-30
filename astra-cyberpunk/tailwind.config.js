/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cp-void': '#050508',
        'cp-black': '#000000',
        'cp-dark': '#111111',
        'cp-darker': '#0a0a0a',
        'cp-red': '#FF003C',
        'cp-red-glow': 'rgba(255, 0, 60, 0.5)',
        'cp-green': '#00FF41',
        'cp-cyan': '#00E5FF',
        'cp-text': '#E0E0E0',
        'cp-muted': '#666666',
        'cp-border': '#333333',
      },
      fontFamily: {
        mono: ['"Fira Code"', '"JetBrains Mono"', 'monospace'],
        display: ['"Syncopate"', '"Oswald"', 'sans-serif'],
      },
      backgroundImage: {
        'scanlines': 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1))',
      },
      animation: {
        'glitch-anim-1': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite',
        'glitch-anim-2': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) reverse both infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 1px)' },
          '40%': { transform: 'translate(-1px, -1px)' },
          '60%': { transform: 'translate(2px, 1px)' },
          '80%': { transform: 'translate(1px, -1px)' },
          '100%': { transform: 'translate(0)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}
