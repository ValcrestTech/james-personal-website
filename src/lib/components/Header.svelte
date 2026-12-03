<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { profiles, site } from '#lib/content.ts';
	import ThemeToggle from './ThemeToggle.svelte';

	type Link = { href: string; label: string };
	let { active, links }: { active: string; links: Link[] } = $props();

	let scrolled = $state(false);
	let menuOpen = $state(false);
	let navEl: HTMLElement | undefined = $state();
	let barEl: HTMLElement | undefined = $state();
	let pill = $state({ x: 0, w: 0, on: false });
	let pillAnimated = $state(false);

	function measure(id: string) {
		const el = navEl?.querySelector<HTMLElement>(`[data-id="${id}"]`);
		pill = el ? { x: el.offsetLeft, w: el.offsetWidth, on: true } : { ...pill, on: false };
	}

	// slide the soft pill behind whichever section is on screen
	$effect(() => measure(active));

	// the bar changes size when it turns into the glass capsule, so measure again afterwards
	$effect(() => {
		void scrolled;
		const t = setTimeout(() => measure(active), 950);
		return () => clearTimeout(t);
	});

	// stop the page scrolling behind the open mobile menu
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	// the glass catches the light where the pointer is
	function glint(e: PointerEvent) {
		if (!barEl) return;
		const r = barEl.getBoundingClientRect();
		barEl.style.setProperty('--gx', `${e.clientX - r.left}px`);
		barEl.style.setProperty('--gy', `${e.clientY - r.top}px`);
	}

	onMount(() => {
		scrolled = window.scrollY > 40;
		document.fonts?.ready.then(() => measure(active));
		const t = setTimeout(() => (pillAnimated = true), 400);
		return () => clearTimeout(t);
	});
</script>

<svelte:window
	onscroll={() => (scrolled = window.scrollY > 40)}
	onresize={() => measure(active)}
	onkeydown={(e) => {
		if (e.key === 'Escape') menuOpen = false;
	}}
/>

<header class:scrolled class:menu-open={menuOpen}>
	<div class="bar" bind:this={barEl} onpointermove={glint} role="presentation">
		<a
			class="logo"
			href="/"
			aria-label="{site.name}, home"
			onclick={() => (menuOpen = false)}
		>
			<span class="sig">{site.monogram}</span><span class="dot" aria-hidden="true"></span>
		</a>

		<div class="right">
			<nav class="links" bind:this={navEl} aria-label="Main">
				<span
					class="pill"
					class:on={pill.on}
					class:animated={pillAnimated}
					style:transform="translateX({pill.x}px)"
					style:width="{pill.w}px"
					aria-hidden="true"
				></span>
				{#each links as link (link.href)}
					<a
						href={link.href}
						data-id={link.href}
						class:active={active === link.href}
						aria-current={active === link.href ? 'page' : undefined}>{link.label}</a
					>
				{/each}
				<a class="external" href={profiles.brokercheck} target="_blank" rel="noopener noreferrer">
					BrokerCheck<span aria-hidden="true">↗</span>
				</a>
			</nav>

			<ThemeToggle />

			<button
				class="menu-btn"
				type="button"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span></span><span></span>
			</button>
		</div>
	</div>
</header>

{#if menuOpen}
	<div id="mobile-menu" class="sheet" transition:fade={{ duration: 280 }}>
		<nav aria-label="Mobile">
			{#each links as link, i (link.href)}
				<a
					class="rise"
					style="--d: {80 + i * 60}ms"
					href={link.href}
					aria-current={active === link.href ? 'page' : undefined}
					onclick={() => (menuOpen = false)}
				>
					<span class="i">0{i + 1}</span>{link.label}
				</a>
			{/each}
			<a
				class="rise"
				style="--d: {80 + links.length * 60}ms"
				href={profiles.brokercheck}
				target="_blank"
				rel="noopener noreferrer"
			>
				<span class="i">0{links.length + 1}</span>BrokerCheck<span class="ext" aria-hidden="true"
					>↗</span
				>
			</a>
		</nav>
		<a class="sheet-mail" href="mailto:{site.email}">{site.email}</a>
	</div>
{/if}

<style>
	header {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		display: flex;
		justify-content: center;
		pointer-events: none;
	}

	/* ---- the bar: open and flat at the top, a floating liquid-glass capsule once you scroll ---- */
	.bar {
		--gx: 30%;
		--gy: 0px;
		pointer-events: auto;
		position: relative;
		isolation: isolate;
		width: 100%;
		max-width: 100%;
		margin-top: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 22px var(--gutter);
		border-radius: 0;
		-webkit-backdrop-filter: blur(0px) saturate(1);
		backdrop-filter: blur(0px) saturate(1);
		transition:
			max-width 0.9s var(--ease),
			margin 0.9s var(--ease),
			padding 0.9s var(--ease),
			border-radius 0.9s var(--ease),
			-webkit-backdrop-filter 0.6s var(--ease),
			backdrop-filter 0.6s var(--ease);
	}

	/* tint, inner light and shadow of the glass */
	.bar::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		background:
			radial-gradient(160px 70px at var(--gx) var(--gy), var(--glass-glint), transparent 70%),
			linear-gradient(135deg, var(--glass-1), var(--glass-2));
		box-shadow: var(--glass-inner), var(--glass-shadow);
		opacity: 0;
		transition: opacity 0.6s var(--ease);
	}

	/* bright rim of the glass, strongest on the top-left and bottom-right edges */
	.bar::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		padding: 1px;
		background: linear-gradient(
			135deg,
			var(--glass-edge),
			var(--glass-edge-soft) 32%,
			var(--glass-edge-soft) 68%,
			var(--glass-edge)
		);
		-webkit-mask:
			linear-gradient(#000 0 0) content-box,
			linear-gradient(#000 0 0);
		-webkit-mask-composite: xor;
		mask:
			linear-gradient(#000 0 0) content-box,
			linear-gradient(#000 0 0);
		mask-composite: exclude;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.6s var(--ease);
	}

	header.scrolled .bar {
		max-width: min(940px, calc(100% - 24px));
		margin-top: 14px;
		padding: 7px 8px 7px 24px;
		border-radius: 999px;
		-webkit-backdrop-filter: blur(22px) saturate(1.9);
		backdrop-filter: blur(22px) saturate(1.9);
	}

	header.scrolled .bar::before,
	header.scrolled .bar::after {
		opacity: 1;
	}

	/* ---- signature logo: light while it sits on the dark corner shape ---- */
	.logo {
		display: flex;
		align-items: flex-end;
		gap: 2px;
		color: var(--on-wave);
		transform-origin: left center;
		transition:
			color 0.6s var(--ease),
			transform 0.9s var(--ease);
	}

	header.scrolled .logo,
	header.menu-open .logo {
		color: var(--ink);
	}

	header.scrolled .logo {
		transform: scale(0.82);
	}

	.sig {
		font-family: var(--serif);
		font-style: italic;
		font-size: 2.5rem;
		line-height: 1;
		letter-spacing: -0.03em;
		padding: 0 0.08em 0 0.04em;
	}

	.dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
		margin-bottom: 8px;
	}

	.right {
		display: flex;
		align-items: center;
		gap: clamp(16px, 4vw, 56px);
		transition: gap 0.9s var(--ease);
	}

	header.scrolled .right {
		gap: 10px;
	}

	/* ---- desktop links ---- */
	.links {
		position: relative;
		display: flex;
		gap: 2px;
	}

	.links a {
		position: relative;
		z-index: 1;
		padding: 10px 22px;
		border-radius: 999px;
		font-size: 0.92rem;
		color: var(--ink-2);
		transition:
			color 0.3s var(--ease),
			padding 0.9s var(--ease);
	}

	header.scrolled .links a {
		padding: 9px 18px;
	}

	.links a:hover,
	.links a.active {
		color: var(--ink);
	}

	.links .external span {
		display: inline-block;
		margin-left: 4px;
		font-size: 0.8em;
		opacity: 0.6;
		transition: transform 0.4s var(--ease);
	}

	.links .external:hover span {
		transform: translate(2px, -2px);
	}

	.pill {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		border-radius: 999px;
		background: var(--chip-strong);
		opacity: 0;
		transition:
			opacity 0.4s var(--ease),
			background-color 0.6s var(--ease),
			box-shadow 0.6s var(--ease);
	}

	header.scrolled .pill {
		background: var(--glass-pill);
		box-shadow: var(--glass-pill-edge);
	}

	.pill.on {
		opacity: 1;
	}

	.pill.animated {
		transition:
			opacity 0.4s var(--ease),
			background-color 0.6s var(--ease),
			box-shadow 0.6s var(--ease),
			transform 0.7s var(--ease),
			width 0.7s var(--ease);
	}

	/* the round buttons become little glass beads inside the capsule */
	header.scrolled .right :global(.toggle),
	header.scrolled .menu-btn {
		width: 42px;
		height: 42px;
		background: var(--glass-pill);
		box-shadow: var(--glass-pill-edge);
	}

	/* ---- mobile menu ---- */
	.menu-btn {
		display: none;
		width: 42px;
		height: 42px;
		border-radius: 50%;
		background: var(--chip-strong);
		position: relative;
		transition:
			background-color 0.6s var(--ease),
			box-shadow 0.6s var(--ease);
	}

	.menu-btn span {
		position: absolute;
		left: 13px;
		right: 13px;
		height: 1.5px;
		background: var(--ink);
		border-radius: 2px;
		transition: transform 0.5s var(--ease);
	}

	.menu-btn span:first-child {
		transform: translateY(-3.5px);
	}

	.menu-btn span:last-child {
		transform: translateY(3.5px);
	}

	.menu-btn[aria-expanded='true'] span:first-child {
		transform: rotate(45deg);
	}

	.menu-btn[aria-expanded='true'] span:last-child {
		transform: rotate(-45deg);
	}

	.sheet {
		position: fixed;
		inset: 0;
		z-index: 45;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 120px var(--gutter) 40px;
	}

	.sheet nav {
		display: flex;
		flex-direction: column;
	}

	.sheet nav a {
		display: flex;
		align-items: baseline;
		gap: 18px;
		padding: 14px 0;
		border-bottom: 1px solid var(--line);
		font-family: var(--serif);
		font-size: clamp(2.4rem, 11vw, 3.4rem);
		line-height: 1.1;
	}

	.sheet .i {
		font-family: var(--sans);
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		color: var(--muted);
	}

	.sheet .ext {
		font-size: 0.5em;
		opacity: 0.6;
	}

	.sheet nav a[aria-current='page'] {
		font-style: italic;
	}

	.sheet-mail {
		font-size: 0.95rem;
		color: var(--ink-2);
	}

	@media (max-width: 960px) {
		.links {
			display: none;
		}

		.menu-btn {
			display: block;
		}

		.right,
		header.scrolled .right {
			gap: 8px;
		}

		header.scrolled .bar {
			padding: 6px 6px 6px 18px;
		}
	}

	@media (max-width: 560px) {
		.bar {
			padding-block: 16px;
		}

		.sig {
			font-size: 2.2rem;
		}

		.dot {
			width: 5px;
			height: 5px;
			margin-bottom: 7px;
		}
	}
</style>
