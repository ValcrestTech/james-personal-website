<script lang="ts">
	import { writing } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import Rich from './Rich.svelte';

	/** preview: the short version on the Home page, with its own heading and a link to the Writing page */
	let { preview = false }: { preview?: boolean } = $props();
</script>

<section class="writing" class:preview aria-labelledby={preview ? 'writing-title' : undefined}>
	<div class="wrap">
		{#if preview}
			<div class="head">
				<div>
					<p class="eyebrow reveal" use:reveal>
						<span class="n">03</span>Writing
					</p>
					<h2 id="writing-title" class="display reveal" use:reveal={90}>
						<Rich text={writing.heading} />
					</h2>
				</div>
				<p class="lede reveal" use:reveal={160}>{writing.summary}</p>
			</div>
		{/if}

		<div class="parts">
			{#each writing.parts as part, i (part.numeral)}
				<article class="part reveal" class:dark={i % 2 === 1} use:reveal={i * 120}>
					<svg class="loop" viewBox="0 0 200 200" aria-hidden="true">
						<path
							d="M100 14 C 150 12 188 52 186 100 C 184 150 146 190 98 186 C 52 182 14 148 16 100 C 18 54 50 16 100 14 Z"
							fill="none"
							stroke="currentColor"
							stroke-width="1"
							vector-effect="non-scaling-stroke"
						/>
						<circle cx="186" cy="100" r="3.4" fill="currentColor" />
					</svg>
					<span class="numeral" aria-hidden="true">{part.numeral}</span>

					<div class="text">
						<p class="kicker">Part {part.numeral}</p>
						<!-- on the Writing page the parts sit directly under the page title -->
						<svelte:element this={preview ? 'h3' : 'h2'} class="part-title">{part.title}</svelte:element>
						<p class="sum">{part.summary}</p>
					</div>
				</article>
			{/each}
		</div>

		{#if preview}
			<a class="more reveal" use:reveal href="/writing">
				Read about the framework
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
		{/if}
	</div>
</section>

<style>
	.writing {
		padding: 0 0 clamp(100px, 12vw, 170px);
	}

	.writing.preview {
		padding-top: clamp(40px, 6vw, 80px);
	}

	.head {
		display: grid;
		grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
		gap: 40px;
		align-items: end;
		margin-bottom: clamp(48px, 6vw, 80px);
	}

	h2 {
		margin-top: 28px;
		font-size: clamp(2.7rem, 5.6vw, 5.4rem);
		line-height: 1.02;
	}

	.lede {
		max-width: 38ch;
		font-size: 1.06rem;
		line-height: 1.75;
		color: var(--ink-2);
		padding-bottom: 10px;
	}

	.parts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(16px, 2vw, 28px);
	}

	.part {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		min-height: clamp(360px, 36vw, 470px);
		padding: clamp(28px, 3.4vw, 50px);
		border-radius: 34px;
		background: var(--chip);
		border: 1px solid var(--line);
	}

	.part.dark {
		color: var(--on-wave);
		border-color: transparent;
		background:
			radial-gradient(70% 50% at 80% 10%, rgb(255 255 255 / 0.08), transparent 70%),
			linear-gradient(160deg, var(--wave-b), var(--wave-a) 60%);
	}

	.loop {
		position: absolute;
		top: -14%;
		right: -10%;
		width: 62%;
		z-index: -1;
		opacity: 0.22;
		animation: spin 60s linear infinite;
	}

	.part.dark .loop {
		opacity: 0.3;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.numeral {
		position: absolute;
		top: clamp(12px, 2vw, 26px);
		left: clamp(28px, 3.4vw, 50px);
		z-index: -1;
		font-family: var(--serif);
		font-style: italic;
		font-size: clamp(7rem, 13vw, 12rem);
		line-height: 1;
		opacity: 0.16;
		transition: transform 1.2s var(--ease);
	}

	.part:hover .numeral {
		transform: translateY(-8px);
	}

	.kicker {
		font-size: 0.7rem;
		font-weight: 500;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.part.dark .kicker,
	.part.dark .sum {
		color: var(--on-wave-muted);
	}

	.part-title {
		margin: 14px 0 14px;
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(2.1rem, 3.4vw, 3.1rem);
		line-height: 1.04;
	}

	.sum {
		max-width: 34ch;
		font-size: 1rem;
		line-height: 1.7;
		color: var(--ink-2);
	}

	.more {
		display: inline-flex;
		align-items: center;
		gap: 16px;
		margin-top: clamp(36px, 4vw, 56px);
		font-size: 0.95rem;
		color: var(--ink);
	}

	.more-ring {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
		transition:
			background-color 0.4s var(--ease),
			transform 0.5s var(--ease);
	}

	.more:hover .more-ring {
		background: var(--chip-strong);
		transform: translateX(4px);
	}

	@media (max-width: 960px) {
		.head {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.parts {
			grid-template-columns: 1fr;
		}
	}
</style>
