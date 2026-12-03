<script lang="ts">
	import About from '#lib/components/About.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import PersonSchema from '#lib/components/PersonSchema.svelte';
	import PortraitBlob from '#lib/components/PortraitBlob.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Toolkit from '#lib/components/Toolkit.svelte';
	import { pages, site } from '#lib/content.ts';
</script>

<Seo title={pages.about.title} description={pages.about.description} />
<PersonSchema />

<PageHero
	num="02"
	label="About"
	title="Hello, I'm *{site.firstName}.*"
	lede="{site.role} at {site.firm} in {site.location}."
>
	<PortraitBlob priority />
</PageHero>

<About />
<Toolkit />
