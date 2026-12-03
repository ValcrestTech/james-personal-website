<script lang="ts">
	import { onMount } from 'svelte';

	let dark = $state(false);

	onMount(() => {
		dark = document.documentElement.dataset.theme === 'dark';
	});

	function toggle(event: MouseEvent) {
		const next = dark ? 'light' : 'dark';
		const root = document.documentElement;

		const apply = () => {
			root.dataset.theme = next;
			dark = next === 'dark';
			try {
				localStorage.setItem('theme', next);
			} catch {
				// private mode — the choice just won't be remembered
			}
		};

		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce || !('startViewTransition' in document)) return apply();

		// grow the new colours out from the button
		const button = event.currentTarget as HTMLElement;
		const r = button.getBoundingClientRect();
		root.style.setProperty('--vt-x', `${r.left + r.width / 2}px`);
		root.style.setProperty('--vt-y', `${r.top + r.height / 2}px`);
		root.classList.add('vt-theme');
		document
			.startViewTransition(apply)
			.finished.finally(() => root.classList.remove('vt-theme'));
	}
</script>

<button
	class="toggle"
	type="button"
	onclick={toggle}
	aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
	title={dark ? 'Light mode' : 'Dark mode'}
>
	{#if dark}
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<circle cx="12" cy="12" r="4.2" fill="currentColor" />
			<g stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
				<path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
			</g>
		</svg>
	{:else}
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<path
				d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"
				fill="currentColor"
			/>
		</svg>
	{/if}
</button>

<style>
	.toggle {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: var(--chip-strong);
		color: var(--ink);
		transition:
			background-color 0.4s var(--ease),
			transform 0.6s var(--ease);
	}

	.toggle:hover {
		background: var(--line-strong);
		transform: rotate(-18deg);
	}

	@media (max-width: 560px) {
		.toggle {
			width: 42px;
			height: 42px;
		}
	}
</style>
