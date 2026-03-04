# Component Architecture

How secondOrder's Svelte components are organized and communicate.

```mermaid
graph TD
    PAGE["+page.svelte\n(orchestrator)"]
    PAGE --> INPUT[RepoInput.svelte]
    PAGE --> CANVAS[GraphCanvas.svelte]
    PAGE --> SIDE[Sidebar.svelte]
    PAGE --> TIP[NodeTooltip.svelte]

    INPUT -->|repoUrl| PAGE
    PAGE -->|graphData| CANVAS
    CANVAS -->|selectedNode| SIDE
    CANVAS -->|hoveredNode| TIP

    subgraph lib
        GH[github.ts]
        PR[parser.ts]
        GR[graph.ts]
    end

    PAGE --> GH
    GH --> PR
    PR --> GR
    GR -->|nodes + edges| PAGE

    style PAGE fill:#7c3aed,color:#fff,stroke:none
    style CANVAS fill:#2563eb,color:#fff,stroke:none
    style lib fill:#f0fdf4,stroke:#059669
```

## Page Orchestrator

[`+page.svelte`](../src/routes/+page.svelte) is the single route and orchestrator. It:
1. Receives a repo URL from RepoInput
2. Calls [`github.ts`](../src/lib/github.ts) to fetch the file tree and content
3. Pipes content through [`parser.ts`](../src/lib/parser.ts) for link extraction
4. Passes extracted links to [`graph.ts`](../src/lib/graph.ts) to build the graph model
5. Renders the graph via GraphCanvas
6. Manages selected/hovered node state for Sidebar and Tooltip

## Components

### RepoInput
**File**: [`src/lib/components/RepoInput.svelte`](../src/lib/components/RepoInput.svelte)

URL input field with glassmorphism card styling. Validates GitHub URLs, extracts owner/repo/branch, and dispatches a `submit` event.

### GraphCanvas
**File**: [`src/lib/components/GraphCanvas.svelte`](../src/lib/components/GraphCanvas.svelte)

Wrapper around the `force-graph` library. Handles:
- Canvas 2D custom node rendering (rounded rectangles, glow, gradients)
- Color coding by file extension
- Node sizing by degree
- Click → select node (dispatches to Sidebar)
- Hover → show tooltip (dispatches to NodeTooltip)

### Sidebar
**File**: [`src/lib/components/Sidebar.svelte`](../src/lib/components/Sidebar.svelte)

Slide-in panel showing details for the selected node:
- File name, path, type badge
- Incoming links list
- Outgoing links list
- "View on GitHub" external link

### NodeTooltip
**File**: [`src/lib/components/NodeTooltip.svelte`](../src/lib/components/NodeTooltip.svelte)

Floating tooltip that follows the cursor when hovering a node. Shows file name and link count.

## Related
- [Architecture overview](./architecture.md)
- [Graph node model](./graph-model.md)
- [Tech stack decision](./decisions/0001-tech-stack.md)
