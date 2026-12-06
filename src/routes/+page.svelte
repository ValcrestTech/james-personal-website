<script lang="ts">
	import Gains from '#lib/components/Gains.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Numbers from '#lib/components/Numbers.svelte';
	import PersonSchema from '#lib/components/PersonSchema.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Work from '#lib/components/Work.svelte';
	import Writing from '#lib/components/Writing.svelte';
	import { pages } from '#lib/content.ts';
</script>

<Seo title={pages.home.title} description={pages.home.description} />
<PersonSchema />

<Hero />
<Numbers />
<Work />
<Gains />
<Writing preview />
