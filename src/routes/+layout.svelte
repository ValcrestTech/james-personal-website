<script lang="ts">
	import '@fontsource/cormorant-garamond/300.css';
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/500.css';
	import '@fontsource/cormorant-garamond/400-italic.css';
	import '@fontsource-variable/inter';
	import '../app.css';

	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import SectionDots from '#lib/components/SectionDots.svelte';
	import { nav, site } from '#lib/content.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// which menu item is "current" (e.g. /contact/thanks still highlights Contact)
	const active = $derived.by(() => {
		const path = page.url.pathname.replace(/\/$/, '') || '/';
		if (path === '/') return '/';
		return nav.find((l) => l.href !== '/' && path.startsWith(l.href))?.href ?? '';
	});

	// soft cross-fade between pages, where the browser supports it
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<meta name="author" content={site.name} />
	<meta name="theme-color" content="#ebeae6" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#121211" media="(prefers-color-scheme: dark)" />
	<link rel="icon" href={favicon} />
</svelte:head>

<Header {active} links={nav} />
<SectionDots {active} links={nav} />

<main>
	{@render children()}
</main>

<Footer showCta={active !== '/contact'} />
