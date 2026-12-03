<script lang="ts">
	/** Three slowly turning organic rings with a travelling dot; anything passed in sits in the middle. */
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();

	// a slightly uneven circle, drawn around (0, 0)
	const ring =
		'M0 -180 C100 -182 178 -96 176 4 C174 104 96 178 -4 176 C-110 174 -180 100 -178 -6 C-176 -104 -98 -178 0 -180 Z';
	const rings = [
		{ scale: 1, opacity: 0.34, turn: 90 },
		{ scale: 0.86, opacity: 0.2, turn: -120 },
		{ scale: 0.72, opacity: 0.12, turn: 150 }
	];

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<div class="rings-wrap">
	<svg class="rings" viewBox="-200 -200 400 400" aria-hidden="true">
		{#each rings as r (r.scale)}
			<g opacity={r.opacity}>
				{#if moving}
					<animateTransform
						attributeName="transform"
						type="rotate"
						from="0"
						to={r.turn > 0 ? 360 : -360}
						dur="{Math.abs(r.turn)}s"
						repeatCount="indefinite"
					/>
				{/if}
				<path
					d={ring}
					transform="scale({r.scale})"
					fill="none"
					stroke="currentColor"
					stroke-width="1"
					vector-effect="non-scaling-stroke"
				/>
			</g>
		{/each}
		<g>
			{#if moving}
				<animateTransform
					attributeName="transform"
					type="rotate"
					from="0"
					to="360"
					dur="36s"
					repeatCount="indefinite"
				/>
			{/if}
			<circle cx="0" cy="-180" r="4.5" fill="currentColor" />
		</g>
	</svg>

	{#if children}
		<div class="middle">{@render children()}</div>
	{/if}
</div>

<style>
	.rings-wrap {
		position: relative;
		width: 100%;
		aspect-ratio: 1;
		display: grid;
		place-items: center;
	}

	.rings {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.middle {
		position: relative;
		text-align: center;
	}
</style>
