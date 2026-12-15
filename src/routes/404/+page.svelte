<script lang="ts">
	// Shown for any address that doesn't exist (vercel.json points missing pages here).
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/content.ts';
</script>

<Seo title="Page not found | {site.name}" description="This page doesn't exist." noindex />

<PageHero num="404" label="Not found" title="Page *not found.*" lede="This page doesn't exist or has moved." />

<div class="wrap back">
	<a href="/">Go to the home page</a>
	<a href="/contact">Contact James</a>
</div>

<style>
	.back {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 32px;
		padding-bottom: clamp(100px, 12vw, 160px);
	}

	a {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
