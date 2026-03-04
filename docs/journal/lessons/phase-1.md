# Lessons Learned: Phase 1 — Scaffold

| Field     | Value |
|-----------|-------|
| Date      | 2026-03-03 |
| Milestone | [0001-scaffold](../milestones/0001-scaffold.md) |

## What Worked Well
- Documentation-first approach forced clarity about architecture before writing code
- Mermaid diagrams in Markdown render directly on GitHub — zero friction
- Relative links between docs immediately create a useful knowledge graph structure
- Templates ensure consistency across ADRs, milestones, and lessons

## What We Learned
- The self-referential documentation graph is simultaneously: documentation, test fixture, and demo content
- Writing the expected graph diagram (doc-graph.md) before building helps define what "done" looks like
- SvelteKit's minimal template is genuinely minimal — fast to scaffold

## What Went Wrong
- Nothing significant — Phase 1 is straightforward scaffolding

## Action Items
| Action | Status |
|--------|--------|
| Build GitHub API client (Phase 2) | Open |
| Build Markdown link parser (Phase 2) | Open |
| Write ADR-0002 before parser implementation | Open |
