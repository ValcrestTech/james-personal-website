// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	/** The site's own web address, filled in when the site is built (see vite.config.ts). */
	const __SITE_URL__: string;
}

export {};
