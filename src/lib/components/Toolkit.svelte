<script lang="ts">
	import { onMount } from 'svelte';
	import { toolkit } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import { paperRise, rise } from '#lib/waves.ts';
	import DarkWave from './DarkWave.svelte';
	import PaperWave from './PaperWave.svelte';

	// faint sand-dune lines behind the columns
	const dunes = Array.from({ length: 12 }, (_, i) => {
		const y = 30 + i * 16;
		const a = 20 + i * 2.6;
		return `M-40 ${y} C 260 ${y - a} 460 ${y + a * 1.3} 760 ${y + 4} S 1220 ${y - a * 1.1} 1480 ${y + a * 0.5}`;
	});

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<!-- dark band on the About page, with breathing waves in and out -->
<section class="toolkit" aria-labelledby="toolkit-title">
	<div class="wave-in" aria-hidden="true">
		<DarkWave
			id="toolkit-wave"
			width={1440}
			height={150}
			wave={rise}
			dur={9.5}
			backDur={13}
			floor
			fillDir={[0, 1, 0.3, 0]}
			sheens={[
				{ cx: 420, cy: 56, rx: 360, ry: 18, rotate: 5, drift: '0 0; 110 6; 0 0', dur: 12 },
				{ cx: 1280, cy: 74, rx: 240, ry: 14, rotate: -12, drift: '0 0; -70 4; 0 0', dur: 10 }
			]}
		/>
	</div>

	<div class="body">
		<svg class="dunes" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
			{#each dunes as d, i (i)}
				<path
					{d}
					class:ripple={moving}
					style="--i: {i}"
					fill="none"
					stroke="currentColor"
					stroke-width="1"
					vector-effect="non-scaling-stroke"
					opacity={0.15 - i * 0.008}
				/>
			{/each}
		</svg>

		<div class="wrap">
			<p class="eyebrow reveal" use:reveal>Toolkit</p>
			<h2 id="toolkit-title" class="display reveal" use:reveal={80}>
				What the work <em>runs on</em>
			</h2>

			<div class="cols">
				{#each toolkit as group, i (group.title)}
					<div class="col reveal" use:reveal={i * 80}>
						<h3>{group.title}</h3>
						<ul>
							{#each group.items as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div class="wave-out" aria-hidden="true">
		<PaperWave wave={paperRise} />
	</div>
</section>

<style>
	.toolkit {
		position: relative;
		color: var(--on-wave);
	}

	.wave-in {
		width: 100%;
		height: clamp(80px, 11vw, 170px);
		transform-origin: 50% 100%;
		animation: swell-y 10s ease-in-out infinite alternate;
	}

	.body {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		margin-top: -1px;
		padding: clamp(30px, 4vw, 60px) 0 clamp(150px, 16vw, 230px);
		background:
			radial-gradient(45% 35% at 85% 20%, rgb(255 255 255 / 0.06), transparent 70%),
			var(--wave-a);
	}

	.wrap {
		position: relative;
		z-index: 1;
	}

	.eyebrow {
		color: var(--on-wave-muted);
	}

	h2 {
		margin-top: 26px;
		font-size: clamp(2.6rem, 5vw, 4.6rem);
		line-height: 1.02;
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(20px, 2.4vw, 40px);
		margin-top: clamp(44px, 5vw, 70px);
	}

	h3 {
		font-family: var(--serif);
		font-style: italic;
		font-weight: 400;
		font-size: 1.6rem;
		padding-bottom: 14px;
		margin-bottom: 10px;
		border-bottom: 1px solid var(--on-line);
	}

	.col li {
		padding: 9px 0;
		font-size: 0.95rem;
		line-height: 1.55;
		color: var(--on-wave-muted);
	}

	.dunes {
		position: absolute;
		left: 0;
		bottom: clamp(30px, 5vw, 80px);
		z-index: 0;
		width: 100%;
		height: clamp(200px, 24vw, 340px);
		pointer-events: none;
	}

	.dunes .ripple {
		animation: ripple 9s ease-in-out infinite alternate;
		animation-delay: calc(var(--i) * -0.55s);
	}

	@keyframes ripple {
		from {
			transform: translateY(-5px);
		}
		to {
			transform: translateY(7px);
		}
	}

	.wave-out {
		position: absolute;
		left: 0;
		bottom: -1px;
		width: 100%;
		height: clamp(90px, 12vw, 190px);
		transform-origin: 50% 100%;
		animation: swell-y 11s ease-in-out infinite alternate;
	}

	@media (max-width: 1180px) {
		.cols {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			row-gap: 44px;
		}
	}

	@media (max-width: 960px) {
		.cols {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			row-gap: 44px;
		}
	}

	@media (max-width: 560px) {
		.cols {
			grid-template-columns: 1fr;
		}
	}
</style>
