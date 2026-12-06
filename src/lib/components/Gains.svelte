<script lang="ts">
	/** "What you get": three cards with simple icons. */
	import { gains } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import Icon from './Icon.svelte';
</script>

<section class="gains" aria-labelledby="gains-title">
	<div class="wrap">
		<p class="eyebrow reveal" use:reveal><span class="n">02</span></p>
		<h2 id="gains-title" class="display reveal" use:reveal={80}>{gains.label}</h2>

		<div class="cards">
			{#each gains.items as item, i (item.title)}
				<article class="card reveal" use:reveal={i * 110}>
					<span class="icon"><Icon name={item.icon} size={26} /></span>
					<h3>{item.title}</h3>
					<p>{item.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.gains {
		padding: clamp(40px, 6vw, 80px) 0 clamp(70px, 8vw, 110px);
	}

	h2 {
		margin-top: 28px;
		font-size: clamp(2.7rem, 5.6vw, 5.4rem);
		line-height: 1.02;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(16px, 2vw, 28px);
		margin-top: clamp(40px, 5vw, 64px);
	}

	.card {
		display: flex;
		flex-direction: column;
		padding: clamp(28px, 3vw, 42px);
		border-radius: 30px;
		background: var(--chip);
		border: 1px solid var(--line);
		transition:
			background-color 0.5s var(--ease),
			border-color 0.5s var(--ease);
	}

	.card:hover {
		background: var(--chip-strong);
		border-color: var(--gold-soft);
	}

	.icon {
		display: grid;
		place-items: center;
		width: 58px;
		height: 58px;
		border-radius: 50%;
		border: 1.5px solid var(--gold-ink);
		color: var(--gold-ink);
	}

	h3 {
		margin-top: clamp(28px, 3vw, 44px);
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(1.7rem, 2.4vw, 2.2rem);
		line-height: 1.1;
	}

	p {
		margin-top: 14px;
		font-size: 0.98rem;
		line-height: 1.7;
		color: var(--ink-2);
	}

	@media (max-width: 960px) {
		.cards {
			grid-template-columns: 1fr;
		}
	}
</style>
