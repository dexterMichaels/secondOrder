# Link Types Parsed

All relative link formats that [`parser.ts`](../src/lib/parser.ts) extracts from Markdown files.

```mermaid
graph TD
    MD[Markdown File] --> STD["Standard: [text](./path.md)"]
    MD --> REF["Reference: [text][ref]\n[ref]: ./path"]
    MD --> IMG["Image: ![alt](./img.png)"]
    MD --> HTML["HTML: &lt;a href='./file'&gt;"]
    MD --> ALL["All file types:\n.md .py .sql .yml\n.svelte .ts .json"]

    STD --> AST[remark AST\nlink node]
    REF --> AST2[remark AST\nlinkReference + definition]
    IMG --> AST3[remark AST\nimage node]
    HTML --> AST4[remark AST\nhtml node → regex]
    ALL --> RES[Path Resolution\nposix.normalize]

    AST --> RES
    AST2 --> RES
    AST3 --> RES
    AST4 --> RES

    RES --> GRAPH[Graph Edge:\nsource → target]

    style MD fill:#7c3aed,color:#fff,stroke:none
    style GRAPH fill:#2563eb,color:#fff,stroke:none
```

## Supported Link Formats

### Standard Markdown Links
```markdown
[Link text](./relative/path.md)
[Link text](../parent/file.py)
[Link text](path/to/file.ts)
```
Parsed via remark AST `link` nodes.

### Reference-Style Links
```markdown
[Link text][ref-id]

[ref-id]: ./relative/path.md
```
Parsed via remark AST `linkReference` + `definition` nodes. The parser resolves references to their definitions before extracting URLs.

### Image Links
```markdown
![Alt text](./images/diagram.png)
```
Parsed via remark AST `image` nodes. Images are valid graph edges — a doc referencing a diagram creates a link.

### HTML Anchor Tags
```html
<a href="./path/to/file.md">Link text</a>
```
Parsed via remark AST `html` nodes with regex extraction. Handles both single and double quotes.

## What Gets Excluded

| Pattern | Reason |
|---------|--------|
| `https://...`, `http://...` | Absolute URLs — not internal links |
| `//cdn.example.com/...` | Protocol-relative URLs |
| `#section-name` | Anchor-only — same-file reference |
| `data:image/png;base64,...` | Data URIs |
| Links inside `` `code spans` `` | Code, not documentation |
| Links inside ` ```code blocks``` ` | Code, not documentation |

## Path Resolution

All relative paths are resolved against the source file's directory:
- `./sibling.md` → resolved relative to current directory
- `../parent/file.md` → parent traversal normalized
- `path/file.md` → treated as relative (no leading `./`)
- `./file.md#section` → fragment stripped, `./file.md` kept

Resolution uses `posix.normalize` to handle `../` chains and produce clean paths.

## Related
- [Data flow pipeline](./data-flow.md)
- [Graph node model](./graph-model.md)
- [`src/lib/parser.ts`](../src/lib/parser.ts)
