import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tarteaucitron from './integrations/tarteaucitron.mjs';
import propositions from './integrations/propositions.mjs';

// Pages kept out of the sitemap: any page whose last path segment starts with
// "confirmation-" (e.g. /inscription/confirmation-email/), and the redesign proposals.
const isExcludedFromSitemap = (page) => {
	const path = new URL(page).pathname;
	return /\/confirmation-[^/]*\/?$/.test(path) || path.startsWith('/propositions/');
};

export default defineConfig({
	site: 'https://ki-tami.com',
	output: 'static',
	compressHTML: true,
	// Parallel builds of single proposals: OUT_DIR / CACHE_DIR keep them from sharing dist/ and the image cache.
	outDir: process.env.OUT_DIR ?? './dist',
	cacheDir: process.env.CACHE_DIR ?? './node_modules/.astro',
	integrations: [
		tarteaucitron(),
		propositions(),
		sitemap({
			filter: (page) => !isExcludedFromSitemap(page),
		}),
	],
});
