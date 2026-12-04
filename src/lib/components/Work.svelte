<script lang="ts">
	import { onMount } from 'svelte';
	import { disclosures, site, work } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import { paperRise } from '#lib/waves.ts';
	import PaperWave from './PaperWave.svelte';
	import Rich from './Rich.svelte';
	import Rings from './Rings.svelte';

	// faint sand-dune lines near the bottom of the section
	const dunes = Array.from({ length: 14 }, (_, i) => {
		const y = 30 + i * 15;
		const a = 22 + i * 2.6;
		return `M-40 ${y} C 260 ${y - a} 460 ${y + a * 1.3} 760 ${y + 4} S 1220 ${y - a * 1.1} 1480 ${y + a * 0.5}`;
	});

	// the sector words repeat so the scrolling band never runs out
	const band = [...site.focus, ...site.focus];

	let moving = $state(false);
	onMount(() => {
		moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<!-- dark section: carries on from the dune at the bottom of the hero -->
<section id="work" class="work" aria-labelledby="work-title">
	<div class="wrap">
		<div class="head">
			<div>
				<p class="eyebrow reveal" use:reveal>
					<span class="n">01</span>{work.label}
				</p>
				<h2 id="work-title" class="display reveal" use:reveal={90}>
					<Rich text={work.heading} />
				</h2>
			</div>

			<div class="glance reveal" use:reveal={200}>
				<Rings>
					<p class="g-label">{work.glance.label}</p>
					<p class="g-figure">{work.glance.figure}</p>
					<p class="g-detail">{work.glance.detail}</p>
				</Rings>
			</div>
		</div>

		<dl class="facts reveal" use:reveal={160}>
			{#each work.facts as fact (fact.label)}
				<div>
					<dt>{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
		</dl>
		<p class="disclosure reveal" use:reveal={200}>{disclosures.firm}</p>
	</div>

	<!-- slow scrolling band of sectors -->
	<div class="band" aria-hidden="true">
		<div class="track" class:moving>
			{#each [0, 1] as copy (copy)}
				<div class="group">
					{#each band as word, i (i)}
						<span class="word" class:outline={i % 2 === 1}>{word}</span>
						<span class="star"></span>
					{/each}
				</div>
			{/each}
		</div>
	</div>

	<div class="wrap">
		<ol class="rows">
			{#each work.practice as item, i (item.title)}
				<li class="reveal" use:reveal={i * 70}>
					<span class="num">{String(i + 1).padStart(2, '0')}</span>
					<h3>{item.title}</h3>
					<p>{item.summary}</p>
				</li>
			{/each}
		</ol>

		<a class="more reveal" use:reveal href="/about">
			Licenses, education and toolkit
			<span class="more-ring" aria-hidden="true">
				<svg viewBox="0 0 24 24" width="16" height="16">
					<path
						d="M5 12h13M13 7l5 5-5 5"
						fill="none"
						stroke="currentColor"
						stroke-width="1.4"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</span>
		</a>
	</div>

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
				opacity={0.16 - i * 0.008}
			/>
		{/each}
	</svg>

	<!-- light wave rising into the next section, breathing -->
	<div class="wave-out" aria-hidden="true">
		<PaperWave wave={paperRise} />
	</div>
</section>

<style>
	.work {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		margin-top: -1px;
		padding: clamp(40px, 7vh, 90px) 0 clamp(150px, 16vw, 240px);
		color: var(--on-wave);
		background:
			radial-gradient(45% 30% at 82% 12%, rgb(255 255 255 / 0.06), transparent 70%),
			radial-gradient(40% 30% at 8% 78%, rgb(255 255 255 / 0.035), transparent 70%),
			var(--wave-a);
	}

	.wrap {
		position: relative;
		z-index: 1;
	}

	.eyebrow {
		color: var(--on-wave-muted);
	}

	.eyebrow :global(.n) {
		color: var(--on-wave);
	}

	/* ---- heading + ring graphic ---- */
	.head {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(32px, 5vw, 80px);
	}

	h2 {
		margin-top: 28px;
		max-width: 15ch;
		font-size: clamp(2.7rem, 5.6vw, 5.4rem);
		line-height: 1.02;
	}

	.glance {
		justify-self: end;
		width: min(420px, 100%);
	}

	.g-label {
		font-size: 0.66rem;
		font-weight: 500;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--on-wave-muted);
	}

	.g-figure {
		margin: 12px 0 14px;
		font-family: var(--serif);
		font-size: clamp(2rem, 3.2vw, 2.8rem);
		line-height: 1;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.g-detail {
		font-size: 0.78rem;
		letter-spacing: 0.02em;
		color: var(--on-wave-muted);
	}

	/* ---- role facts ---- */
	.facts {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-top: clamp(40px, 5vw, 70px);
		border-top: 1px solid var(--on-line);
		border-bottom: 1px solid var(--on-line);
	}

	.facts div {
		padding: 22px 20px 24px 0;
	}

	.facts div + div {
		padding-left: 24px;
		border-left: 1px solid var(--on-line);
	}

	dt {
		font-size: 0.68rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--on-wave-muted);
	}

	dd {
		margin-top: 8px;
		font-family: var(--serif);
		font-size: clamp(1.25rem, 1.8vw, 1.6rem);
		line-height: 1.2;
	}

	.disclosure {
		margin-top: 16px;
		font-size: 0.78rem;
		color: var(--on-wave-muted);
	}

	/* ---- scrolling sector band ---- */
	.band {
		position: relative;
		z-index: 1;
		margin: clamp(56px, 7vw, 100px) 0 clamp(40px, 5vw, 72px);
		padding: clamp(18px, 2vw, 28px) 0;
		border-top: 1px solid var(--on-line);
		border-bottom: 1px solid var(--on-line);
		overflow: hidden;
		mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
	}

	.track {
		display: flex;
		width: max-content;
	}

	.track.moving {
		animation: slide 70s linear infinite;
	}

	.band:hover .track {
		animation-play-state: paused;
	}

	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}

	.group {
		display: flex;
		align-items: center;
	}

	.word {
		font-family: var(--serif);
		font-size: clamp(2.8rem, 6.4vw, 6rem);
		line-height: 1.1;
		white-space: nowrap;
		padding: 0 0.32em;
	}

	.word.outline {
		font-style: italic;
		color: transparent;
		-webkit-text-stroke: 1px var(--on-wave-muted);
	}

	.star {
		flex: 0 0 auto;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--on-wave);
		opacity: 0.55;
	}

	/* ---- what I do ---- */
	.rows li {
		position: relative;
		display: grid;
		grid-template-columns: 84px minmax(0, 1fr) minmax(0, 1.15fr);
		gap: 28px;
		align-items: baseline;
		padding: clamp(26px, 3vw, 38px) 0;
		border-top: 1px solid var(--on-line);
	}

	.rows li:first-child {
		border-top: 0;
	}

	.rows li:last-child {
		border-bottom: 1px solid var(--on-line);
	}

	/* a line that draws across on hover */
	.rows li::after {
		content: '';
		position: absolute;
		left: 0;
		bottom: -1px;
		width: 0;
		height: 1px;
		background: var(--on-wave);
		transition: width 1s var(--ease);
	}

	.rows li:hover::after {
		width: 100%;
	}

	.num {
		font-family: var(--serif);
		font-style: italic;
		font-size: 1.2rem;
		color: var(--on-wave-muted);
	}

	h3 {
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(1.9rem, 3.2vw, 2.8rem);
		line-height: 1.08;
		transition: transform 0.8s var(--ease);
	}

	.rows li:hover h3 {
		transform: translateX(10px);
	}

	.rows p {
		max-width: 46ch;
		font-size: 1rem;
		line-height: 1.72;
		color: var(--on-wave-muted);
	}

	/* ---- link to the About page ---- */
	.more {
		display: inline-flex;
		align-items: center;
		gap: 16px;
		margin-top: clamp(48px, 6vw, 80px);
		font-size: 0.95rem;
		color: var(--on-wave);
	}

	.more-ring {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--on-line);
		transition:
			background-color 0.4s var(--ease),
			transform 0.5s var(--ease);
	}

	.more:hover .more-ring {
		background: rgb(255 255 255 / 0.08);
		transform: translateX(4px);
	}

	/* ---- background dunes + exit wave ---- */
	.dunes {
		position: absolute;
		left: 0;
		bottom: clamp(40px, 6vw, 100px);
		z-index: 0;
		width: 100%;
		height: clamp(200px, 26vw, 360px);
		color: var(--on-wave);
		pointer-events: none;
	}

	/* each line rises and falls a little after the one before, like a slow ripple */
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
		z-index: 1;
		width: 100%;
		height: clamp(90px, 12vw, 190px);
		transform-origin: 50% 100%;
		animation: swell-y 11s ease-in-out infinite alternate;
	}

	@media (max-width: 960px) {
		.head {
			grid-template-columns: 1fr;
		}

		.glance {
			justify-self: center;
			width: min(340px, 86vw);
		}

		.facts {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.facts div:nth-child(3) {
			padding-left: 0;
			border-left: 0;
		}

		.facts div:nth-child(n + 3) {
			border-top: 1px solid var(--on-line);
		}

		.rows li {
			grid-template-columns: 52px minmax(0, 1fr);
			gap: 10px 16px;
		}

		.rows p {
			grid-column: 2;
		}
	}

	@media (max-width: 560px) {
		.rows li {
			grid-template-columns: 38px minmax(0, 1fr);
		}
	}
</style>
