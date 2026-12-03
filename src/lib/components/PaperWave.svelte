<script lang="ts">
	/** A light wave rising out of a dark section: a see-through fold behind, the solid wave in front. Fills its parent. */
	import type { Wave } from '#lib/waves.ts';
	import BreathingPath from './BreathingPath.svelte';

	type Props = { wave: Wave; dur?: number; backDur?: number };
	let { wave, dur = 10, backDur = 13 }: Props = $props();
</script>

<svg class="paper-wave" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">
	<BreathingPath shapes={wave.back} dur={backDur} class="fold" />
	<BreathingPath shapes={wave.main} {dur} class="front" />
</svg>

<style>
	.paper-wave {
		display: block;
		width: 100%;
		height: 100%;
		max-width: none;
	}

	.paper-wave :global(.fold) {
		fill: var(--paper);
		opacity: 0.32;
	}

	.paper-wave :global(.front) {
		fill: var(--paper);
	}
</style>
