<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import type { GraphData, GraphNode, GraphEdge } from '$lib/graph';

	interface Props {
		data: GraphData | null;
		onNodeClick?: (node: GraphNode) => void;
		onNodeHover?: (node: GraphNode | null, event?: MouseEvent) => void;
		onBackgroundClick?: () => void;
	}

	let { data, onNodeClick, onNodeHover, onBackgroundClick }: Props = $props();

	let container: HTMLDivElement;
	let graph: any = null;

	function drawNode(node: any, ctx: CanvasRenderingContext2D, globalScale: number) {
		const label = node.name;
		const fontSize = Math.max(10, 12 / globalScale);
		ctx.font = `${fontSize}px Inter, system-ui, sans-serif`;
		const textWidth = ctx.measureText(label).width;
		const padding = 6 / globalScale;
		const boxWidth = textWidth + padding * 2;
		const boxHeight = fontSize + padding * 2;
		const radius = 6 / globalScale;

		// Glow
		ctx.save();
		ctx.shadowColor = node.color;
		ctx.shadowBlur = 12 / globalScale;

		// Background with gradient
		const gradient = ctx.createRadialGradient(
			node.x, node.y, 0,
			node.x, node.y, Math.max(boxWidth, boxHeight)
		);
		gradient.addColorStop(0, node.color + 'dd');
		gradient.addColorStop(1, node.color + '88');

		ctx.fillStyle = gradient;
		ctx.beginPath();
		ctx.roundRect(
			node.x - boxWidth / 2,
			node.y - boxHeight / 2,
			boxWidth,
			boxHeight,
			radius
		);
		ctx.fill();
		ctx.restore();

		// Border
		ctx.strokeStyle = node.color;
		ctx.lineWidth = 1 / globalScale;
		ctx.globalAlpha = 0.4;
		ctx.beginPath();
		ctx.roundRect(
			node.x - boxWidth / 2,
			node.y - boxHeight / 2,
			boxWidth,
			boxHeight,
			radius
		);
		ctx.stroke();
		ctx.globalAlpha = 1;

		// Label
		ctx.fillStyle = '#ffffff';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(label, node.x, node.y);

		// Store bounding box for hit detection
		node.__bWidth = boxWidth;
		node.__bHeight = boxHeight;
	}

	function nodePointerAreaPaint(node: any, color: string, ctx: CanvasRenderingContext2D) {
		const w = node.__bWidth || 40;
		const h = node.__bHeight || 20;
		ctx.fillStyle = color;
		ctx.fillRect(node.x - w / 2, node.y - h / 2, w, h);
	}

	async function initGraph() {
		if (!container || !data) return;

		const ForceGraph = (await import('force-graph')).default;

		// Prepare data with mutable copies (force-graph mutates node positions)
		const graphData = {
			nodes: data.nodes.map((n) => ({ ...n })),
			links: data.edges.map((e) => ({
				source: e.source,
				target: e.target,
				linkText: e.linkText,
				linkType: e.linkType
			}))
		};

		if (graph) graph._destructor?.();

		graph = ForceGraph()(container)
			.graphData(graphData)
			.nodeId('id')
			.nodeCanvasObject(drawNode)
			.nodePointerAreaPaint(nodePointerAreaPaint)
			.linkColor(() => 'rgba(255, 255, 255, 0.08)')
			.linkWidth(1)
			.linkCurvature(0.15)
			.linkDirectionalArrowLength(4)
			.linkDirectionalArrowColor(() => 'rgba(255, 255, 255, 0.2)')
			.backgroundColor('transparent')
			.onNodeClick((node: any) => {
				onNodeClick?.(node as GraphNode);
			})
			.onNodeHover((node: any, prevNode: any) => {
				container.style.cursor = node ? 'pointer' : 'default';
				onNodeHover?.(node as GraphNode | null);
			})
			.onBackgroundClick(() => {
				onBackgroundClick?.();
			})
			.warmupTicks(50)
			.cooldownTime(3000)
			.d3AlphaDecay(0.02)
			.d3VelocityDecay(0.3);

		// Zoom to fit after layout stabilizes
		setTimeout(() => {
			graph?.zoomToFit(400, 60);
		}, 1500);
	}

	$effect(() => {
		if (data && container) {
			initGraph();
		}
	});

	onMount(() => {
		const resizeObserver = new ResizeObserver(() => {
			if (graph && container) {
				graph.width(container.clientWidth);
				graph.height(container.clientHeight);
			}
		});
		if (container) resizeObserver.observe(container);
		return () => resizeObserver.disconnect();
	});

	onDestroy(() => {
		graph?._destructor?.();
	});
</script>

<div
	bind:this={container}
	class="absolute inset-0 w-full h-full"
></div>
