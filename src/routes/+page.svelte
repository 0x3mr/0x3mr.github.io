<svelte:head>
	<title>amr</title>
	<meta name="theme-color" content="#bcbab4" />
</svelte:head>

<main>
	<div class="status">
		<div class="pause" aria-hidden="true">
			<span></span><span></span><span></span>
		</div>
		<img src="/asleep.png" alt="A sleepy black cat" width="180" height="60" />
		<h1>out of service for a bit.</h1>
	</div>

	<p class="cloud">
		<svg viewBox="0 0 48 24" aria-hidden="true" shape-rendering="crispEdges">
			<path fill="#a09f98" d="M1 15h46v5h-2v2h-4v1H7v-1H3v-2H1z" />
			<path fill="#efeee8" d="M1 18v-5h2v-2h3V8h2V6h5v1h2V4h3V2h3V1h7v1h3v2h2v3h3V6h4v2h2v3h3v2h2v5h-2v2h-4v1H7v-1H3v-2z" />
		</svg>
		hopefully<br />we're back
	</p>
</main>

<style>
	:global(body) {
		margin: 0;
		background: #bcbab4;
	}

	main {
		position: relative;
		height: 100dvh;
		display: grid;
		place-items: center;
		overflow: hidden;
	}

	main::before {
		content: '';
		position: absolute;
		inset: 0;
		background: url('/valley.webp') center / cover;
		filter: saturate(0.18);
		opacity: 0.2;
		mask-image: radial-gradient(ellipse 53% 42% at center, transparent 12%, black 100%);
	}

	.status {
		position: relative;
		text-align: center;
	}

	img {
		display: block;
		margin: auto;
		mix-blend-mode: multiply;
	}

	h1 {
		margin: 1.4rem 0 0;
		font: 14px/1.5 ui-monospace, 'Liberation Mono', monospace;
		color: #373734;
	}

	.cloud {
		isolation: isolate;
		position: absolute;
		right: max(3vw, 12px, env(safe-area-inset-right));
		bottom: max(4vh, 12px, env(safe-area-inset-bottom));
		margin: 0;
		width: 12em;
		aspect-ratio: 2;
		display: grid;
		place-content: center;
		padding-top: 0.65em;
		box-sizing: border-box;
		text-align: center;
		font: clamp(11px, 1vw, 14px)/1.3 ui-monospace, 'Liberation Mono', monospace;
		color: #444440;
	}

	.cloud svg {
		position: absolute;
		inset: 0;
		width: 100%;
		z-index: -1;
	}

	.pause {
		position: absolute;
		bottom: calc(100% + 10px);
		left: calc(50% - 64px);
		display: flex;
		gap: 5px;
	}

	span {
		width: 4px;
		height: 4px;
		background: #535350;
	}

	@media (prefers-reduced-motion: no-preference) {
		span {
			animation: fade 4s ease-in-out infinite;
		}

		span:nth-child(2) {
			animation-delay: 0.4s;
		}

		span:nth-child(3) {
			animation-delay: 0.8s;
		}

		@keyframes fade {
			0%, 100% { opacity: 0.2; }
			50% { opacity: 1; }
		}
	}
</style>
