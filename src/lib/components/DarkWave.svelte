<script lang="ts">
	/**
	 * A dark organic shape with real shading, like the reference:
	 *  - a lighter grey fold behind it that breathes out of step with the front,
	 *  - the front shape shaded from near-black to grey,
	 *  - a soft rim of light along its top edge,
	 *  - drifting streaks of light and fine grain.
	 * It fills its parent; size and position it with a wrapper.
	 */
	import { onMount } from 'svelte';
	import { grainUri, type Wave } from '#lib/waves.ts';
	import BreathingPath from './BreathingPath.svelte';

	type Sheen = {
		cx: number;
		cy: number;
		rx: number;
		ry: number;
		rotate: number;
		drift?: string;
		dur?: number;
		opacity?: number;
	};

	type Props = {
		id: string;
		width: number;
		height: number;
		wave: Wave;
		dur?: number;
		backDur?: number;
		/** direction of the front shading, dark → light, as x1 y1 x2 y2 */
		fillDir?: [number, number, number, number];
		/** direction of the back fold's shading, light → dark */
		backDir?: [number, number, number, number];
		sheens?: Sheen[];
		/** fade to the section colour along the bottom so it joins the next section */
		floor?: boolean;
	};

	let {
		id,
		width,
		height,
		wave,
		dur = 9,
		backDur = 12,
		fillDir = [0, 1, 0.85, 0],
		backDir = [0, 0, 0.25, 1],
		sheens = [],
		floor = false
	}: Props = $props();

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<svg class="dark-wave" viewBox="0 0 {width} {height}" preserveAspectRatio="none" aria-hidden="true">
	<defs>
		<clipPath id="{id}-back-clip"><BreathingPath shapes={wave.back} dur={backDur} /></clipPath>
		<clipPath id="{id}-clip"><BreathingPath shapes={wave.main} {dur} /></clipPath>

		<linearGradient id="{id}-back" x1={backDir[0]} y1={backDir[1]} x2={backDir[2]} y2={backDir[3]}>
			<stop offset="0" style="stop-color: var(--wave-c)" />
			<stop offset="0.45" style="stop-color: var(--wave-b)" />
			<stop offset="0.95" style="stop-color: var(--wave-a)" />
		</linearGradient>
		<linearGradient id="{id}-fill" x1={fillDir[0]} y1={fillDir[1]} x2={fillDir[2]} y2={fillDir[3]}>
			<stop offset="0" style="stop-color: var(--wave-a)" />
			<stop offset="0.5" style="stop-color: var(--wave-a)" />
			<stop offset="0.8" style="stop-color: var(--wave-b)" />
			<stop offset="1" style="stop-color: var(--wave-c)" />
		</linearGradient>
		<linearGradient id="{id}-floor" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0.62" style="stop-color: var(--wave-a); stop-opacity: 0" />
			<stop offset="0.97" style="stop-color: var(--wave-a); stop-opacity: 1" />
		</linearGradient>
		<radialGradient id="{id}-sheen">
			<stop offset="0" style="stop-color: #fff; stop-opacity: var(--sheen-alpha)" />
			<stop offset="0.45" style="stop-color: #fff; stop-opacity: calc(var(--sheen-alpha) * 0.45)" />
			<stop offset="1" style="stop-color: #fff; stop-opacity: 0" />
		</radialGradient>
		<pattern id="{id}-grain" width="160" height="160" patternUnits="userSpaceOnUse">
			<image href={grainUri} width="160" height="160" />
		</pattern>
	</defs>

	<!-- the lighter fold behind -->
	<g clip-path="url(#{id}-back-clip)">
		<rect {width} {height} fill="url(#{id}-back)" />
		<rect {width} {height} fill="url(#{id}-grain)" class="grain" />
	</g>

	<!-- the front shape and everything painted on it -->
	<g clip-path="url(#{id}-clip)">
		<rect {width} {height} fill="url(#{id}-fill)" />

		{#each sheens as s, i (i)}
			<ellipse
				cx={s.cx}
				cy={s.cy}
				rx={s.rx}
				ry={s.ry}
				transform="rotate({s.rotate} {s.cx} {s.cy})"
				fill="url(#{id}-sheen)"
				opacity={s.opacity ?? 1}
			>
				{#if moving && s.drift}
					<animateTransform
						attributeName="transform"
						type="translate"
						additive="sum"
						values={s.drift}
						dur="{s.dur ?? 12}s"
						calcMode="spline"
						keyTimes="0; 0.5; 1"
						keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
						repeatCount="indefinite"
					/>
				{/if}
			</ellipse>
		{/each}

		<!-- soft rim of light hugging the top edge: wide faint strokes plus a thin bright one -->
		<BreathingPath shapes={wave.crest} {dur} class="rim rim-1" />
		<BreathingPath shapes={wave.crest} {dur} class="rim rim-2" />
		<BreathingPath shapes={wave.crest} {dur} class="rim rim-3" />

		<rect {width} {height} fill="url(#{id}-grain)" class="grain" />

		{#if floor}
			<rect {width} {height} fill="url(#{id}-floor)" />
		{/if}
	</g>
</svg>

<style>
	.dark-wave {
		display: block;
		width: 100%;
		height: 100%;
		max-width: none;
	}

	.dark-wave :global(.rim) {
		fill: none;
		stroke: #fff;
		stroke-linejoin: round;
	}

	.dark-wave :global(.rim-1) {
		stroke-width: 90;
		stroke-opacity: var(--rim-1);
	}

	.dark-wave :global(.rim-2) {
		stroke-width: 40;
		stroke-opacity: var(--rim-2);
	}

	.dark-wave :global(.rim-3) {
		stroke-width: 7;
		stroke-opacity: var(--rim-3);
	}

	.grain {
		opacity: var(--wave-grain);
	}
</style>
