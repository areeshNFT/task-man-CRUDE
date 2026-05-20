import type { Config } from 'tailwindcss';

const config = {
  content: ['./app/**/*.{js,jsx}', './TaskManager.jsx'],
  theme: {
    extend: {
      boxShadow: {
        neon: '0 0 40px rgba(56,189,248,0.35)',
      },
      fontFamily: {
        futuristic: ['Orbitron', 'sans-serif'],
      },
      backgroundImage: {
        'neon-grid': 'radial-gradient(circle at top left, rgba(56,189,248,0.18), transparent 25%), radial-gradient(circle at bottom right, rgba(59,130,246,0.12), transparent 20%), linear-gradient(135deg, #020617 0%, #020a19 35%, #040b15 100%)',
      },
    },
  },
  plugins: [],
};

export default config satisfies Config;
