/**
 * Markdown link extraction using remark AST parsing.
 * Extracts all relative links from Markdown content.
 */

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { visit } from 'unist-util-visit';
import type { Root, Link, Image, Definition, Html } from 'mdast';

export interface ExtractedLink {
	/** Resolved target path (relative to repo root) */
	target: string;
	/** Display text of the link */
	text: string;
	/** Link type: standard, reference, image, or html */
	type: 'standard' | 'reference' | 'image' | 'html';
	/** Line number in the source file */
	line: number;
}

const parser = unified().use(remarkParse);

/** Check if a URL is relative (not absolute, protocol-relative, anchor-only, or data URI). */
function isRelativeUrl(url: string): boolean {
	if (!url || url.startsWith('#')) return false;
	if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return false; // absolute with protocol
	if (url.startsWith('//')) return false; // protocol-relative
	if (url.startsWith('data:')) return false; // data URI
	return true;
}

/** Normalize a path using posix-style resolution. */
function normalizePath(path: string): string {
	// Strip fragment
	const hashIndex = path.indexOf('#');
	const clean = hashIndex >= 0 ? path.substring(0, hashIndex) : path;
	// Strip query string
	const queryIndex = clean.indexOf('?');
	const noQuery = queryIndex >= 0 ? clean.substring(0, queryIndex) : clean;

	// Normalize . and .. segments
	const parts = noQuery.split('/');
	const resolved: string[] = [];
	for (const part of parts) {
		if (part === '.' || part === '') continue;
		if (part === '..') {
			resolved.pop();
		} else {
			resolved.push(part);
		}
	}
	return resolved.join('/');
}

/** Resolve a relative URL against a source file's directory. */
function resolvePath(sourceFile: string, relativeUrl: string): string {
	const dir = sourceFile.includes('/') ? sourceFile.substring(0, sourceFile.lastIndexOf('/')) : '';
	const combined = dir ? `${dir}/${relativeUrl}` : relativeUrl;
	return normalizePath(combined);
}

/** Extract href values from inline HTML anchor tags. */
function extractHtmlHrefs(html: string): string[] {
	const matches: string[] = [];
	const regex = /<a\s+[^>]*href\s*=\s*['"]([^'"]+)['"]/gi;
	let match;
	while ((match = regex.exec(html)) !== null) {
		matches.push(match[1]);
	}
	return matches;
}

/**
 * Extract all relative links from a Markdown file.
 * @param content - Raw Markdown content
 * @param filePath - Path of the source file (relative to repo root)
 */
export function extractLinks(content: string, filePath: string): ExtractedLink[] {
	const tree = parser.parse(content) as Root;
	const links: ExtractedLink[] = [];
	const definitions = new Map<string, string>();

	// First pass: collect all reference definitions
	visit(tree, 'definition', (node: Definition) => {
		definitions.set(node.identifier.toLowerCase(), node.url);
	});

	// Standard links: [text](url)
	visit(tree, 'link', (node: Link) => {
		if (isRelativeUrl(node.url)) {
			const target = resolvePath(filePath, node.url);
			if (target) {
				links.push({
					target,
					text: extractTextFromChildren(node),
					type: 'standard',
					line: node.position?.start.line ?? 0
				});
			}
		}
	});

	// Image links: ![alt](url)
	visit(tree, 'image', (node: Image) => {
		if (isRelativeUrl(node.url)) {
			const target = resolvePath(filePath, node.url);
			if (target) {
				links.push({
					target,
					text: node.alt || '',
					type: 'image',
					line: node.position?.start.line ?? 0
				});
			}
		}
	});

	// Reference-style links: [text][ref] resolved via definitions
	visit(tree, 'linkReference', (node) => {
		const refNode = node as { identifier: string; position?: { start: { line: number } }; children?: Array<{ value?: string }> };
		const url = definitions.get(refNode.identifier.toLowerCase());
		if (url && isRelativeUrl(url)) {
			const target = resolvePath(filePath, url);
			if (target) {
				links.push({
					target,
					text: refNode.children?.[0]?.value ?? refNode.identifier,
					type: 'reference',
					line: refNode.position?.start.line ?? 0
				});
			}
		}
	});

	// HTML anchor tags: <a href="...">
	visit(tree, 'html', (node: Html) => {
		const hrefs = extractHtmlHrefs(node.value);
		for (const href of hrefs) {
			if (isRelativeUrl(href)) {
				const target = resolvePath(filePath, href);
				if (target) {
					links.push({
						target,
						text: '',
						type: 'html',
						line: node.position?.start.line ?? 0
					});
				}
			}
		}
	});

	return links;
}

/** Extract plain text from a link node's children. */
function extractTextFromChildren(node: Link): string {
	const texts: string[] = [];
	visit(node, 'text', (textNode: { value: string }) => {
		texts.push(textNode.value);
	});
	return texts.join('');
}

/**
 * Extract links from all files in a content map.
 * Returns a map of source file → extracted links.
 */
export function extractAllLinks(
	contents: Map<string, string>
): Map<string, ExtractedLink[]> {
	const result = new Map<string, ExtractedLink[]>();
	for (const [path, content] of contents) {
		const links = extractLinks(content, path);
		if (links.length > 0) {
			result.set(path, links);
		}
	}
	return result;
}
