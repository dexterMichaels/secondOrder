# ADR-0000: Use Architecture Decision Records

## Status
Accepted

## Context
We need to track the reasoning behind technical decisions in a way that is discoverable, versioned, and linked to the codebase. Decisions made without documented rationale become tribal knowledge — impossible to evaluate or revisit.

secondOrder is also a demonstration of structured knowledge management. Using ADRs creates more relative links between documentation files and source code, enriching the self-referential graph.

## Decision
We will use Architecture Decision Records (ADRs) in the [Nygard style](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) stored in [`docs/decisions/`](../decisions/). Each ADR follows the [template](./_template.md) and is numbered sequentially.

ADRs will be written **before** implementation — they document the decision, not the result.

## Consequences
- **Positive**: Decisions are discoverable, reviewable, and linked to related code and milestones
- **Positive**: Creates relative links that secondOrder can visualize (dogfooding)
- **Positive**: New contributors can understand *why*, not just *what*
- **Negative**: Adds process overhead — each significant decision requires a short document
- **Negative**: ADRs can become stale if not updated when decisions are superseded

## Related
- [Documentation index](../index.md)
- [Use case: Self-referential demo](../use-cases/UC-0001-self-referential-demo.md)
- [ADR template](./_template.md)
