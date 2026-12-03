<script lang="ts">
	/** The top of each inner page: corner wave, small label, big title, short intro, optional picture on the right. */
	import type { Snippet } from 'svelte';
	import CornerWave from './CornerWave.svelte';
	import Rich from './Rich.svelte';

	type Props = { num: string; label: string; title: string; lede?: string; children?: Snippet };
	let { num, label, title, lede, children }: Props = $props();
</script>

<section class="page-hero">
	<CornerWave />

	<div class="wrap inner" class:has-visual={!!children}>
		<div class="copy">
			<p class="eyebrow rise" style="--d: 60ms">
				<span class="n">{num}</span>{label}
			</p>
			<h1 class="display rise" style="--d: 140ms"><Rich text={title} /></h1>
			{#if lede}
				<p class="lede rise" style="--d: 260ms">{lede}</p>
			{/if}
		</div>

		{#if children}
			<div class="visual rise" style="--d: 220ms">{@render children()}</div>
		{/if}
	</div>
</section>

<style>
	.page-hero {
		position: relative;
		isolation: isolate;
		padding: clamp(150px, 22vh, 210px) 0 clamp(56px, 7vw, 100px);
	}

	.inner {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-items: center;
		gap: clamp(32px, 5vw, 80px);
	}

	.inner.has-visual {
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
	}

	h1 {
		margin-top: 28px;
		font-size: clamp(3.2rem, 7.6vw, 7.2rem);
		line-height: 0.98;
	}

	.lede {
		margin-top: clamp(22px, 3vw, 34px);
		max-width: 40ch;
		font-size: 1.08rem;
		line-height: 1.72;
		color: var(--ink-2);
	}

	.visual {
		justify-self: center;
		width: min(420px, 34vw);
		color: var(--ink);
	}

	@media (max-width: 960px) {
		.page-hero {
			padding-top: 140px;
		}

		.inner.has-visual {
			grid-template-columns: 1fr;
		}

		.visual {
			width: min(340px, 72vw);
		}
	}
</style>
