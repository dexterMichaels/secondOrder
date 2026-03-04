# secondOrder

Paste a GitHub repo URL, get an interactive knowledge graph of file-to-file links.

secondOrder scans a public GitHub repository for relative links between files — Markdown docs linking to source code, config referencing schemas, READMEs pointing to guides — and renders them as an interactive force-directed graph.

## Why

No web tool exists that takes a GitHub repo URL and visualizes relative links between files as an interactive knowledge graph. GitHub shows folder trees and import graphs, but not documentation-to-code connections. secondOrder fills that gap.

## Try It

Visit the [live demo](https://secondorder.pages.dev) and click **"Try it with this repo"** to see secondOrder visualize its own documentation structure.

## How It Works

1. **Paste** a public GitHub repo URL
2. **Fetch** the file tree via GitHub's REST API
3. **Parse** Markdown files for relative links (standard, reference-style, images, HTML anchors)
4. **Render** an interactive force-directed graph with color-coded nodes by file type

## Tech Stack

| Layer | Choice |
|-------|--------|
| Graph | [force-graph](https://github.com/vasturiano/force-graph) (Canvas 2D) |
| Framework | [SvelteKit](https://svelte.dev/) + adapter-static |
| Styling | [Tailwind CSS](https://tailwindcss.com/) + glassmorphism |
| Parsing | [remark-parse](https://github.com/remarkjs/remark) + [unist-util-visit](https://github.com/syntax-tree/unist-util-visit) |
| Deploy | [Cloudflare Pages](https://pages.cloudflare.com/) |

See [ADR-0001: Tech Stack](./docs/decisions/0001-tech-stack.md) for the full rationale.

## Documentation

All project documentation lives in [`docs/`](./docs/index.md) and uses relative links to connect to source code — making the repo itself a demonstration of the tool's value.

- [Documentation Index](./docs/index.md) — full documentation map
- [Architecture](./docs/architecture.md) — system overview
- [Data Flow](./docs/data-flow.md) — pipeline from URL to graph
- [Self-Referential Graph](./docs/doc-graph.md) — what the graph of this repo looks like

## Development

```bash
npm install
npm run dev
```

Open [localhost:5173](http://localhost:5173).

## License

[MIT](./LICENSE)
