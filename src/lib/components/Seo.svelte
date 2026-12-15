<script lang="ts">
	/** Browser-tab title, search-result description and link-preview details for one page. */
	import { page } from '$app/state';
	import share from '#lib/assets/share.jpg';
	import { site } from '#lib/content.ts';

	type Props = { title: string; description: string; noindex?: boolean };
	let { title, description, noindex = false }: Props = $props();

	const url = $derived(new URL(page.url.pathname, site.url).href);
	const image = new URL(share, site.url).href;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if noindex}<meta name="robots" content="noindex" />{/if}

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{site.name}, {site.role}, {site.firm}" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
