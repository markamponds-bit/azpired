/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                'azpired-gold': '#ffb703', // Use your exact brand hex here
                'azpired-navy': '#001d3d',
            },
        },
    },
    plugins: [],
}