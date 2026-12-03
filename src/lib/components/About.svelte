<script lang="ts">
	import { about } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import Rich from './Rich.svelte';
</script>

<section class="about" aria-label="Background">
	<div class="wrap">
		<p class="statement reveal" use:reveal><Rich text={about.statement} /></p>

		<div class="cols">
			{#each about.columns as col, i (col.title)}
				<div class="col reveal" use:reveal={i * 90}>
					<h2>{col.title}</h2>
					<ul>
						{#each col.items as item (item.main)}
							<li>
								<strong>{item.main}</strong>
								{#if 'href' in item && item.href}
									<a href={item.href} target="_blank" rel="noopener noreferrer">
										{item.sub}<span aria-hidden="true"> ↗</span>
									</a>
								{:else}
									<span>{item.sub}</span>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.about {
		padding: clamp(20px, 3vw, 40px) 0 clamp(90px, 10vw, 140px);
	}

	.statement {
		max-width: 30ch;
		margin-top: clamp(48px, 6vw, 80px);
		font-family: var(--serif);
		font-size: clamp(1.9rem, 3.6vw, 3.2rem);
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.statement :global(em) {
		font-style: italic;
		color: var(--ink-2);
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(24px, 3vw, 44px);
		margin-top: clamp(56px, 7vw, 100px);
	}

	h2 {
		padding-bottom: 14px;
		font-size: 0.7rem;
		font-weight: 500;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--muted);
		border-bottom: 1px solid var(--line-strong);
	}

	li {
		padding: 16px 0 18px;
		border-bottom: 1px solid var(--line);
	}

	strong {
		display: block;
		font-family: var(--serif);
		font-weight: 500;
		font-size: 1.4rem;
		line-height: 1.2;
	}

	li span,
	li a {
		display: inline-block;
		margin-top: 4px;
		font-size: 0.9rem;
		color: var(--muted);
	}

	li a {
		color: var(--ink-2);
		text-decoration: underline;
		text-decoration-color: var(--line-strong);
		text-underline-offset: 4px;
		transition: text-decoration-color 0.3s var(--ease);
	}

	li a:hover {
		text-decoration-color: currentColor;
	}

	li a span {
		margin: 0;
		font-size: inherit;
		color: inherit;
	}

	@media (max-width: 960px) {
		.cols {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 560px) {
		.cols {
			grid-template-columns: 1fr;
		}
	}
</style>
