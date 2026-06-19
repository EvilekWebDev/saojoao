import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Festa Junina
        creme: {
          50: '#FFFBF1',
          100: '#FFF4DD',
          200: '#FCE9BB',
        },
        fogueira: {
          DEFAULT: '#E85D04',
          50: '#FFF1E6',
          100: '#FFD8B5',
          400: '#F48C06',
          500: '#E85D04',
          600: '#DC2F02',
          700: '#9D0208',
          800: '#6A040F',
        },
        mostarda: {
          DEFAULT: '#FAA307',
          400: '#FFC30B',
          500: '#FAA307',
          600: '#E85D04',
        },
        chita: {
          vermelho: '#9D0208',
          amarelo: '#FAA307',
          azul: '#1E6091',
          branco: '#FFF8E7',
        },
        terra: {
          DEFAULT: '#6A040F',
          700: '#9D0208',
          800: '#6A040F',
          900: '#370617',
        },
      },
      fontFamily: {
        manuscrita: ['var(--font-pacifico)', 'cursive'],
        corpo: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'chita': "repeating-linear-gradient(45deg, #9D0208 0, #9D0208 10px, #FAA307 10px, #FAA307 20px, #FFF8E7 20px, #FFF8E7 30px, #1E6091 30px, #1E6091 40px)",
        'bandeirinhas': "linear-gradient(180deg, transparent 0 8%, #9D0208 8% 14%, transparent 14% 22%, #FAA307 22% 28%, transparent 28% 36%, #1E6091 36% 42%, transparent 42% 50%, #FFF8E7 50% 56%, transparent 56% 64%, #9D0208 64% 70%, transparent 70% 78%, #FAA307 78% 84%, transparent 84% 92%, #1E6091 92% 98%, transparent 98% 100%)",
      },
      boxShadow: {
        'brasa': '0 0 60px 10px rgba(232, 93, 4, 0.45)',
        'cta': '0 10px 30px -5px rgba(157, 2, 8, 0.55), 0 8px 12px -6px rgba(232, 93, 4, 0.4)',
      },
      animation: {
        'wave': 'wave 6s ease-in-out infinite',
        'flame': 'flame 2.5s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        flame: {
          '0%, 100%': { transform: 'scale(1) translateY(0)', opacity: '0.85' },
          '50%': { transform: 'scale(1.06) translateY(-3px)', opacity: '1' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(-1%) rotate(-1deg)' },
          '50%': { transform: 'translateX(1%) rotate(1deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
