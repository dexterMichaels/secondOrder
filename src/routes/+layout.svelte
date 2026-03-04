<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>secondOrder — GitHub Repo Knowledge Graph</title>
	<meta name="description" content="Paste a GitHub repo URL, get an interactive knowledge graph of file-to-file links" />
</svelte:head>

{@render children()}
