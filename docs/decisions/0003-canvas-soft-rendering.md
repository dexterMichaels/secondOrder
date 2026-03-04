# ADR-0003: Canvas 2D Soft Rendering Approach

## Status
Accepted

## Context
force-graph renders nodes on an HTML Canvas. We want a soft, modern aesthetic — rounded shapes, glow effects, smooth gradients — rather than the library's default flat circles.

### Options Considered

**CSS-based**: Overlay DOM elements on top of the canvas for each node. Allows full CSS styling (backdrop-blur, box-shadow, border-radius) but creates thousands of DOM elements that must be repositioned every frame. Performance degrades rapidly past ~100 nodes.

**SVG-based**: Use a different graph library that renders to SVG. Full CSS support, but SVG reflow is expensive and doesn't scale to 500+ nodes at 60fps.

**Canvas 2D API**: Use force-graph's `nodeCanvasObject` callback to draw custom shapes directly on the Canvas. All rendering is in a single compositing context. `shadowBlur` creates glow, `createRadialGradient` creates depth, `roundRect` creates rounded shapes. No DOM overhead per node.

## Decision
We will use the Canvas 2D API via `nodeCanvasObject` for all custom node rendering. Specifically:
- `ctx.roundRect()` for rounded rectangle node shapes
- `ctx.shadowBlur` + `ctx.shadowColor` for soft glow effects
- `ctx.createRadialGradient()` for depth on node backgrounds
- `globalAlpha` for transparency/layering effects
- Curved edges via `linkCurvature` for visual softness

## Consequences
- **Positive**: Single canvas context — no DOM overhead, consistent 60fps at 500+ nodes
- **Positive**: `shadowBlur` produces natural-looking glow identical to CSS `box-shadow`
- **Positive**: Full control over rendering order (edges behind nodes, highlights on top)
- **Negative**: No CSS — all styling must be done imperatively in Canvas API calls
- **Negative**: Text rendering on Canvas is less crisp than DOM text (mitigated by font sizing)
- **Negative**: Tooltips and overlays must be positioned manually (they're DOM elements floating over the canvas)

## Related
- [Component architecture](../components.md)
- [Tech stack decision](./0001-tech-stack.md)
- [`src/lib/components/GraphCanvas.svelte`](../../src/lib/components/GraphCanvas.svelte)
