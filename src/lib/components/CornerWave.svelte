<script lang="ts">
	import { corner } from '#lib/waves.ts';
	import DarkWave from './DarkWave.svelte';
</script>

<!-- dark corner shape behind the logo. The parent needs position: relative and isolation: isolate. -->
<div class="corner" aria-hidden="true">
	<DarkWave
		id="corner"
		width={300}
		height={250}
		wave={corner}
		dur={8}
		backDur={11}
		fillDir={[0, 0, 1, 1]}
		backDir={[1, 1, 0, 0]}
		sheens={[
			{ cx: 150, cy: 92, rx: 150, ry: 26, rotate: -40, drift: '0 0; -34 18; 0 0', dur: 9 },
			{ cx: 60, cy: 40, rx: 90, ry: 16, rotate: -30, opacity: 0.6 }
		]}
	/>
</div>

<style>
	.corner {
		position: absolute;
		top: 0;
		left: 0;
		z-index: -1;
		width: clamp(180px, 19vw, 300px);
		height: clamp(150px, 15.8vw, 250px);
		transform-origin: 0 0;
		animation: swell 9s ease-in-out infinite alternate;
	}
</style>
