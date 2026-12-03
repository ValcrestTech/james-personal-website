<script lang="ts">
	/** Shows text, turning *starred words* into italics. */
	let { text }: { text: string } = $props();

	const parts = $derived(text.split('*'));
</script>

{#each parts as part, i}{#if i % 2}<em>{part}</em>{:else}{part}{/if}{/each}
