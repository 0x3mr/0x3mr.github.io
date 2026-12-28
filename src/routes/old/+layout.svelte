<script>
	import favicon from '$lib/assets/favicon.svg';
	import '$lib/styles/app.css';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import BackgroundScene from '$lib/components/BackgroundScene.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<BackgroundScene />
<SiteNav />

<main>
	{@render children()}
</main>

<style>
	main {
		/* Full-width sections share the available space, excluding the scrollbar. */
		display: grid;
		grid-template-columns:
			minmax(var(--space-2), 1fr)
			minmax(0, calc(var(--content-width) - 2 * var(--space-2)))
			minmax(var(--space-2), 1fr);
		padding-bottom: var(--space-5);
		overflow-wrap: anywhere;
	}

	main > :global(*) {
		grid-column: 2;
		min-width: 0;
	}

	main > :global(.hero) {
		grid-column: 1 / -1;
	}

	main > :global(:is(.work, .notable, .feels)) {
		grid-column: 1 / -1;
		width: auto;
		left: auto;
		right: auto;
		margin-inline: 0;
	}

	main :global(.post-list .title[target="_blank"]::after),
	main :global(.index-list a[target="_blank"] .index-title::after) {
		content: "\00a0↗";
		color: var(--accent);
		font: 0.85em var(--font-headline);
	}

	@media (max-width: 480px) {
		main {
			--space-4: 2rem;
			--space-5: 3rem;
		}
	}

	@media (max-width: 320px) {
		:global(.nav-wrap .site-nav a) {
			padding-inline: 3vw;
		}
	}

	@media (max-height: 420px) {
		:global(.nav-wrap) {
			position: relative;
		}
	}
</style>