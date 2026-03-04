<script lang="ts">
	import type { GraphNode, GraphEdge } from '$lib/graph';
	import type { RepoInfo } from '$lib/github';

	interface Props {
		node: GraphNode;
		incoming: GraphEdge[];
		outgoing: GraphEdge[];
		repoInfo: RepoInfo;
		onNodeClick: (nodeId: string) => void;
		onClose: () => void;
	}

	let { node, incoming, outgoing, repoInfo, onNodeClick, onClose }: Props = $props();

	function githubUrl(path: string): string {
		return `https://github.com/${repoInfo.owner}/${repoInfo.repo}/blob/${repoInfo.branch}/${path}`;
	}

	function getTypeBadgeColor(ext: string): string {
		const map: Record<string, string> = {
			'.md': 'bg-purple-500/20 text-purple-300',
			'.ts': 'bg-blue-500/20 text-blue-300',
			'.js': 'bg-amber-500/20 text-amber-300',
			'.svelte': 'bg-orange-500/20 text-orange-300',
			'.json': 'bg-green-500/20 text-green-300',
			'.py': 'bg-blue-400/20 text-blue-300',
			'.css': 'bg-cyan-500/20 text-cyan-300',
		};
		return map[ext.toLowerCase()] || 'bg-gray-500/20 text-gray-300';
	}
</script>

<div class="absolute top-0 right-0 h-full w-80 z-20 pointer-events-auto">
	<div class="h-full bg-white/5 backdrop-blur-xl border-l border-white/10 shadow-2xl
				overflow-y-auto p-5">
		<!-- Header -->
		<div class="flex items-start justify-between mb-4">
			<div class="flex-1 min-w-0">
				<h2 class="text-lg font-semibold text-white truncate">{node.name}</h2>
				<p class="text-xs text-white/40 truncate mt-0.5">{node.path}</p>
			</div>
			<button
				onclick={onClose}
				class="text-white/30 hover:text-white ml-2 p-1 transition-colors"
			>
				&times;
			</button>
		</div>

		<!-- Type badge -->
		<div class="flex gap-2 mb-4">
			<span class="text-xs px-2 py-1 rounded-lg {getTypeBadgeColor(node.extension)}">
				{node.extension || 'no ext'}
			</span>
			<span class="text-xs px-2 py-1 rounded-lg bg-white/5 text-white/50">
				{node.type}
			</span>
		</div>

		<!-- View on GitHub -->
		<a
			href={githubUrl(node.path)}
			target="_blank"
			rel="noopener noreferrer"
			class="block text-sm text-purple-400 hover:text-purple-300 mb-6 transition-colors"
		>
			View on GitHub &rarr;
		</a>

		<!-- Incoming links -->
		<div class="mb-6">
			<h3 class="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
				Incoming ({incoming.length})
			</h3>
			{#if incoming.length === 0}
				<p class="text-xs text-white/20">No incoming links</p>
			{:else}
				<ul class="space-y-1">
					{#each incoming as edge}
						<li>
							<button
								onclick={() => onNodeClick(edge.source)}
								class="text-sm text-white/70 hover:text-white w-full text-left px-2 py-1.5
									   rounded-lg hover:bg-white/5 transition-all truncate block"
							>
								{edge.source.split('/').pop()}
								{#if edge.linkText}
									<span class="text-white/30 text-xs ml-1">"{edge.linkText}"</span>
								{/if}
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>

		<!-- Outgoing links -->
		<div>
			<h3 class="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
				Outgoing ({outgoing.length})
			</h3>
			{#if outgoing.length === 0}
				<p class="text-xs text-white/20">No outgoing links</p>
			{:else}
				<ul class="space-y-1">
					{#each outgoing as edge}
						<li>
							<button
								onclick={() => onNodeClick(edge.target)}
								class="text-sm text-white/70 hover:text-white w-full text-left px-2 py-1.5
									   rounded-lg hover:bg-white/5 transition-all truncate block"
							>
								{edge.target.split('/').pop()}
								{#if edge.linkText}
									<span class="text-white/30 text-xs ml-1">"{edge.linkText}"</span>
								{/if}
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</div>
</div>
