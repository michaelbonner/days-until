<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	import { jsonLdScript, websiteId } from '#lib/structuredData.ts';

	const isNotFound = page.status === 404;
	const title = `${isNotFound ? 'Page Not Found' : `Error ${page.status}`} | Days Until`;
	const structuredDataScript = jsonLdScript({
		'@type': 'WebPage',
		name: title,
		inLanguage: 'en',
		isPartOf: { '@id': websiteId }
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="robots" content="noindex" />
	<!-- JSON-LD contains only the fixed error title, with HTML characters escaped. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html structuredDataScript}
</svelte:head>

<div class="site-shell">
	<header class="site-header">
		<a href={resolve('/')} class="wordmark" aria-label="Days Until home">
			<span class="brand-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span>days until<span
				class="brand-dot"
			>
				.
			</span>
		</a>
	</header>
	<main>
		<section class="countdown" aria-labelledby="error-title">
			<div class="countdown-main error-main">
				<p class="error-eyebrow"><span class="status-dot"></span>ERROR {page.status}</p>
				<p class="count-number" aria-hidden="true">
					{page.status}<span class="number-dot">.</span>
				</p>
				<p class="error-caption">
					{isNotFound ? 'This date isn’t on our calendar.' : 'Our calendar hit a snag.'}
				</p>
			</div>
			<div class="countdown-controls">
				<h1 id="error-title" class="error-title">
					{#if isNotFound}
						Page not found
					{:else if page.status === 500}
						Something went wrong
					{:else}
						An error occurred
					{/if}
				</h1>
				<p class="error-message">
					{#if isNotFound}
						The page you’re looking for doesn’t exist or may have moved.
					{:else if page.error?.message}
						{page.error.message}
					{:else}
						We ran into an unexpected problem. Please try again in a moment.
					{/if}
				</p>
				<a class="share-button" href={resolve('/')}>
					Back to today’s countdown<span aria-hidden="true">→</span>
				</a>
				<button class="error-back" type="button" onclick={() => history.back()}>Go back</button>
			</div>
		</section>
	</main>
	<footer>
		<span>By <a href="https://michaelbonner.dev">Michael Bonner</a></span>
	</footer>
</div>

<style>
	.error-main {
		padding-bottom: 36px;
	}
	.error-eyebrow {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1.9px;
		color: #5c6350;
	}
	.error-caption {
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 24px;
		letter-spacing: -0.6px;
		color: #4f5a40;
	}
	.error-title {
		font-size: 30px;
		letter-spacing: -0.8px;
		margin: 0 0 10px;
	}
	.error-message {
		color: #5f6354;
		font-size: 14px;
		line-height: 1.6;
		margin-bottom: 28px;
		overflow-wrap: anywhere;
	}
	.share-button {
		text-decoration: none;
	}
	.error-back {
		margin-top: 12px;
		padding: 12px 14px;
		border: 1px solid #d9dccf;
		border-radius: 6px;
		background: transparent;
		color: #333a2a;
		font-size: 12px;
		transition: background 0.2s;
	}
	.error-back:hover {
		background: #f2f3ec;
	}
	footer {
		color: #686c5c;
		font-size: 12px;
	}
	/* Needed so dark overrides match the specificity of this component's scoped light rules. */
	@media (prefers-color-scheme: dark) {
		.error-eyebrow,
		footer {
			color: #98a08f;
		}
		.error-caption,
		.error-message {
			color: #b7beb0;
		}
		.error-back {
			border-color: rgba(255, 255, 255, 0.16);
			color: #f3f4ef;
		}
		.error-back:hover {
			background: rgba(255, 255, 255, 0.06);
		}
	}
</style>
