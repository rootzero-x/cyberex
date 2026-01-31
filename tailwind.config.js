/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class', // Enable class-based dark mode
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    black: '#050505',
                    dark: '#0A0A0A',
                    gray: '#121212',
                    DEFAULT: '#00F0FF', // Electric Blue
                    green: '#00FF94',   // Neon Green
                    primary: '#00F0FF',
                    secondary: '#7000FF',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['"Space Grotesk"', 'sans-serif'],
            },
            backgroundImage: {
                'cyber-grid': "radial-gradient(circle, rgba(0, 240, 255, 0.1) 1px, transparent 1px)",
                'glass-gradient': "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%)",
            },
            boxShadow: {
                'neon-blue': '0 0 20px rgba(0, 240, 255, 0.3)',
                'neon-green': '0 0 20px rgba(0, 255, 148, 0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}
