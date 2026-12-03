<script lang="ts">
	type Link = { href: string; label: string };
	let { active, links }: { active: string; links: Link[] } = $props();
</script>

<!-- the little column of dots on the left: one per page, the current one filled in -->
<nav class="dots" aria-label="Pages">
	<svg class="arc" viewBox="0 0 60 150" aria-hidden="true">
		<path
			d="M4 148 C 2 96 14 40 58 2"
			fill="none"
			stroke="currentColor"
			stroke-width="1"
			vector-effect="non-scaling-stroke"
		/>
	</svg>
	{#each links as link (link.href)}
		<a
			href={link.href}
			class:active={active === link.href}
			aria-label={link.label}
			aria-current={active === link.href ? 'page' : undefined}
		>
			<span class="label">{link.label}</span>
		</a>
	{/each}
</nav>

<style>
	.dots {
		position: fixed;
		left: max(14px, calc(var(--gutter) * 0.42));
		top: 50%;
		z-index: 40;
		display: flex;
		flex-direction: column;
		gap: 12px;
		transform: translateY(-20%);
		color: #fff;
		mix-blend-mode: difference; /* stays visible on light and dark areas */
	}

	.arc {
		position: absolute;
		left: 3px;
		bottom: calc(100% + 10px);
		width: 60px;
		height: 150px;
		max-width: none;
		opacity: 0.35;
	}

	a {
		position: relative;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: currentColor;
		opacity: 0.28;
		transition:
			opacity 0.5s var(--ease),
			transform 0.5s var(--ease);
	}

	a::before {
		/* larger, invisible tap target */
		content: '';
		position: absolute;
		inset: -8px;
	}

	a:hover {
		opacity: 0.7;
	}

	a.active {
		opacity: 1;
		transform: scale(1.25);
	}

	.label {
		position: absolute;
		left: 22px;
		top: 50%;
		transform: translate(-6px, -50%);
		font-size: 0.66rem;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		white-space: nowrap;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 0.4s var(--ease),
			transform 0.4s var(--ease);
	}

	a:hover .label {
		opacity: 1;
		transform: translate(0, -50%);
	}

	@media (max-width: 1100px) {
		.dots {
			display: none;
		}
	}
</style>
