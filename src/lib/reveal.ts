import type { Action } from 'svelte/action';

/**
 * Fades an element up the first time it scrolls into view.
 * Use together with class="reveal":  <div class="reveal" use:reveal={120}>
 * The number is an optional delay in milliseconds.
 */
export const reveal: Action<HTMLElement, number | undefined> = (node, delay = 0) => {
	node.style.setProperty('--d', `${delay}ms`);

	const io = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('in');
				io.disconnect();
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
	);
	io.observe(node);

	return {
		destroy: () => io.disconnect()
	};
};
