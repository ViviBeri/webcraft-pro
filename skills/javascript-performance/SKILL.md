---
name: javascript-performance
description: Reduce JavaScript cost when bundles, hydration, main-thread work or third-party scripts delay loading and interaction.
failure_mode_format: hybrid
---

# JavaScript Performance

Use this skill when JavaScript increases transfer size, delays rendering, blocks input or creates avoidable runtime work.

## Workflow

1. Establish bundle and runtime baselines for representative routes.
2. Inspect dependency and bundle composition. Identify duplicated packages, large dependencies, unused exports and expensive entry points.
3. Split code along meaningful route and interaction boundaries. Defer non-critical features until needed.
4. Verify tree shaking against actual production output; do not assume source-level imports guarantee removal.
5. Reduce main-thread work:
   - Break up long tasks and schedule non-urgent work.
   - Avoid repeated synchronous layout reads and writes.
   - Debounce or throttle high-frequency handlers where semantics permit.
   - Move suitable CPU-heavy work to Web Workers when transfer and coordination costs are justified.
6. Review hydration and client rendering. Avoid shipping interactive JavaScript for static content without a clear need.
7. Audit third-party scripts for business value, loading strategy, consent requirements and measurable cost.
8. Re-measure transfer size, parse/compile/evaluation time, long tasks and interaction responsiveness.

## Engineering rules

- Prefer removing unnecessary work over micro-optimizing syntax.
- Lazy-load optional code, but keep critical navigation and primary actions reliable.
- Avoid loading every route's code in the initial entry chunk.
- Do not split into excessive tiny chunks that create request overhead or waterfall dependencies.
- Preserve error handling, analytics requirements, security controls and accessibility behavior.
- Use production builds for bundle analysis and realistic runtime profiling.
- Document any trade-off between initial load, interaction latency and cache reuse.


## Common AI failure mode

**Failure:** An agent splits JavaScript into excessive tiny chunks without checking dependency relationships, creating request waterfalls and delaying the interaction that the split was intended to accelerate.

**Why it matters:** Smaller individual files do not guarantee a faster experience. If critical code requires a chain of dependent chunks, the browser may spend additional round trips discovering and downloading code before the user can interact.

**Symptoms:**
- A route's initial interaction depends on several sequentially discovered chunks.
- The network waterfall shows many small requests on the critical path.
- Bundle size per file decreases while time to usable interaction worsens.
- Shared dependencies are duplicated or repeatedly fetched across route boundaries.

**Prevention:** Split code at meaningful route and interaction boundaries, not arbitrary module-size thresholds. Inspect the production bundle and network waterfall, identify shared dependencies, and defer optional features without delaying critical navigation or primary actions. Compare transfer, parse/evaluation time, request overhead, and interaction responsiveness before and after the change.

## Deliverables

Provide bundle evidence, dependency findings, route-level loading plan, runtime bottlenecks, measurable budgets and before/after verification.
