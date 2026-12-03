<script lang="ts">
	// Shown after the contact form is sent without JavaScript.
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
	title="Message sent | James Bakhit"
	description="Thank you for getting in touch with James Bakhit."
	noindex
/>

<PageHero
	num="04"
	label="Contact"
	title="Thank *you.*"
	lede="Your message is on its way to James. He'll be in touch soon."
/>

<div class="wrap back">
	<a href="/">Back to the home page</a>
</div>

<style>
	.back {
		padding-bottom: clamp(100px, 12vw, 160px);
	}

	a {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
