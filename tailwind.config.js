/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                primary: {
                    50: '#f4f8e9',
                    100: '#eaf2d2',
                    200: '#d8e9a8',
                    300: '#c6ed65',
                    400: '#91b93e',
                    500: '#789f2e',
                    600: '#628425',
                    700: '#4e6a21',
                    800: '#3e531e',
                    900: '#34461e',
                },
            },
        },
    },
    plugins: [],
}
