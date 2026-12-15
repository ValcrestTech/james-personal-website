<script lang="ts">
	import { contact, disclosures, site } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import { rise } from '#lib/waves.ts';
	import DarkWave from './DarkWave.svelte';
	import Rich from './Rich.svelte';

	/** showCta: the big "let's talk" invitation (hidden on the Contact page itself) */
	let { showCta = true }: { showCta?: boolean } = $props();

	const year = new Date().getFullYear();

	function toTop() {
		const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
	}
</script>

<footer id="contact" aria-labelledby="contact-title">
	<!-- dark wave: a grey fold behind, rim light, drifting light streaks, breathing -->
	<div class="wave" aria-hidden="true">
		<DarkWave
			id="footer-wave"
			width={1440}
			height={150}
			wave={rise}
			dur={9}
			backDur={12}
			floor
			fillDir={[0, 1, 0.3, 0]}
			sheens={[
				{ cx: 440, cy: 54, rx: 380, ry: 20, rotate: 5, drift: '0 0; 140 8; 0 0', dur: 12 },
				{ cx: 1270, cy: 72, rx: 260, ry: 16, rotate: -12, drift: '0 0; -90 6; 0 0', dur: 10 }
			]}
		/>
	</div>

	<div class="body">
		<div class="wrap">
			{#if showCta}
				<p class="eyebrow reveal" use:reveal>
					Get in touch
				</p>
				<h2 id="contact-title" class="display reveal" use:reveal={90}>
					<Rich text={contact.heading} />
				</h2>

				<div class="cta reveal" use:reveal={160}>
					<a class="email" href="mailto:{site.email}">
						<span>{site.email}</span>
						<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
							<path
								d="M6 18 18 6M8 6h10v10"
								fill="none"
								stroke="currentColor"
								stroke-width="1.2"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</a>
					<a class="form-link" href="/contact">All contact details</a>
				</div>
			{:else}
				<h2 id="contact-title" class="sr-only">Contact details</h2>
			{/if}

			<dl class="details reveal" class:flush={!showCta} use:reveal={200}>
				<div>
					<dt>Phone</dt>
					<dd><a href={site.phoneHref}>{site.phone}</a></dd>
				</div>
				<div>
					<dt>Office</dt>
					<dd>{site.office[0]}<br />{site.office[1]}</dd>
				</div>
				<div>
					<dt>Elsewhere</dt>
					<dd>
						<a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><br />
						<a href={site.brokercheck} target="_blank" rel="noopener noreferrer">FINRA BrokerCheck ↗</a>
					</dd>
				</div>
			</dl>

			<div class="legal">
				<p>
					Securities offered through {site.firm}, member
					<a href="https://www.finra.org" target="_blank" rel="noopener noreferrer">FINRA</a>/<a
						href="https://www.sipc.org"
						target="_blank"
						rel="noopener noreferrer">SIPC</a
					>.
				</p>
				<p>
					Check the background of this investment professional on
					<a href={site.brokercheck} target="_blank" rel="noopener noreferrer">FINRA's BrokerCheck</a>
					(CRD #{site.crd}).
				</p>
				<p>{disclosures.notAnOffer}</p>
			</div>

			<div class="base">
				<span class="sig" aria-hidden="true">{site.monogram}.</span>
				<span>© {year} {site.name}</span>
				<button class="top" type="button" onclick={toTop}>
					Back to top
					<span class="top-ring">
						<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
							<path
								d="M12 19V6M6.5 11.5 12 6l5.5 5.5"
								fill="none"
								stroke="currentColor"
								stroke-width="1.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</span>
				</button>
			</div>
		</div>
	</div>
</footer>

<style>
	footer {
		position: relative;
		color: var(--on-wave);
	}

	.wave {
		width: 100%;
		height: clamp(80px, 11vw, 170px);
		transform-origin: 50% 100%;
		animation: swell-y 10s ease-in-out infinite alternate;
	}

	.body {
		margin-top: -1px;
		padding: clamp(24px, 4vw, 56px) 0 36px;
		background:
			radial-gradient(50% 40% at 85% 30%, rgb(255 255 255 / 0.05), transparent 70%),
			var(--wave-a);
	}

	.eyebrow {
		color: var(--on-wave-muted);
	}

	h2 {
		margin-top: 28px;
		max-width: 13ch;
		font-size: clamp(3rem, 7.4vw, 7rem);
		line-height: 0.98;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 20px 40px;
		margin-top: clamp(40px, 5vw, 64px);
	}

	.form-link {
		display: inline-flex;
		align-items: center;
		padding: 14px 26px;
		border-radius: 999px;
		border: 1px solid var(--on-line);
		font-size: 0.92rem;
		transition: background-color 0.4s var(--ease);
	}

	.form-link:hover {
		background: rgb(255 255 255 / 0.08);
	}

	.details.flush {
		margin-top: 0;
		border-top: 0;
	}

	.email {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 18px;
		padding-bottom: 12px;
		font-family: var(--serif);
		font-size: clamp(1.6rem, 3.6vw, 2.9rem);
		line-height: 1.1;
		word-break: break-word;
	}

	.email::before,
	.email::after {
		content: '';
		position: absolute;
		left: 0;
		bottom: 0;
		height: 1px;
		width: 100%;
		background: var(--on-line);
	}

	.email::after {
		width: 0;
		background: var(--on-wave);
		transition: width 0.9s var(--ease);
	}

	.email:hover::after {
		width: 100%;
	}

	.email svg {
		flex: 0 0 auto;
		transition: transform 0.6s var(--ease);
	}

	.email:hover svg {
		transform: rotate(45deg);
	}

	.details {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 32px;
		margin-top: clamp(64px, 8vw, 100px);
		padding-top: 30px;
		border-top: 1px solid var(--on-line);
	}

	dt {
		font-size: 0.68rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--on-wave-muted);
	}

	dd {
		margin-top: 10px;
		font-size: 0.98rem;
		line-height: 1.75;
	}

	dd a {
		text-decoration: underline;
		text-decoration-color: var(--on-line);
		text-underline-offset: 4px;
		transition: text-decoration-color 0.3s var(--ease);
	}

	dd a:hover {
		text-decoration-color: currentColor;
	}

	.legal {
		display: grid;
		gap: 8px;
		max-width: 86ch;
		margin-top: clamp(56px, 7vw, 90px);
		font-size: 0.78rem;
		line-height: 1.7;
		color: var(--on-wave-muted);
	}

	.legal a {
		color: var(--on-wave);
		text-decoration: underline;
		text-decoration-color: var(--on-line);
		text-underline-offset: 3px;
	}

	.base {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-top: 48px;
		padding-top: 22px;
		border-top: 1px solid var(--on-line);
		font-size: 0.82rem;
		color: var(--on-wave-muted);
	}

	.sig {
		font-family: var(--serif);
		font-style: italic;
		font-size: 2.3rem;
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--on-wave);
	}

	.top {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--on-wave);
	}

	.top-ring {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: 1px solid var(--on-line);
		transition:
			background-color 0.4s var(--ease),
			transform 0.5s var(--ease);
	}

	.top:hover .top-ring {
		background: rgb(255 255 255 / 0.08);
		transform: translateY(-3px);
	}

	@media (max-width: 760px) {
		.details {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.base {
			flex-wrap: wrap;
		}

		.sig {
			width: 100%;
		}
	}
</style>
