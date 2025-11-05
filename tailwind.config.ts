import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          orange: '#FF6B35',
          purple: '#9B59B6',
          blue: '#4A90E2',
        },
        accent: {
          gold: '#FFD700',
        },
        success: '#10B981',
        error: '#EF4444',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #FF6B35 0%, #9B59B6 50%, #4A90E2 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
