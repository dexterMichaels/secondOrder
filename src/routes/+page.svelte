<script lang="ts">
	import RepoInput from '$lib/components/RepoInput.svelte';
	import GraphCanvas from '$lib/components/GraphCanvas.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import NodeTooltip from '$lib/components/NodeTooltip.svelte';
	import { parseGitHubUrl, fetchRepoData } from '$lib/github';
	import { extractAllLinks } from '$lib/parser';
	import { buildGraph, type GraphData, type GraphNode, type GraphEdge } from '$lib/graph';

	let graphData: GraphData | null = $state(null);
	let loading = $state(false);
	let error: string | null = $state(null);
	let selectedNode: GraphNode | null = $state(null);
	let hoveredNode: GraphNode | null = $state(null);
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let statusMessage = $state('');

	// Derived: edges for selected node
	let selectedNodeEdges = $derived.by(() => {
		if (!selectedNode || !graphData) return { incoming: [] as GraphEdge[], outgoing: [] as GraphEdge[] };
		return {
			incoming: graphData.edges.filter((e) => e.target === selectedNode!.id),
			outgoing: graphData.edges.filter((e) => e.source === selectedNode!.id)
		};
	});

	async function handleSubmit(url: string) {
		loading = true;
		error = null;
		graphData = null;
		selectedNode = null;

		try {
			statusMessage = 'Parsing URL...';
			const info = parseGitHubUrl(url);

			statusMessage = `Fetching file tree for ${info.owner}/${info.repo}...`;
			const { tree, mdPaths, contents } = await fetchRepoData(info);

			statusMessage = `Parsing ${mdPaths.length} Markdown files...`;
			const allLinks = extractAllLinks(contents);

			statusMessage = 'Building graph...';
			graphData = buildGraph(allLinks, tree, info);
			statusMessage = '';

			if (graphData.nodes.length === 0) {
				error = 'No relative links found in this repository.';
			}
		} catch (e: any) {
			error = e.message || 'An error occurred';
			statusMessage = '';
		} finally {
			loading = false;
		}
	}

	function handleNodeClick(node: GraphNode) {
		selectedNode = selectedNode?.id === node.id ? null : node;
	}

	function handleNodeHover(node: GraphNode | null) {
		hoveredNode = node;
	}

	function handleBackgroundClick() {
		selectedNode = null;
	}

	function handleMouseMove(e: MouseEvent) {
		tooltipX = e.clientX;
		tooltipY = e.clientY;
	}

	function handleSidebarNodeClick(nodeId: string) {
		const node = graphData?.nodes.find((n) => n.id === nodeId);
		if (node) selectedNode = node;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="relative w-screen h-screen overflow-hidden bg-gray-950"
	onmousemove={handleMouseMove}
>
	<!-- Subtle gradient background -->
	<div class="absolute inset-0 bg-gradient-to-br from-purple-950/20 via-gray-950 to-blue-950/20"></div>

	<!-- Graph canvas -->
	{#if graphData}
		<GraphCanvas
			data={graphData}
			onNodeClick={handleNodeClick}
			onNodeHover={handleNodeHover}
			onBackgroundClick={handleBackgroundClick}
		/>
	{/if}

	<!-- Input overlay -->
	<div class="absolute top-0 left-0 right-0 z-10 p-4 {graphData ? 'pointer-events-none' : ''}">
		<div class={graphData ? 'pointer-events-auto w-fit' : ''}>
			{#if graphData}
				<!-- Compact mode when graph is showing -->
				<button
					onclick={() => { graphData = null; selectedNode = null; error = null; }}
					class="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70
						   hover:text-white hover:bg-white/10 transition-all duration-200"
				>
					&larr; New repo
				</button>
			{:else}
				<!-- Full input when no graph -->
				<div class="flex items-center justify-center min-h-screen -mt-4">
					<RepoInput {loading} {error} onSubmit={handleSubmit} />
				</div>
			{/if}
		</div>
	</div>

	<!-- Loading status -->
	{#if loading && statusMessage}
		<div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
			<div class="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 px-6 py-3
						text-sm text-white/70 shadow-2xl flex items-center gap-3">
				<span class="inline-block w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></span>
				{statusMessage}
			</div>
		</div>
	{/if}

	<!-- Graph stats -->
	{#if graphData && !loading}
		<div class="absolute bottom-4 left-4 z-10">
			<div class="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 px-4 py-2 text-xs text-white/40">
				{graphData.nodes.length} nodes &middot; {graphData.edges.length} edges &middot; {graphData.info.owner}/{graphData.info.repo}
			</div>
		</div>
	{/if}

	<!-- Sidebar -->
	{#if selectedNode && graphData}
		<Sidebar
			node={selectedNode}
			incoming={selectedNodeEdges.incoming}
			outgoing={selectedNodeEdges.outgoing}
			repoInfo={graphData.info}
			onNodeClick={handleSidebarNodeClick}
			onClose={() => selectedNode = null}
		/>
	{/if}

	<!-- Tooltip -->
	{#if hoveredNode && !selectedNode}
		<NodeTooltip node={hoveredNode} x={tooltipX} y={tooltipY} />
	{/if}
</div>
