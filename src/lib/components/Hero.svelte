<script lang="ts">
	import { site } from '#lib/content.ts';
	import { dune } from '#lib/waves.ts';
	import CornerWave from './CornerWave.svelte';
	import DarkWave from './DarkWave.svelte';
	import PortraitBlob from './PortraitBlob.svelte';
</script>

<section id="home" class="hero" aria-label="Introduction">
	<CornerWave />

	<!-- dark dune along the bottom: a grey fold behind, rim light, drifting light streaks, breathing -->
	<div class="dune" aria-hidden="true">
		<DarkWave
			id="dune"
			width={1440}
			height={320}
			wave={dune}
			dur={9}
			backDur={12.5}
			floor
			sheens={[
				{ cx: 1180, cy: 190, rx: 420, ry: 46, rotate: -28, drift: '0 0; -150 26; 0 0', dur: 11 },
				{ cx: 1360, cy: 110, rx: 220, ry: 20, rotate: -14, drift: '0 0; -40 -14; 0 0', dur: 9 },
				{
					cx: 560,
					cy: 250,
					rx: 380,
					ry: 24,
					rotate: -5,
					drift: '0 0; 120 -10; 0 0',
					dur: 13,
					opacity: 0.85
				}
			]}
		/>
	</div>

	<div class="inner">
		<div class="copy">
			<p class="name rise" style="--d: 40ms">
				{site.name}<span class="sep" aria-hidden="true">·</span>{site.location}
			</p>

			<h1 class="display">
				<span class="l1 rise" style="--d: 120ms">{site.headline.line1}</span>
				<span class="l2 rise" style="--d: 240ms"
					><em>{site.headline.line2}</em></span
				>
			</h1>

			<p class="focus rise" style="--d: 380ms">
				{#each site.focus as f, i (f)}<span class="item"
						>{#if i}<span class="sep" aria-hidden="true">/</span>{/if}{f}</span
					>{/each}
			</p>

			<p class="intro rise" style="--d: 480ms">{site.intro}</p>

			<div class="actions rise" style="--d: 580ms">
				<a class="btn" href="#work">
					Explore work
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
						<path
							d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"
							fill="none"
							stroke="currentColor"
							stroke-width="1.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</a>
				<a class="circle" href="/contact" aria-label="Get in touch" title="Get in touch">
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
						<rect
							x="3.5"
							y="5.5"
							width="17"
							height="13"
							rx="2.5"
							fill="none"
							stroke="currentColor"
							stroke-width="1.4"
						/>
						<path
							d="m4.5 7 7.5 6 7.5-6"
							fill="none"
							stroke="currentColor"
							stroke-width="1.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</a>
			</div>
		</div>

		<div class="visual rise" style="--d: 260ms">
			<PortraitBlob priority />
		</div>
	</div>

	<a class="scroll rise" style="--d: 900ms" href="#work">
		<span class="ring">
			<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
				<path
					d="M12 5v13M6.5 12.5 12 18l5.5-5.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</span>
		<span class="scroll-text">Scroll<br />to explore</span>
	</a>
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		min-height: max(100svh, 640px);
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 104px 0 clamp(110px, 16vh, 200px);
		overflow: hidden;
	}

	.dune {
		position: absolute;
		left: 0;
		bottom: -1px;
		width: 100%;
		height: clamp(140px, 32vh, 340px);
		z-index: -1;
		transform-origin: 50% 100%;
		animation: swell-y 10s ease-in-out infinite alternate;
	}

	.inner {
		width: 100%;
		max-width: var(--max);
		margin: 0 auto;
		padding: 0 var(--gutter);
		display: grid;
		grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(24px, 4vw, 64px);
	}

	/* ---- words ---- */
	.copy {
		padding-left: clamp(0px, 2.4vw, 40px);
	}

	.name {
		display: flex;
		align-items: center;
		gap: 14px;
		font-size: 0.74rem;
		font-weight: 500;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--muted);
		margin-bottom: clamp(20px, 3vh, 34px);
	}

	.name .sep {
		margin: 0;
		letter-spacing: 0;
	}

	h1 {
		font-size: clamp(3.3rem, min(6.9vw, 11.6svh), 7.4rem);
		line-height: 0.98;
	}

	h1 span {
		display: block;
	}

	.l2 {
		margin-left: 0.06em;
	}

	.l2 em {
		font-weight: 400;
	}

	.focus {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5em 0;
		margin-top: clamp(28px, 4.4vh, 44px);
		font-size: 0.74rem;
		font-weight: 500;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--ink-2);
	}

	.item {
		white-space: nowrap;
	}

	.sep {
		margin: 0 1em 0 0.75em;
		color: var(--muted);
	}

	.intro {
		margin-top: clamp(22px, 3.4vh, 34px);
		max-width: 35ch;
		font-size: 1.04rem;
		line-height: 1.72;
		letter-spacing: 0.005em;
		color: var(--ink-2);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 22px;
		margin-top: clamp(30px, 5vh, 50px);
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 18px;
		padding: 17px 28px 17px 34px;
		border-radius: 999px;
		background: var(--ink);
		color: var(--paper);
		font-size: 0.94rem;
		letter-spacing: 0.01em;
		transition:
			transform 0.5s var(--ease),
			box-shadow 0.5s var(--ease);
	}

	.btn svg {
		transition: transform 0.5s var(--ease);
	}

	.btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 14px 30px -14px rgb(0 0 0 / 0.5);
	}

	.btn:hover svg {
		transform: translateX(4px);
	}

	.circle {
		display: grid;
		place-items: center;
		width: 54px;
		height: 54px;
		border-radius: 50%;
		background: var(--chip-strong);
		transition:
			background-color 0.4s var(--ease),
			transform 0.5s var(--ease);
	}

	.circle:hover {
		background: var(--line-strong);
		transform: scale(1.06);
	}

	/* ---- portrait ---- */
	.visual {
		justify-self: center;
		width: min(500px, 38vw, 64svh);
	}

	/* ---- scroll hint ---- */
	.scroll {
		position: absolute;
		left: var(--gutter);
		bottom: clamp(96px, 15vh, 150px);
		display: flex;
		align-items: center;
		gap: 22px;
		color: var(--ink-2);
	}

	.ring {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
		transition: background-color 0.4s var(--ease);
	}

	.ring svg {
		animation: bob 2.6s var(--ease) infinite;
	}

	.scroll:hover .ring {
		background: var(--chip-strong);
	}

	.scroll-text {
		font-size: 0.64rem;
		line-height: 1.7;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--muted);
	}

	@keyframes bob {
		0%,
		100% {
			transform: translateY(-2px);
		}
		50% {
			transform: translateY(3px);
		}
	}

	/* ---- smaller screens ---- */
	@media (max-height: 820px) {
		.scroll {
			display: none;
		}
	}

	@media (max-width: 960px) {
		.hero {
			min-height: 0;
			padding: 130px 0 clamp(150px, 30vw, 220px);
		}

		.inner {
			grid-template-columns: 1fr;
			gap: 64px;
		}

		.copy {
			padding-left: 0;
		}

		.visual {
			width: min(400px, 78vw);
		}

		.scroll {
			display: none;
		}

		.dune {
			height: clamp(120px, 26vw, 220px);
		}
	}

	@media (max-width: 560px) {
		h1 {
			font-size: clamp(2.9rem, 13.4vw, 4rem);
		}

		.focus {
			font-size: 0.7rem;
			letter-spacing: 0.24em;
		}

		.sep {
			margin: 0 0.8em 0 0.55em;
		}

		.intro {
			font-size: 1rem;
		}

		.btn {
			padding: 15px 22px 15px 28px;
		}
	}
</style>
