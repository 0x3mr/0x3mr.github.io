<script>
	import { page } from '$app/state';
</script>

<nav aria-label="Main">
	<a href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}>site</a>
	<a href="/now" aria-current={page.url.pathname === '/now' ? 'page' : undefined}>now</a>
</nav>

<style>
	nav {
		position: relative;
		z-index: 1;
		display: flex;
		justify-self: center;
		margin-top: max(env(safe-area-inset-top), clamp(12px, 3vh, 28px));
		padding-inline: 0.5rem;
		background: rgb(255 255 255 / 16%);
		backdrop-filter: blur(10px);
		border-radius: 1rem;
		font: 13px/1 ui-monospace, 'Liberation Mono', monospace;
	}

	a {
		padding: 0.85rem 1rem;
		color: #3e4141;
		text-decoration: none;
	}

	a:hover,
	a[aria-current] {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
