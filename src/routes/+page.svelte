<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import PersonSchema from '#lib/components/PersonSchema.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Work from '#lib/components/Work.svelte';
	import Writing from '#lib/components/Writing.svelte';
	import { pages } from '#lib/content.ts';
</script>

<Seo title={pages.home.title} description={pages.home.description} />
<PersonSchema />

<Hero />
<Work />
<Writing preview />
