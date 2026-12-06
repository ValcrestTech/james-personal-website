<script lang="ts">
	/** Four stops joined by one gold line, an icon at each (Access → Structure → Raise → Grow). */
	import { reveal } from '#lib/reveal.ts';
	import Icon from './Icon.svelte';

	type Stop = { icon: string; title: string; summary: string };
	let { stops }: { stops: Stop[] } = $props();
</script>

<ol class="route" use:reveal>
	<span class="line" aria-hidden="true"></span>

	{#each stops as stop, i (stop.title)}
		<li class="stop" style="--i: {i}">
			<span class="node"><Icon name={stop.icon} size={26} /></span>
			<span class="num">{String(i + 1).padStart(2, '0')}</span>
			<h3>{stop.title}</h3>
			<p>{stop.summary}</p>
		</li>
	{/each}
</ol>

<style>
	.route {
		--node: 64px;
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(24px, 3vw, 48px);
	}

	/* the gold line runs through every stop and fades out past the last one */
	.line {
		position: absolute;
		top: calc(var(--node) / 2);
		left: calc(var(--node) / 2);
		right: 0;
		height: 1.5px;
		background: linear-gradient(90deg, var(--gold) 0%, var(--gold) 82%, transparent 100%);
		transform-origin: left center;
		transition: transform 2.2s var(--ease) 0.2s;
	}

	.stop {
		position: relative;
		transition:
			opacity 0.9s var(--ease),
			transform 1s var(--ease);
		transition-delay: calc(0.35s + var(--i) * 0.45s);
	}

	/* only hide things for the draw-in when JavaScript is running, so nothing is ever lost */
	:global(.js) .route:not(:global(.in)) .line {
		transform: scaleX(0);
	}

	:global(.js) .route:not(:global(.in)) .stop {
		opacity: 0;
		transform: translateY(18px);
	}

	.node {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		width: var(--node);
		height: var(--node);
		border-radius: 50%;
		border: 1.5px solid var(--gold);
		background: var(--wave-a);
		color: var(--gold);
		box-shadow: 0 0 0 8px var(--wave-a);
		transition:
			background-color 0.5s var(--ease),
			color 0.5s var(--ease);
	}

	.stop:hover .node {
		background: var(--gold);
		color: var(--wave-a);
	}

	.num {
		display: block;
		margin-top: 26px;
		font-family: var(--serif);
		font-style: italic;
		font-size: 1.1rem;
		color: var(--gold);
	}

	h3 {
		margin-top: 6px;
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(1.9rem, 2.8vw, 2.6rem);
		line-height: 1.08;
	}

	p {
		margin-top: 14px;
		max-width: 34ch;
		font-size: 0.97rem;
		line-height: 1.7;
		color: var(--on-wave-muted);
	}

	/* phones and small tablets: the line runs down the left instead */
	@media (max-width: 960px) {
		.route {
			--node: 56px;
			grid-template-columns: 1fr;
			gap: 40px;
		}

		.line {
			top: calc(var(--node) / 2);
			bottom: 0;
			left: calc(var(--node) / 2);
			right: auto;
			width: 1.5px;
			height: auto;
			background: linear-gradient(180deg, var(--gold) 0%, var(--gold) 85%, transparent 100%);
			transform-origin: center top;
		}

		:global(.js) .route:not(:global(.in)) .line {
			transform: scaleY(0);
		}

		.stop {
			padding-left: calc(var(--node) + 24px);
		}

		.node {
			position: absolute;
			left: 0;
			top: 0;
		}

		.num {
			margin-top: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.js) .route:not(:global(.in)) .line {
			transform: none;
		}

		:global(.js) .route:not(:global(.in)) .stop {
			opacity: 1;
			transform: none;
		}
	}
</style>
