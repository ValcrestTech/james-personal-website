<script lang="ts">
	/** Simple line icons, drawn in the current text colour. */
	type Name = 'access' | 'structure' | 'raise' | 'grow' | 'market' | 'partner' | 'next';
	let { name, size = 24 }: { name: Name | string; size?: number } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width="1.4"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'access'}
		<!-- a key -->
		<circle cx="8" cy="12" r="4" />
		<path d="M12 12h9M17.5 12v3M20.5 12v2" />
	{:else if name === 'structure'}
		<!-- stacked layers: one plan -->
		<path d="M12 3.5 3 8l9 4.5L21 8l-9-4.5Z" />
		<path d="m3 12.5 9 4.5 9-4.5" />
		<path d="m3 16.5 9 4.5 9-4.5" />
	{:else if name === 'raise'}
		<!-- a rising line -->
		<path d="M3 17.5 9 11.5l4 4 8-8" />
		<path d="M15 7.5h6v6" />
	{:else if name === 'grow'}
		<!-- a sprout -->
		<path d="M12 21v-9" />
		<path d="M12 12c0-4.4 3.1-7.5 8-7.5 0 4.9-3.1 7.5-8 7.5Z" />
		<path d="M12 14.5c0-3.3-2.4-5.5-7-5.5 0 3.9 2.4 5.5 7 5.5Z" />
	{:else if name === 'market'}
		<!-- energy -->
		<path d="M13.5 2.5 5 13.5h6.5l-1 8 8.5-11h-6.5l1-8Z" />
	{:else if name === 'partner'}
		<!-- a place on the map -->
		<path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11Z" />
		<circle cx="12" cy="10" r="2.6" />
	{:else if name === 'next'}
		<!-- onwards and upwards -->
		<circle cx="12" cy="12" r="9" />
		<path d="M9 15l6-6M10 9h5v5" />
	{/if}
</svg>
