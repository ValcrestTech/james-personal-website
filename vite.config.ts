import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

/*
 * The site's own web address, for link previews (photo + link) and search engines.
 * - SITE_URL, if set, always wins.
 * - On Vercel, VERCEL_PROJECT_PRODUCTION_URL is the main address: the vercel.app one until a
 *   custom domain is connected, then the custom domain — so this switches by itself.
 * - Otherwise (building on your own computer) it falls back to jamesbakhit.com.
 */
const env =
	(globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'https://jamesbakhit.com');

export default defineConfig({
	define: {
		__SITE_URL__: JSON.stringify(siteUrl.replace(/\/$/, ''))
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// The whole site is built to plain files in /build, so it can be hosted anywhere.
			adapter: adapter(),

			// pages that nothing links to directly still need building
			prerender: {
				entries: ['*', '/sitemap.xml', '/robots.txt', '/contact/thanks']
			}
		})
	]
});
