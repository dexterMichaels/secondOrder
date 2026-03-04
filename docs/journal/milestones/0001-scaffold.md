# Milestone: Scaffold + Documentation Foundation

| Field    | Value |
|----------|-------|
| Date     | 2026-03-03 |
| Phase    | 1 |
| Previous | — (first milestone) |

## Goals
- Create the GitHub repository and SvelteKit project scaffold
- Establish the documentation structure with templates
- Write initial ADRs documenting key decisions
- Create architecture diagrams that render natively on GitHub
- Write the self-referential use case document

## Deliverables
| Deliverable | Status | Link |
|-------------|--------|------|
| GitHub repo | Done | [dexterMichaels/secondOrder](https://github.com/dexterMichaels/secondOrder) |
| SvelteKit + Tailwind | Done | [`package.json`](../../../package.json) |
| ADR-0000: Use ADRs | Done | [`docs/decisions/0000-use-adrs.md`](../../decisions/0000-use-adrs.md) |
| ADR-0001: Tech Stack | Done | [`docs/decisions/0001-tech-stack.md`](../../decisions/0001-tech-stack.md) |
| Architecture diagrams | Done | [`docs/architecture.md`](../../architecture.md) |
| Data flow diagram | Done | [`docs/data-flow.md`](../../data-flow.md) |
| Link types diagram | Done | [`docs/link-types.md`](../../link-types.md) |
| Graph model diagram | Done | [`docs/graph-model.md`](../../graph-model.md) |
| Component diagram | Done | [`docs/components.md`](../../components.md) |
| Self-referential graph | Done | [`docs/doc-graph.md`](../../doc-graph.md) |
| UC-0001 | Done | [`docs/use-cases/UC-0001-self-referential-demo.md`](../../use-cases/UC-0001-self-referential-demo.md) |
| Documentation index | Done | [`docs/index.md`](../../index.md) |
| README | Done | [`README.md`](../../../README.md) |
| Templates | Done | All `_template.md` files in place |

## What Changed
### Added
- Full SvelteKit project scaffold with TypeScript and Tailwind CSS v4
- Complete `docs/` directory structure with 6 architecture diagrams (mermaid)
- 2 ADRs documenting decisions-as-records practice and tech stack selection
- Use case UC-0001 defining the self-referential demo
- Documentation index linking all docs together
- README with project overview and links into docs

## Decisions Made
- [ADR-0000: Use ADRs](../../decisions/0000-use-adrs.md) — track decisions in Nygard-style records
- [ADR-0001: Tech Stack](../../decisions/0001-tech-stack.md) — force-graph + SvelteKit + Tailwind + remark

## Reflections
### What went well
- Documentation-first approach creates a clear roadmap before writing any app code
- Mermaid diagrams render natively on GitHub — no external tools needed
- Relative links between docs create the exact structure we want to visualize

### What was difficult
- Designing the link graph before the code exists requires forward-thinking about file structure
- Balancing between over-documenting (slowing progress) and under-documenting (losing context)

### What to carry forward
- Continue writing ADRs before implementation, not retroactively
- The doc-graph diagram is a living test fixture — update it as new files are added
- Keep documentation concise — each file should serve a clear purpose
