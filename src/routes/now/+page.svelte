<script>
	import FloatingNav from '$lib/components/FloatingNav.svelte';
</script>

<svelte:head>
	<title>now — amr</title>
	<meta name="theme-color" content="#96aab0" />
</svelte:head>

<main>
	<FloatingNav />
	<div class="note">
		<div class="scene">
			<img src="/awake.png" alt="A black cat watching a butterfly" width="132" height="132" />
		</div>
		<p>taking life a little slower.</p>
		<p>i still build things for the fun of it.</p>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
	}

	main {
		position: relative;
		isolation: isolate;
		min-height: 100dvh;
		display: grid;
		grid-template-rows: auto 1fr;
		place-items: center;
		background: linear-gradient(#96aab0, #b1bcba 55%, #cfbeaa);
	}

	main::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: url('/valley.webp') center bottom / cover;
		filter: saturate(0.3);
		opacity: 0.3;
		mask-image: linear-gradient(transparent 54%, black 100%);
	}

	.note {
		box-sizing: border-box;
		width: fit-content;
		max-width: 100%;
		padding: 1rem 0.75rem 2rem 2rem;
		color: #2c3335;
		text-align: left;
		font: 14px/1.6 ui-monospace, 'Liberation Mono', monospace;
	}

	.scene {
		position: relative;
		width: clamp(72px, 30dvh, 132px);
		margin: 0 auto clamp(0.75rem, 3dvh, 1.5rem);
		/* The cat's curled tail extends further left than its body. */
		transform: translateX(-11%);
		mix-blend-mode: multiply;
	}

	/* Separate the butterfly from the cat using the same pixel artwork. */
	img {
		display: block;
		width: 100%;
		height: auto;
		clip-path: polygon(0 0, 77% 0, 77% 18%, 100% 18%, 100% 100%, 0 100%);
	}

	.scene::after {
		content: '';
		position: absolute;
		inset: 0;
		background: url('/awake.png') center / contain;
		clip-path: inset(9% 11% 82% 77%);
		transform-origin: 83% 14%;
	}

	@media (prefers-reduced-motion: no-preference) {
		.scene::after {
			animation: drift 12s ease-in-out infinite, flutter 6s steps(3) infinite;
		}

		@keyframes drift {
			0%, 100% { translate: 0 0; }
			18% { translate: 4% -6%; }
			36% { translate: -4% -9%; }
			52%, 65% { translate: -10% -3%; }
			80% { translate: -2% -7%; }
			90% { translate: 6% -3%; }
		}

		@keyframes flutter {
			0%, 12%, 24%, 36%, 48%, 60%, 100% { scale: 1 1; }
			6%, 18%, 30%, 42%, 54% { scale: 0.45 1; }
		}
	}

	p {
		margin: 0;
		text-wrap: pretty;
	}

	p + p {
		margin-top: 1lh;
	}
</style>
