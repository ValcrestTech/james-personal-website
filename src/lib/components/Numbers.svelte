<script lang="ts">
	import { numbers } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
</script>

<!-- one row of big gold numbers on dark, right under the hero -->
<section class="numbers" aria-label="Entoro in numbers">
	<div class="wrap">
		<ul class="row">
			{#each numbers as n, i (n.big)}
				<li class="stat reveal" use:reveal={i * 90}>
					<span class="small pre">{n.pre}</span>
					<span class="big">{n.big}</span>
					<span class="small post">{n.post}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.numbers {
		position: relative;
		margin-top: -1px;
		padding: clamp(28px, 4vw, 56px) 0 clamp(36px, 5vw, 72px);
		/* a faint warm glow in the middle that fades out well before the top and bottom edges */
		background:
			radial-gradient(50% 42% at 50% 50%, rgb(201 169 107 / 0.06), transparent 100%),
			var(--wave-a);
		color: var(--on-wave);
	}

	.row {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(16px, 2.4vw, 40px);
	}

	.stat {
		display: grid;
		grid-template-rows: 1.5em auto 1.5em;
		align-items: center;
		justify-items: center;
		text-align: center;
		padding: 18px 8px;
	}

	.big {
		font-family: var(--serif);
		font-weight: 500;
		font-size: clamp(2.2rem, 3.6vw, 3.6rem);
		line-height: 1;
		letter-spacing: -0.01em;
		color: var(--gold);
		white-space: nowrap;
	}

	.small {
		font-size: 0.86rem;
		letter-spacing: 0.02em;
		color: var(--on-wave-muted);
	}

	.pre {
		align-self: end;
		padding-bottom: 6px;
	}

	.post {
		align-self: start;
		padding-top: 8px;
	}

	@media (max-width: 960px) {
		.row {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			row-gap: 8px;
		}
	}

	@media (max-width: 560px) {
		.row {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.stat:last-child {
			grid-column: 1 / -1;
		}
	}
</style>
