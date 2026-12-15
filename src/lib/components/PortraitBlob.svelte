<script lang="ts">
	import { onMount } from 'svelte';
	import portrait from '#lib/assets/portrait.jpg';
	import portraitWebp from '#lib/assets/portrait.webp';
	import portraitSmall from '#lib/assets/portrait-640.webp';
	import { site } from '#lib/content.ts';

	/** priority: load the photo straight away (use on the first screen only) */
	let { priority = false }: { priority?: boolean } = $props();

	/*
	 * The portrait's outline (in a 0–1 box): a tilted egg with a few soft waves along its edge.
	 */
	const POINTS = 12;
	// big enough to clear the top of his hair, small enough that the edge never gets cut flat
	const cx = 0.52;
	const cy = 0.51;
	const long = 0.49; // half-length along the tilt
	const short = 0.45; // half-width across it
	const tilt = (-80 * Math.PI) / 180;

	function radius(angle: number, t: number) {
		const d = angle - tilt;
		const egg =
			(long * short) / Math.sqrt((short * Math.cos(d)) ** 2 + (long * Math.sin(d)) ** 2);
		// two ripples travelling round the edge in opposite directions
		return egg * (1 + 0.035 * Math.sin(3 * angle + t) + 0.025 * Math.sin(2 * angle - 2 * t + 1));
	}

	function outline(t: number) {
		const pts = Array.from({ length: POINTS }, (_, i) => {
			const angle = (i / POINTS) * Math.PI * 2;
			const r = radius(angle, t);
			return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
		});
		const n = (v: number) => v.toFixed(4);
		let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
		for (let i = 0; i < POINTS; i++) {
			// smooth curve through the points (Catmull-Rom turned into Bézier curves)
			const p0 = pts[(i - 1 + POINTS) % POINTS];
			const p1 = pts[i];
			const p2 = pts[(i + 1) % POINTS];
			const p3 = pts[(i + 2) % POINTS];
			const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
			const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
			d += ` C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(p2[0])} ${n(p2[1])}`;
		}
		return `${d} Z`;
	}

	// the photo frame itself stays still; only the ring and its ball move
	const shape = outline(0);

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<div class="portrait">
	<!-- thin orbit with a travelling dot -->
	<svg class="orbit" viewBox="0 0 600 680" aria-hidden="true">
		<defs>
			<linearGradient id="orbit-fade" x1="1" y1="0" x2="0.1" y2="1">
				<stop offset="0" stop-color="currentColor" stop-opacity="0.55" />
				<stop offset="0.5" stop-color="currentColor" stop-opacity="0.22" />
				<stop offset="0.9" stop-color="currentColor" stop-opacity="0" />
			</linearGradient>
		</defs>
		<g transform="rotate(-20 300 340)">
			<ellipse
				cx="300"
				cy="340"
				rx="262"
				ry="318"
				fill="none"
				stroke="url(#orbit-fade)"
				stroke-width="1.2"
			/>
			{#if moving}
				<circle r="5.5" fill="currentColor">
					<animateMotion
						dur="48s"
						repeatCount="indefinite"
						path="M300 22 a262 318 0 1 1 0 636 a262 318 0 1 1 0 -636"
					/>
				</circle>
			{:else}
				<circle cx="300" cy="22" r="5.5" fill="currentColor" />
			{/if}
		</g>
	</svg>

	<svg class="defs" width="0" height="0" aria-hidden="true">
		<clipPath id="portrait-shape" clipPathUnits="objectBoundingBox">
			<path d={shape} />
		</clipPath>
	</svg>

	<div class="blob-wrap">
		<div class="blob">
			<picture>
				<source
					type="image/webp"
					srcset="{portraitSmall} 640w, {portraitWebp} 1024w"
					sizes="(max-width: 960px) 72vw, 490px"
				/>
				<img
					src={portrait}
					alt="Portrait of {site.name}"
					width="1024"
					height="1280"
					fetchpriority={priority ? 'high' : 'auto'}
					loading={priority ? 'eager' : 'lazy'}
				/>
			</picture>
		</div>
	</div>
</div>

<style>
	.portrait {
		position: relative;
		width: 100%;
		aspect-ratio: 5 / 6;
		color: var(--ink);
	}

	.orbit {
		position: absolute;
		left: 2%;
		top: -9%;
		width: 108%;
		height: 114%;
		max-width: none;
		overflow: visible;
		pointer-events: none;
		transform-origin: 50% 50%;
		animation: sway 18s ease-in-out infinite alternate;
	}

	@keyframes sway {
		from {
			transform: rotate(-4deg) scale(0.98);
		}
		to {
			transform: rotate(5deg) scale(1.02);
		}
	}

	.defs {
		position: absolute;
	}

	.blob-wrap {
		position: absolute;
		inset: 2% 1% 1% 1%;
		filter: drop-shadow(0 34px 38px rgb(0 0 0 / 0.22));
	}

	.blob {
		position: absolute;
		inset: 0;
		overflow: hidden;
		clip-path: url(#portrait-shape);
		background: var(--wave-b);
	}

	picture {
		display: contents;
	}

	.blob img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 0%;
		transform: translateX(2%) scale(1.02);
		filter: grayscale(1) contrast(1.08) brightness(1.04);
		transition:
			filter 1.4s var(--ease),
			transform 1.6s var(--ease);
	}

	.portrait:hover .blob img {
		filter: grayscale(0.15) contrast(1.04) brightness(1.02);
		transform: translateX(2%) scale(1.05);
	}
</style>
