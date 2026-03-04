# Documentation Graph (Self-Referential)

This diagram shows the expected link graph when secondOrder visualizes its own repository. It serves as both documentation AND a test fixture — the actual rendered graph should match this structure.

```mermaid
graph LR
    README[README.md] --> INDEX[docs/index.md]
    INDEX --> ADR0[decisions/0000-use-adrs.md]
    INDEX --> ADR1[decisions/0001-tech-stack.md]
    INDEX --> UC1[use-cases/UC-0001.md]
    INDEX --> ARCH[architecture.md]
    INDEX --> M1[milestones/0001-scaffold.md]

    ADR1 --> GITHUB_TS[src/lib/github.ts]
    ADR1 --> PARSER_TS[src/lib/parser.ts]
    ADR1 --> GRAPH_TS[src/lib/graph.ts]

    M1 --> ADR0
    M1 --> ADR1
    M1 --> L1[lessons/phase-1.md]

    UC1 --> M1
    UC1 --> ARCH

    ARCH --> GITHUB_TS
    ARCH --> PARSER_TS
    ARCH --> GRAPH_TS
    ARCH --> CANVAS[src/lib/components/GraphCanvas.svelte]

    style README fill:#f59e0b,color:#000,stroke:none
    style INDEX fill:#7c3aed,color:#fff,stroke:none
    style GITHUB_TS fill:#059669,color:#fff,stroke:none
    style PARSER_TS fill:#059669,color:#fff,stroke:none
    style GRAPH_TS fill:#059669,color:#fff,stroke:none
    style CANVAS fill:#2563eb,color:#fff,stroke:none
```

## How to Verify

1. Open secondOrder in a browser
2. Enter `https://github.com/dexterMichaels/secondOrder` in the repo URL field
3. The rendered graph should show nodes for all documentation files and source files
4. Edges should connect docs to the source files they reference
5. The structure should visually match the diagram above

## Why This Matters

This is the core demonstration of secondOrder's value proposition:
- Documentation that references source code creates navigable pathways
- The graph reveals the structure of the knowledge base at a glance
- Missing links become visible as disconnected nodes
- Over-referenced files (hubs) stand out as large nodes

## Related
- [Use case: Self-referential demo](./use-cases/UC-0001-self-referential-demo.md)
- [Architecture overview](./architecture.md)
- [Documentation index](./index.md)
