# secondOrder Documentation

Documentation map for the secondOrder project — a web tool that visualizes GitHub repository file links as an interactive knowledge graph.

## Architecture & Design
- [System Architecture](./architecture.md) — system overview with component diagram
- [Data Flow Pipeline](./data-flow.md) — from GitHub URL to rendered graph
- [Link Types Parsed](./link-types.md) — all Markdown link formats the parser handles
- [Graph Node Model](./graph-model.md) — node/edge data structure class diagram
- [Component Architecture](./components.md) — Svelte component tree and communication
- [Documentation Graph](./doc-graph.md) — expected self-referential graph (test fixture)

## Decisions
- [ADR-0000: Use ADRs](./decisions/0000-use-adrs.md) — why we track decisions this way
- [ADR-0001: Tech Stack](./decisions/0001-tech-stack.md) — force-graph, SvelteKit, Tailwind, remark
- [ADR-0002: remark over Regex](./decisions/0002-remark-over-regex.md) — AST parsing for link extraction

## Use Cases
- [UC-0001: Self-Referential Demo](./use-cases/UC-0001-self-referential-demo.md) — dogfooding as live demo

## Journal
### Milestones
- [0001: Scaffold](./journal/milestones/0001-scaffold.md) — Phase 1 scaffold + documentation foundation
- [0002: Parser Complete](./journal/milestones/0002-parser-complete.md) — Phase 2 GitHub API + link parser

### Lessons Learned
- [Phase 1](./journal/lessons/phase-1.md) — initial setup observations

## Templates
- [ADR Template](./decisions/_template.md)
- [Milestone Template](./journal/milestones/_template.md)
- [Lesson Template](./journal/lessons/_template.md)
- [Use Case Template](./use-cases/_template.md)

## Source Code
- [`src/lib/github.ts`](../src/lib/github.ts) — GitHub API client
- [`src/lib/parser.ts`](../src/lib/parser.ts) — Markdown link parser
- [`src/lib/graph.ts`](../src/lib/graph.ts) — Graph data builder
- [`src/lib/components/GraphCanvas.svelte`](../src/lib/components/GraphCanvas.svelte) — Graph renderer
- [`src/lib/components/RepoInput.svelte`](../src/lib/components/RepoInput.svelte) — URL input
- [`src/lib/components/Sidebar.svelte`](../src/lib/components/Sidebar.svelte) — File info panel
- [`src/lib/components/NodeTooltip.svelte`](../src/lib/components/NodeTooltip.svelte) — Hover tooltip
