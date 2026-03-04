# ADR-0002: AST Parsing with remark Over Regex

## Status
Accepted

## Context
We need to extract relative links from Markdown files. Two main approaches exist:

**Regex-based**: Use patterns like `/\[([^\]]+)\]\(([^)]+)\)/g` to find links. Fast to implement, but:
- Misses reference-style links (`[text][ref]` + `[ref]: ./path`)
- Cannot distinguish links inside code blocks/spans from actual links
- Fragile with nested brackets, multi-line links, or edge cases
- Each link type needs its own regex, leading to a growing collection of patterns

**AST-based**: Parse Markdown into an Abstract Syntax Tree with `remark-parse`, then walk the tree with `unist-util-visit`. The AST:
- Natively understands all Markdown link types (standard, reference, image)
- Automatically excludes code blocks and code spans
- Resolves reference-style links via `definition` nodes
- Is maintained by the unified ecosystem — battle-tested against edge cases

## Decision
We will use `remark-parse` (via `unified`) and `unist-util-visit` for link extraction. HTML anchor tags (`<a href="...">`) will be extracted with a targeted regex since remark parses inline HTML as raw `html` nodes.

## Consequences
- **Positive**: Correct handling of all Markdown link types out of the box
- **Positive**: Code blocks and code spans are automatically excluded from link extraction
- **Positive**: Reference-style links are resolved without custom logic
- **Positive**: Future-proof — if Markdown syntax evolves, remark updates handle it
- **Negative**: Adds ~50KB to the bundle (remark + unified + micromark)
- **Negative**: AST walking is slightly slower than regex for simple cases (negligible for our use case)
- **Negative**: HTML anchor extraction still requires regex (hybrid approach)

## Related
- [Link types parsed](../link-types.md)
- [Data flow pipeline](../data-flow.md)
- [`src/lib/parser.ts`](../../src/lib/parser.ts) — the parser implementation
- [ADR-0001: Tech Stack](./0001-tech-stack.md) — initial stack selection
