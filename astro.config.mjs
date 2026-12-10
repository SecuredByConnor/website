// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://securedbyconnor.netlify.app',
	integrations: [mdx(), sitemap()],
	// Keep all CSS and JavaScript in separate files, never inlined into the page,
	// so the strict Content-Security-Policy in netlify.toml doesn't block them.
	build: {
		inlineStylesheets: 'never',
	},
	vite: {
		build: {
			assetsInlineLimit: 0,
		},
	},
	markdown: {
		shikiConfig: {
			theme: 'github-dark-dimmed',
		},
	},
});
