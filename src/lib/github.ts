/**
 * GitHub API client — fetches repo file tree and raw file content.
 */

export interface TreeEntry {
	path: string;
	type: 'blob' | 'tree';
	size?: number;
}

export interface RepoInfo {
	owner: string;
	repo: string;
	branch: string;
}

/** Parse a GitHub URL into owner, repo, and optional branch. */
export function parseGitHubUrl(url: string): RepoInfo {
	const cleaned = url.replace(/\/+$/, '');
	const match = cleaned.match(
		/github\.com\/([^/]+)\/([^/]+?)(?:\/tree\/([^/]+))?(?:\/.*)?$/
	);
	if (!match) throw new Error('Invalid GitHub URL');
	return {
		owner: match[1],
		repo: match[2].replace(/\.git$/, ''),
		branch: match[3] || '' // empty = auto-detect
	};
}

/** Get the default branch for a repo via the GitHub API. */
async function getDefaultBranch(owner: string, repo: string): Promise<string> {
	const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
	if (!res.ok) {
		if (res.status === 404) throw new Error('Repository not found');
		if (res.status === 403) throw new Error('GitHub API rate limit exceeded. Try again later.');
		throw new Error(`GitHub API error: ${res.status}`);
	}
	const data = await res.json();
	return data.default_branch || 'main';
}

/** Fetch the full file tree for a repo using the Git Trees API. */
export async function fetchTree(info: RepoInfo): Promise<TreeEntry[]> {
	// Auto-detect default branch if not specified
	if (!info.branch) {
		info.branch = await getDefaultBranch(info.owner, info.repo);
	}

	const url = `https://api.github.com/repos/${info.owner}/${info.repo}/git/trees/${info.branch}?recursive=1`;
	const res = await fetch(url);
	if (!res.ok) {
		if (res.status === 404) throw new Error('Repository not found or branch does not exist');
		if (res.status === 403) throw new Error('GitHub API rate limit exceeded. Try again later.');
		throw new Error(`GitHub API error: ${res.status}`);
	}
	const data = await res.json();
	return (data.tree as TreeEntry[]).filter((e) => e.type === 'blob');
}

/** Filter tree entries to only Markdown files. */
export function filterMarkdownFiles(entries: TreeEntry[]): string[] {
	return entries
		.filter((e) => /\.md$/i.test(e.path))
		.map((e) => e.path);
}

/** Fetch raw file content from raw.githubusercontent.com. */
async function fetchRawContent(info: RepoInfo, path: string): Promise<string> {
	const url = `https://raw.githubusercontent.com/${info.owner}/${info.repo}/${info.branch}/${path}`;
	const res = await fetch(url);
	if (!res.ok) return '';
	return res.text();
}

/**
 * Batch-fetch raw content for multiple files with concurrency limiting.
 * Returns a Map of file path → content.
 */
export async function batchFetchContent(
	info: RepoInfo,
	paths: string[],
	concurrency = 10
): Promise<Map<string, string>> {
	const results = new Map<string, string>();
	const queue = [...paths];

	async function worker() {
		while (queue.length > 0) {
			const path = queue.shift()!;
			const content = await fetchRawContent(info, path);
			if (content) results.set(path, content);
		}
	}

	const workers = Array.from({ length: Math.min(concurrency, paths.length) }, () => worker());
	await Promise.all(workers);
	return results;
}

/**
 * Fetch all markdown file contents from a GitHub repo.
 * Returns the tree entries and a content map.
 */
export async function fetchRepoData(info: RepoInfo) {
	const tree = await fetchTree(info);
	const mdPaths = filterMarkdownFiles(tree);
	const contents = await batchFetchContent(info, mdPaths);
	return { tree, mdPaths, contents };
}
