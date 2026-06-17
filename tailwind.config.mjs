/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				navy: {
					DEFAULT: '#0A2342',
					dark: '#06162a',
					light: '#143864',
					soft: '#1a3352',
				},
				gold: {
					DEFAULT: '#D4AF37',
					light: '#E6C862',
					dark: '#AA8822',
					pale: '#E9DCA3',
				},
				cream: {
					DEFAULT: '#FAF8F2',
					dark: '#F3EFE3',
					light: '#FDFDFB',
				},
			},
			fontFamily: {
				playfair: ["'Playfair Display'", 'serif'],
				inter: ["'Inter'", 'sans-serif'],
			},
		},
	},
	plugins: [],
}
