<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contact, pages, profiles, site } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
</script>

<Seo title={pages.contact.title} description={pages.contact.description} />

<PageHero num="04" label="Contact" title={contact.pageTitle} lede={contact.lede} />

<section class="contact" aria-label="Contact details">
	<div class="wrap grid">
		<div class="direct reveal" use:reveal>
			<h2>Email</h2>
			<p class="big"><a href="mailto:{site.email}">{site.email}</a></p>
			<h2>Phone</h2>
			<p class="big"><a href={site.phoneHref}>{site.phone}</a></p>
			<p class="note">{contact.emailNote}</p>
		</div>

		<aside class="details reveal" use:reveal={120}>
			<div>
				<h2>Office</h2>
				<p>{site.firm}<br />{site.office[0]}<br />{site.office[1]}</p>
			</div>
			<div>
				<h2>Elsewhere</h2>
				<p>
					<a href={profiles.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><br />
					<a href={profiles.brokercheck} target="_blank" rel="noopener noreferrer"
						>FINRA BrokerCheck ↗</a
					>
				</p>
			</div>
		</aside>
	</div>
</section>

<style>
	.contact {
		padding: clamp(24px, 4vw, 48px) 0 clamp(100px, 12vw, 160px);
	}

	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
		gap: clamp(40px, 7vw, 120px);
		align-items: start;
	}

	.details {
		display: grid;
		gap: 28px;
		padding: clamp(28px, 3vw, 40px);
		border-radius: 30px;
		background: var(--chip);
		border: 1px solid var(--line);
	}

	h2 {
		font-size: 0.68rem;
		font-weight: 500;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--muted);
	}

	p {
		margin-top: 8px;
		font-size: 1rem;
		line-height: 1.7;
	}

	.big {
		margin: 12px 0 40px;
		font-family: var(--serif);
		font-size: clamp(1.7rem, 3.6vw, 2.9rem);
		line-height: 1.2;
		overflow-wrap: anywhere;
	}

	.note {
		max-width: 60ch;
		font-size: 0.82rem;
		color: var(--muted);
	}

	a {
		text-decoration: underline;
		text-decoration-color: var(--line-strong);
		text-underline-offset: 4px;
		transition: text-decoration-color 0.3s var(--ease);
	}

	a:hover {
		text-decoration-color: currentColor;
	}

	@media (max-width: 960px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
