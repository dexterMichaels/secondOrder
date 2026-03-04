/**
 * Build graph data (nodes + edges) from parsed links.
 */

import type { ExtractedLink } from './parser';
import type { TreeEntry, RepoInfo } from './github';

export interface GraphNode {
	id: string;
	path: string;
	name: string;
	extension: string;
	type: 'source' | 'target' | 'both';
	inDegree: number;
	outDegree: number;
	color: string;
	size: number;
}

export interface GraphEdge {
	source: string;
	target: string;
	linkText: string;
	linkType: string;
	sourceLine: number;
}

export interface GraphData {
	nodes: GraphNode[];
	edges: GraphEdge[];
	info: RepoInfo;
}

/** File extension → color mapping. */
const EXTENSION_COLORS: Record<string, string> = {
	'.md': '#7c3aed',    // purple
	'.ts': '#2563eb',    // blue
	'.js': '#f59e0b',    // amber
	'.svelte': '#ff3e00', // svelte orange
	'.json': '#059669',  // green
	'.yml': '#dc2626',   // red
	'.yaml': '#dc2626',  // red
	'.py': '#3b82f6',    // light blue
	'.sql': '#8b5cf6',   // violet
	'.css': '#06b6d4',   // cyan
	'.html': '#ea580c',  // orange
	'.png': '#84cc16',   // lime
	'.jpg': '#84cc16',   // lime
	'.svg': '#84cc16',   // lime
	'.gif': '#84cc16',   // lime
};

const DEFAULT_COLOR = '#6b7280'; // gray

function getExtension(path: string): string {
	const dot = path.lastIndexOf('.');
	return dot >= 0 ? path.substring(dot) : '';
}

function getFileName(path: string): string {
	const slash = path.lastIndexOf('/');
	return slash >= 0 ? path.substring(slash + 1) : path;
}

function getColor(ext: string): string {
	return EXTENSION_COLORS[ext.toLowerCase()] || DEFAULT_COLOR;
}

/**
 * Build the graph from extracted links and the full file tree.
 * Only includes nodes that participate in at least one link.
 */
export function buildGraph(
	allLinks: Map<string, ExtractedLink[]>,
	tree: TreeEntry[],
	info: RepoInfo
): GraphData {
	const treePaths = new Set(tree.map((e) => e.path));
	const nodeMap = new Map<string, { inDegree: number; outDegree: number; isSource: boolean; isTarget: boolean }>();
	const edges: GraphEdge[] = [];

	// Process all links
	for (const [sourcePath, links] of allLinks) {
		// Ensure source node exists
		if (!nodeMap.has(sourcePath)) {
			nodeMap.set(sourcePath, { inDegree: 0, outDegree: 0, isSource: false, isTarget: false });
		}
		const sourceEntry = nodeMap.get(sourcePath)!;
		sourceEntry.isSource = true;

		for (const link of links) {
			// Only include edges where the target exists in the tree (or is another markdown source)
			const targetExists = treePaths.has(link.target) || allLinks.has(link.target);

			if (targetExists) {
				// Ensure target node exists
				if (!nodeMap.has(link.target)) {
					nodeMap.set(link.target, { inDegree: 0, outDegree: 0, isSource: false, isTarget: false });
				}
				const targetEntry = nodeMap.get(link.target)!;
				targetEntry.isTarget = true;
				targetEntry.inDegree++;
				sourceEntry.outDegree++;

				edges.push({
					source: sourcePath,
					target: link.target,
					linkText: link.text,
					linkType: link.type,
					sourceLine: link.line
				});
			}
		}
	}

	// Build node array
	const nodes: GraphNode[] = [];
	for (const [path, data] of nodeMap) {
		const ext = getExtension(path);
		const totalDegree = data.inDegree + data.outDegree;
		nodes.push({
			id: path,
			path,
			name: getFileName(path),
			extension: ext,
			type: data.isSource && data.isTarget ? 'both' : data.isSource ? 'source' : 'target',
			inDegree: data.inDegree,
			outDegree: data.outDegree,
			color: getColor(ext),
			size: Math.max(4, Math.min(20, 4 + totalDegree * 2))
		});
	}

	return { nodes, edges, info };
}
