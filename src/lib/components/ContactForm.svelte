<script lang="ts">
	/**
	 * Contact form. On Netlify, submissions are collected by Netlify Forms and emailed to
	 * James (set the email notification to jbakhit@entoro.com in the Netlify dashboard).
	 * If sending fails, the visitor is shown James's email address instead.
	 */
	import { contact, site } from '#lib/content.ts';

	let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');

	// Netlify's spam trap; spread in because it isn't a standard HTML attribute
	const netlifyAttrs = { 'data-netlify': 'true', 'netlify-honeypot': 'bot-field' };

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		status = 'sending';
		try {
			const fields = [...new FormData(form)].map(([k, v]) => [k, String(v)]);
			const res = await fetch('/', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams(fields).toString()
			});
			if (!res.ok) throw new Error(`Form returned ${res.status}`);
			status = 'sent';
			form.reset();
		} catch {
			status = 'error';
		}
	}
</script>

<form
	class="form"
	name="contact"
	method="POST"
	action="/contact/thanks"
	{...netlifyAttrs}
	onsubmit={submit}
>
	<input type="hidden" name="form-name" value="contact" />
	<p class="trap" aria-hidden="true">
		<label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
	</p>

	<div class="row">
		<label class="field">
			<span>Name</span>
			<input name="name" type="text" autocomplete="name" required />
		</label>
		<label class="field">
			<span>Email</span>
			<input name="email" type="email" autocomplete="email" required />
		</label>
	</div>

	<div class="row">
		<label class="field">
			<span>Company <em>(optional)</em></span>
			<input name="company" type="text" autocomplete="organization" />
		</label>
		<label class="field">
			<span>Phone <em>(optional)</em></span>
			<input name="phone" type="tel" autocomplete="tel" />
		</label>
	</div>

	<label class="field">
		<span>Message</span>
		<textarea name="message" rows="6" required></textarea>
	</label>

	<p class="note">{contact.formNote}</p>

	<div class="actions">
		<button class="btn" type="submit" disabled={status === 'sending'}>
			{status === 'sending' ? 'Sending…' : 'Send message'}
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
		</button>

		<p class="status" role="status" aria-live="polite">
			{#if status === 'sent'}
				Thank you — your message is on its way to James.
			{:else if status === 'error'}
				That didn't send. Please email
				<a href="mailto:{site.email}">{site.email}</a> instead.
			{/if}
		</p>
	</div>
</form>

<style>
	.form {
		display: grid;
		gap: 22px;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 22px;
	}

	.field {
		display: grid;
		gap: 10px;
	}

	.field span {
		font-size: 0.7rem;
		font-weight: 500;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.field em {
		font-style: normal;
		letter-spacing: 0.1em;
		text-transform: none;
		opacity: 0.8;
	}

	input,
	textarea {
		width: 100%;
		padding: 14px 18px;
		border: 1px solid var(--line-strong);
		border-radius: 16px;
		background: var(--chip);
		color: var(--ink);
		font: inherit;
		font-size: 1rem;
		transition:
			border-color 0.3s var(--ease),
			background-color 0.3s var(--ease),
			box-shadow 0.3s var(--ease);
	}

	textarea {
		resize: vertical;
		min-height: 150px;
		line-height: 1.6;
	}

	input:focus,
	textarea:focus {
		outline: none;
		border-color: var(--ink);
		background: transparent;
		box-shadow: 0 0 0 4px var(--chip-strong);
	}

	.trap {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.note {
		font-size: 0.82rem;
		line-height: 1.6;
		color: var(--muted);
		max-width: 60ch;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 18px 24px;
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
		transition:
			transform 0.5s var(--ease),
			box-shadow 0.5s var(--ease),
			opacity 0.3s;
	}

	.btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 14px 30px -14px rgb(0 0 0 / 0.5);
	}

	.btn:disabled {
		opacity: 0.6;
		cursor: progress;
	}

	.status {
		font-size: 0.92rem;
		color: var(--ink-2);
	}

	.status a {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	@media (max-width: 560px) {
		.row {
			grid-template-columns: 1fr;
		}
	}
</style>
