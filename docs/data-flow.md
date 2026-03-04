# Data Flow Pipeline

How data flows from a pasted GitHub URL to a rendered interactive graph.

```mermaid
flowchart LR
    A[GitHub URL] --> B{Parse URL}
    B --> C[owner + repo + branch]
    C --> D[Fetch Tree API]
    D --> E[Full file list]
    E --> F{Filter .md files}
    F --> G[Markdown file paths]
    G --> H[Batch fetch raw content\n10 concurrent]
    H --> I[File contents map]
    I --> J[remark parse → AST]
    J --> K[visit link nodes]
    K --> L{isRelativeUrl?}
    L -->|yes| M[Resolve path\nposix.normalize]
    L -->|no| N[Skip]
    M --> O[ExtractedLink]
    O --> P[Build graph data]
    P --> Q[nodes: unique files\nedges: link pairs]
    Q --> R[force-graph render]

    style A fill:#f59e0b,color:#000,stroke:none
    style R fill:#2563eb,color:#fff,stroke:none
    style J fill:#059669,color:#fff,stroke:none
```

## Pipeline Steps

### 1. URL Parsing
The user pastes a URL like `https://github.com/owner/repo`. [`RepoInput.svelte`](../src/lib/components/RepoInput.svelte) extracts the owner, repo name, and optional branch.

### 2. Tree Fetching
[`github.ts`](../src/lib/github.ts) calls the GitHub REST API's [Git Trees endpoint](https://docs.github.com/en/rest/git/trees) with `?recursive=1` to get the full file list in a single request.

### 3. Content Fetching
Markdown files (`.md`) are batch-fetched from `raw.githubusercontent.com` with a concurrency limit of 10 parallel requests to avoid overwhelming the connection.

### 4. Link Extraction
[`parser.ts`](../src/lib/parser.ts) uses `remark-parse` to build an AST for each file, then `unist-util-visit` to walk the tree and extract all relative links. See [Link Types](./link-types.md) for the full list of supported link formats.

### 5. Path Resolution
Relative paths are resolved against the source file's directory using `posix.normalize`. Fragment identifiers (`#section`) are stripped.

### 6. Graph Construction
[`graph.ts`](../src/lib/graph.ts) builds the node and edge arrays. Every file that appears as a link source or target becomes a node. Every resolved link becomes a directed edge.

### 7. Rendering
[`GraphCanvas.svelte`](../src/lib/components/GraphCanvas.svelte) passes the graph data to `force-graph` for interactive Canvas 2D rendering.

## Related
- [Architecture overview](./architecture.md)
- [Link types parsed](./link-types.md)
- [Graph node model](./graph-model.md)
