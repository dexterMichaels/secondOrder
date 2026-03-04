# Graph Node Model

Data structures used by [`graph.ts`](../src/lib/graph.ts) to represent the knowledge graph.

```mermaid
classDiagram
    class GraphNode {
        +string id
        +string path
        +string name
        +string extension
        +string type: source|target|both
        +number inDegree
        +number outDegree
        +string color
        +number size
    }

    class GraphEdge {
        +string source
        +string target
        +string linkText
        +string linkType
        +number sourceLine
    }

    class RepoData {
        +string owner
        +string repo
        +string branch
        +GraphNode[] nodes
        +GraphEdge[] edges
        +Map~string,string~ fileContents
    }

    RepoData "1" --> "*" GraphNode
    RepoData "1" --> "*" GraphEdge
    GraphNode "1" --> "*" GraphEdge : outgoing
    GraphNode "1" --> "*" GraphEdge : incoming
```

## GraphNode

Each unique file path that appears as a link source or target becomes a node.

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | File path (unique key, e.g. `docs/architecture.md`) |
| `path` | string | Full path from repo root |
| `name` | string | File name without directory (e.g. `architecture.md`) |
| `extension` | string | File extension (e.g. `.md`, `.ts`, `.py`) |
| `type` | string | `source` (contains links), `target` (only linked to), or `both` |
| `inDegree` | number | Count of incoming links (files that reference this one) |
| `outDegree` | number | Count of outgoing links (files this one references) |
| `color` | string | Hex color based on file extension |
| `size` | number | Visual size based on total degree (inDegree + outDegree) |

## GraphEdge

Each resolved relative link becomes a directed edge.

| Field | Type | Description |
|-------|------|-------------|
| `source` | string | Source node ID (file containing the link) |
| `target` | string | Target node ID (file being linked to) |
| `linkText` | string | The display text of the link (e.g. `"Architecture overview"`) |
| `linkType` | string | `standard`, `reference`, `image`, or `html` |
| `sourceLine` | number | Line number in the source file where the link appears |

## RepoData

Top-level container for all graph data associated with one repository.

| Field | Type | Description |
|-------|------|-------------|
| `owner` | string | GitHub owner (e.g. `dexterMichaels`) |
| `repo` | string | Repository name (e.g. `secondOrder`) |
| `branch` | string | Branch name (e.g. `main`) |
| `nodes` | GraphNode[] | All nodes in the graph |
| `edges` | GraphEdge[] | All edges in the graph |
| `fileContents` | Map | Raw Markdown content keyed by file path |

## Related
- [Graph rendering](./components.md)
- [Data flow pipeline](./data-flow.md)
- [`src/lib/graph.ts`](../src/lib/graph.ts)
