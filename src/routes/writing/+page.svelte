<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Rings from '#lib/components/Rings.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Writing from '#lib/components/Writing.svelte';
	import { pages, writing } from '#lib/content.ts';
</script>

<Seo title={pages.writing.title} description={pages.writing.description} />

<PageHero num="03" label="Writing" title={writing.heading} lede={writing.summary}>
	<Rings>
		<p class="r-label">A playbook in</p>
		<p class="r-figure">two parts</p>
	</Rings>
</PageHero>

<Writing />

<style>
	.r-label {
		font-size: 0.66rem;
		font-weight: 500;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.r-figure {
		margin-top: 10px;
		font-family: var(--serif);
		font-style: italic;
		font-size: clamp(2.2rem, 3.6vw, 3.2rem);
		line-height: 1;
	}
</style>
