<script>
	import '../styles/tailwind.css';
	import { jsonLdScript, website } from '#lib/structuredData.ts';
	let { children } = $props();
</script>

<svelte:head>
	<!-- JSON-LD contains only fixed site metadata, with HTML characters escaped. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdScript(website)}
</svelte:head>

{@render children?.()}
