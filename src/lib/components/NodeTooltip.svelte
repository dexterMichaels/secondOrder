<script lang="ts">
	import type { GraphNode } from '$lib/graph';

	interface Props {
		node: GraphNode;
		x: number;
		y: number;
	}

	let { node, x, y }: Props = $props();

	let offsetX = $derived(x + 16);
	let offsetY = $derived(y - 10);
</script>

<div
	class="fixed z-50 pointer-events-none"
	style="left: {offsetX}px; top: {offsetY}px;"
>
	<div class="bg-gray-900/90 backdrop-blur-sm rounded-lg border border-white/10 shadow-xl
				px-3 py-2 text-sm whitespace-nowrap">
		<div class="text-white font-medium">{node.name}</div>
		<div class="text-white/40 text-xs mt-0.5">
			{node.inDegree} in &middot; {node.outDegree} out
		</div>
	</div>
</div>
