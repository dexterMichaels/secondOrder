# Milestone: Parser Complete

| Field    | Value |
|----------|-------|
| Date     | 2026-03-03 |
| Phase    | 2 |
| Previous | [0001-scaffold](./0001-scaffold.md) |

## Goals
- Build GitHub API client for fetching repo trees and raw content
- Build AST-based Markdown link parser
- Build graph data structure from parsed links

## Deliverables
| Deliverable | Status | Link |
|-------------|--------|------|
| GitHub API client | Done | [`src/lib/github.ts`](../../../src/lib/github.ts) |
| Link parser | Done | [`src/lib/parser.ts`](../../../src/lib/parser.ts) |
| Graph builder | Done | [`src/lib/graph.ts`](../../../src/lib/graph.ts) |
| ADR-0002 | Done | [`docs/decisions/0002-remark-over-regex.md`](../../decisions/0002-remark-over-regex.md) |

## What Changed
### Added
- `github.ts`: URL parsing, tree fetching (recursive), batch raw content fetching (10 concurrent workers)
- `parser.ts`: remark AST-based extraction of standard links, reference links, images, and HTML anchors
- `graph.ts`: Node/edge builder with color coding by extension and sizing by degree
- ADR-0002 documenting the AST-over-regex decision

## Decisions Made
- [ADR-0002: AST Parsing with remark](../../decisions/0002-remark-over-regex.md)

## Reflections
### What went well
- remark-parse + unist-util-visit handles all link types cleanly
- Concurrency-limited batch fetching keeps GitHub happy
- TypeScript interfaces align well with the graph-model diagram from Phase 1

### What was difficult
- Reference-style link resolution requires two-pass tree walking (definitions first, then references)
- HTML anchor extraction is a hybrid approach (AST for detection, regex for href extraction)

### What to carry forward
- The parser should be tested against edge cases (links in code blocks, escaped chars) once the graph is rendering
- Graph building only includes nodes that participate in links — orphan files are excluded by design
