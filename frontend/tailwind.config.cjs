module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"] ,
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#050816',
        surface: '#0F172A',
        card: '#111827',
        primary: '#00E5FF',
        secondary: '#4ADE80',
        accent: '#2D8CFF',
        warning: '#FBBF24',
        danger: '#EF4444',
        muted: '#94A3B8'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular']
      },
      boxShadow: {
        glow: '0 8px 24px rgba(45,140,255,0.08)'
      }
    }
  },
  plugins: []
}
