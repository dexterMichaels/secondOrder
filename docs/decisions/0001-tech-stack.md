# ADR-0001: Technology Stack Selection

## Status
Accepted

## Context
secondOrder needs to render an interactive force-directed graph in the browser from data fetched from GitHub's API. The tech stack must support:

1. **High-performance graph rendering** — 500+ nodes at 60fps
2. **Static deployment** — no server required, free hosting
3. **Markdown parsing** — robust, AST-based link extraction
4. **Small bundle size** — fast initial load for a single-page tool
5. **Developer experience** — fast iteration, type safety

### Options Considered

**Graph rendering**: D3.js (too low-level for force graphs), vis.js (dated API), Cytoscape.js (good but heavier), `force-graph` by Vasturiano (Canvas-based, excellent performance, full custom rendering API).

**Framework**: React (heavier bundles), Vue (viable), SvelteKit (smallest bundles, existing team experience, static adapter available).

**CSS**: CSS Modules (manual), Tailwind (utility-first, fast iteration, glassmorphism via backdrop-blur).

**Parsing**: Regex (fragile, misses edge cases), `remark-parse` + `unist-util-visit` (AST-based, handles all Markdown link types, ignores code blocks).

**Hosting**: Vercel (good but limits), Netlify (good), Cloudflare Pages (unlimited bandwidth, fast global CDN, auto-deploy).

## Decision
We will use the following stack:

| Layer | Choice | Key reason |
|-------|--------|------------|
| Graph | [`force-graph`](https://github.com/vasturiano/force-graph) | Canvas 2D, 60fps, full `nodeCanvasObject` API for custom rendering |
| Framework | [SvelteKit](https://svelte.dev/) + `adapter-static` | Smallest bundles, static deploy, existing experience |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | Utility-first, `backdrop-blur` for glassmorphism, no lock-in |
| Parsing | [`remark-parse`](https://github.com/remarkjs/remark) + [`unist-util-visit`](https://github.com/syntax-tree/unist-util-visit) | AST-based, handles all link types, code block awareness |
| GitHub API | REST Trees endpoint + `raw.githubusercontent.com` | 1 API call for tree, no auth needed for public repos |
| Deploy | [Cloudflare Pages](https://pages.cloudflare.com/) | Unlimited free bandwidth, auto-deploy from GitHub |

## Consequences
- **Positive**: force-graph's Canvas API gives full control over node rendering (shadowBlur, gradients, rounded rectangles)
- **Positive**: SvelteKit with adapter-static produces a pure SPA — no server costs, instant deploys
- **Positive**: remark AST parsing is robust against edge cases (links in code blocks, reference-style links)
- **Positive**: Tailwind + glassmorphism produces a soft, modern aesthetic without custom CSS
- **Negative**: force-graph uses Canvas 2D, not DOM — tooltips and overlays need manual positioning
- **Negative**: No SSR benefit since the app is entirely client-side
- **Negative**: GitHub raw content has no rate limit, but the Trees API has 60 req/hr unauthenticated

## Related
- [Architecture overview](../architecture.md)
- [Data flow pipeline](../data-flow.md)
- [Component architecture](../components.md)
- [ADR-0000: Use ADRs](./0000-use-adrs.md)
- [`src/lib/github.ts`](../../src/lib/github.ts) — GitHub API client
- [`src/lib/parser.ts`](../../src/lib/parser.ts) — Markdown link parser
- [`src/lib/graph.ts`](../../src/lib/graph.ts) — Graph data builder
- [`src/lib/components/GraphCanvas.svelte`](../../src/lib/components/GraphCanvas.svelte) — Graph renderer
