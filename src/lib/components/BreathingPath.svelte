<svelte:options namespace="svg" />

<script lang="ts">
	/**
	 * An SVG path that slowly morphs between a few shapes, so a wave looks like it is breathing.
	 * Every shape must use the same drawing commands in the same order.
	 * Stays still for people who have turned motion off.
	 */
	import { onMount } from 'svelte';
	import type { SVGAttributes } from 'svelte/elements';

	type Props = { shapes: string[]; dur?: number } & SVGAttributes<SVGPathElement>;
	let { shapes, dur = 16, ...rest }: Props = $props();

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	const values = $derived([...shapes, shapes[0]].join('; '));
	const keyTimes = $derived(shapes.map((_, i) => (i / shapes.length).toFixed(3)).concat('1').join('; '));
	const keySplines = $derived(shapes.map(() => '0.45 0 0.55 1').join('; '));
</script>

<path d={shapes[0]} {...rest}>
	{#if moving && shapes.length > 1}
		<animate
			attributeName="d"
			dur="{dur}s"
			repeatCount="indefinite"
			calcMode="spline"
			{keyTimes}
			{keySplines}
			{values}
		/>
	{/if}
</path>
