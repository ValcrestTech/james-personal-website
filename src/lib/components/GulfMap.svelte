<script lang="ts">
	/** Dark dotted map with one gold line from Houston to the Gulf, Dubai marked. No other names. */
	import { onMount } from 'svelte';
	import worldDots from '#lib/assets/world-dots.svg';
	import { map } from '#lib/map.ts';
	import { reveal } from '#lib/reveal.ts';

	const pos = (p: [number, number]) =>
		`left: ${(p[0] / map.width) * 100}%; top: ${(p[1] / map.height) * 100}%`;

	let figure: HTMLElement | undefined = $state();
	let draw: SVGAnimateElement | undefined = $state();

	// 'shown' = line fully visible (no JavaScript, or motion turned off)
	// 'waiting' = hidden until the map scrolls into view, then it draws itself in
	let line = $state<'shown' | 'waiting'>('shown');
	let moving = $state(false);

	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!moving || !figure) return;
		line = 'waiting';
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				line = 'shown';
				draw?.beginElement();
			},
			{ threshold: 0.25 }
		);
		io.observe(figure);
		return () => io.disconnect();
	});
</script>

<figure class="map" bind:this={figure} use:reveal>
	<img src={worldDots} alt="" width={map.width} height={map.height} loading="lazy" />

	<svg class="overlay" viewBox="0 0 {map.width} {map.height}" aria-hidden="true">
		<defs>
			<radialGradient id="map-glow">
				<stop offset="0" stop-color="#c9a96b" stop-opacity="0.45" />
				<stop offset="1" stop-color="#c9a96b" stop-opacity="0" />
			</radialGradient>
		</defs>

		<!-- warm glow over the Gulf -->
		<circle cx={map.dubai[0]} cy={map.dubai[1]} r="90" fill="url(#map-glow)" class="glow" />

		<!-- the route, drawn in when it comes into view -->
		<path
			d={map.route}
			class="route"
			pathLength="1"
			stroke-dasharray="1"
			stroke-dashoffset={line === 'waiting' ? 1 : 0}
		>
			<animate
				bind:this={draw}
				attributeName="stroke-dashoffset"
				from="1"
				to="0"
				dur="2.4s"
				begin="indefinite"
				fill="freeze"
				calcMode="spline"
				keyTimes="0; 1"
				keySplines="0.2 0.7 0.1 1"
			/>
		</path>

		{#if moving}
			<!-- a small light travelling along the route -->
			<circle r="3.5" class="spark">
				<animateMotion dur="4.5s" begin="2s" repeatCount="indefinite" path={map.route} />
			</circle>
		{/if}

		<!-- Houston -->
		<circle cx={map.houston[0]} cy={map.houston[1]} r="5" class="pin" />

		<!-- Dubai, with a soft pulse -->
		{#if moving}
			<circle cx={map.dubai[0]} cy={map.dubai[1]} r="6" class="pulse">
				<animate attributeName="r" values="6;22" dur="2.4s" repeatCount="indefinite" />
				<animate attributeName="opacity" values="0.7;0" dur="2.4s" repeatCount="indefinite" />
			</circle>
		{/if}
		<circle cx={map.dubai[0]} cy={map.dubai[1]} r="6" class="pin" />
	</svg>

	<span class="label" style={pos(map.houston)}>Houston</span>
	<span class="label right" style={pos(map.dubai)}>Dubai</span>

	<figcaption class="sr-only">A map with a route from Houston to Dubai, in the Gulf.</figcaption>
</figure>

<style>
	.map {
		position: relative;
		width: 100%;
		aspect-ratio: 1200 / 560;
		margin: 0;
	}

	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		/* let the edges of the map melt into the dark section */
		mask-image: radial-gradient(75% 80% at 50% 50%, #000 55%, transparent 100%);
		-webkit-mask-image: radial-gradient(75% 80% at 50% 50%, #000 55%, transparent 100%);
	}

	.overlay {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.route {
		fill: none;
		stroke: var(--gold);
		stroke-width: 2.6;
		stroke-linecap: round;
	}

	.pin {
		fill: var(--gold);
	}

	.pulse {
		fill: none;
		stroke: var(--gold);
		stroke-width: 1.5;
		vector-effect: non-scaling-stroke;
	}

	.spark {
		fill: #f3e3c0;
		filter: drop-shadow(0 0 6px rgb(201 169 107 / 0.9));
	}

	.glow {
		opacity: 0;
		transition: opacity 1.6s var(--ease) 2s;
	}

	.map:global(.in) .glow {
		opacity: 1;
	}

	.label {
		position: absolute;
		transform: translate(-50%, calc(-100% - 14px));
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--gold);
		white-space: nowrap;
		pointer-events: none;
	}

	.label.right {
		transform: translate(calc(-100% + 8px), calc(-100% - 16px));
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (max-width: 560px) {
		.label {
			font-size: 0.62rem;
			letter-spacing: 0.16em;
		}
	}
</style>
