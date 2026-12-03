import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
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
				entries: ['*', '/sitemap.xml', '/contact/thanks']
			}
		})
	]
});
