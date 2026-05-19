/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eco: {
          bg:      '#F8F7F2',
          white:   '#FFFFFF',
          primary: '#2E7D32',
          dark:    '#1B5E20',
          light:   '#E8F5E9',
          accent:  '#66BB6A',
          muted:   '#A5D6A7',
          text:    '#1B1B1B',
          gray:    '#6B7280',
          border:  '#E8E8E0',
          card:    '#F0F0E8',
        },
      },
      fontFamily: {
        head: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        xl2: '20px',
        xl3: '24px',
        xl4: '28px',
      },
      boxShadow: {
        eco:    '0 2px 16px rgba(46,125,50,0.07)',
        'eco-md': '0 8px 28px rgba(46,125,50,0.12)',
        'eco-lg': '0 16px 48px rgba(46,125,50,0.16)',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease forwards',
        'fade-in':   'fadeIn 0.4s ease forwards',
        'slide-in':  'slideIn 0.35s ease forwards',
        'pop-in':    'popIn 0.4s cubic-bezier(.36,.07,.19,.97) forwards',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        fadeUp:  { from: { opacity:'0', transform:'translateY(20px)' }, to: { opacity:'1', transform:'translateY(0)' } },
        fadeIn:  { from: { opacity:'0' }, to: { opacity:'1' } },
        slideIn: { from: { opacity:'0', transform:'translateX(-12px)' }, to: { opacity:'1', transform:'translateX(0)' } },
        popIn:   { '0%':{ transform:'scale(0.8)',opacity:'0' }, '60%':{ transform:'scale(1.08)' }, '100%':{ transform:'scale(1)',opacity:'1' } },
      },
    },
  },
  plugins: [],
};
