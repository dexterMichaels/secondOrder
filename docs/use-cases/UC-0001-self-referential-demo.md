# Use Case: Self-Referential Demo

| Field         | Value |
|---------------|-------|
| ID            | UC-0001 |
| Primary Actor | Developer / Visitor |
| Status        | Draft |

## Overview
secondOrder visualizes its own repository as a live demo. The documentation files in `docs/` contain relative links to each other and to source files in `src/`. When the tool processes its own repo, the resulting graph demonstrates:

1. How relative-link knowledge management creates a navigable web of connections
2. That the tool works correctly (dogfooding)
3. The Nodex methodology in practice — structured, self-documenting development

## Preconditions
- secondOrder is deployed and accessible
- The `dexterMichaels/secondOrder` repository is public
- Documentation files contain relative links to source code and to each other

## Main Flow
| Step | Action | Result |
|------|--------|--------|
| 1 | User visits secondOrder website | Landing page with repo URL input |
| 2 | User clicks "Try it with this repo" | URL field auto-fills with `dexterMichaels/secondOrder` |
| 3 | App fetches repo tree via GitHub API | Full file list retrieved |
| 4 | App fetches Markdown file contents | All `.md` files downloaded |
| 5 | Parser extracts relative links | Links between docs and source files identified |
| 6 | Graph renders | Interactive force-directed graph appears |
| 7 | User explores the graph | Nodes for docs, source, and config files visible |
| 8 | User clicks a documentation node | Sidebar shows incoming/outgoing links |
| 9 | User observes docs↔code connections | The documentation-to-source link web is visible |

## Expected Graph Structure
See the [expected documentation graph diagram](../doc-graph.md) for the target structure.

## Success Criteria
- Graph shows 15+ nodes (docs + source files)
- Documentation nodes are visibly connected to source code nodes
- The graph structure matches the [doc-graph diagram](../doc-graph.md)
- No orphan documentation files (every doc has at least one link)

## Evidence
- [Expected graph diagram](../doc-graph.md)
- Milestone: [Phase 1 scaffold](../journal/milestones/0001-scaffold.md)

## Observations
*Updated at each phase checkpoint.*

### Phase 1
- Documentation structure created with intentional relative links
- Self-referential graph diagram serves as both documentation and test fixture
