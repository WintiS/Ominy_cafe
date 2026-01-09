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
                'warm-beige': '#F5E6D3',
                'soft-sage': '#A8B5A0',
                'dark-espresso': '#3E2723',
                'light-cream': '#FAF7F2',
                'accent-gold': '#D4A574',
            },
            fontFamily: {
                'playfair': ['Playfair Display', 'serif'],
                'montserrat': ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
export default config
