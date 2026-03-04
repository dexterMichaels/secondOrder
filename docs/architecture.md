# System Architecture

Overview of secondOrder's system architecture — how the browser app fetches, parses, and visualizes GitHub repository link graphs.

```mermaid
graph TB
    subgraph User
        A[Browser] -->|Paste repo URL| B[secondOrder App]
    end

    subgraph secondOrder
        B --> C[RepoInput.svelte]
        C -->|owner/repo| D[github.ts]
        D -->|1. GET /git/trees| E[GitHub REST API]
        D -->|2. GET raw content| F[raw.githubusercontent.com]
        F -->|markdown files| G[parser.ts]
        G -->|extracted links| H[graph.ts]
        H -->|nodes + edges| I[GraphCanvas.svelte]
        I -->|click node| J[Sidebar.svelte]
        I -->|hover node| K[NodeTooltip.svelte]
    end

    subgraph GitHub
        E -->|file tree JSON| D
        F -->|raw file content| D
        J -->|View on GitHub link| L[GitHub Repo]
    end

    style B fill:#7c3aed,color:#fff,stroke:none
    style I fill:#2563eb,color:#fff,stroke:none
    style G fill:#059669,color:#fff,stroke:none
```

## Components

The app is a single SvelteKit page with four main components orchestrated by [`+page.svelte`](../src/routes/+page.svelte):

| Component | File | Role |
|-----------|------|------|
| RepoInput | [`src/lib/components/RepoInput.svelte`](../src/lib/components/RepoInput.svelte) | URL input + validation |
| GraphCanvas | [`src/lib/components/GraphCanvas.svelte`](../src/lib/components/GraphCanvas.svelte) | force-graph rendering |
| Sidebar | [`src/lib/components/Sidebar.svelte`](../src/lib/components/Sidebar.svelte) | File info panel |
| NodeTooltip | [`src/lib/components/NodeTooltip.svelte`](../src/lib/components/NodeTooltip.svelte) | Hover preview |

## Library Modules

| Module | File | Role |
|--------|------|------|
| GitHub client | [`src/lib/github.ts`](../src/lib/github.ts) | Fetch repo tree + raw file content |
| Link parser | [`src/lib/parser.ts`](../src/lib/parser.ts) | Extract relative links from Markdown AST |
| Graph builder | [`src/lib/graph.ts`](../src/lib/graph.ts) | Build nodes + edges from parsed links |

## Related
- [Data flow pipeline](./data-flow.md)
- [Component architecture](./components.md)
- [Graph node model](./graph-model.md)
- [Tech stack decision](./decisions/0001-tech-stack.md)
