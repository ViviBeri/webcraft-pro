---
name: performance-testing
description: Add repeatable performance checks when a web project needs measurable budgets, CI regression detection or release performance evidence.
failure_mode_format: hybrid
---

# Performance Testing

Use this skill when teams need performance budgets and repeatable checks in pull requests or release pipelines.

## Workflow

1. Select representative routes and user journeys based on traffic and product importance.
2. Establish a baseline from repeatable tests and field evidence where available.
3. Define budgets for user-centric metrics and supporting resources such as JavaScript bytes, image bytes, request counts and long tasks.
4. Choose tools that fit the stack, such as Lighthouse CI, browser automation and bundle analyzers.
5. Pin tool versions and document browser, runner, viewport, throttling and cache settings.
6. Run multiple samples where practical. Compare stable aggregates and tolerate known environmental noise without hiding regressions.
7. Upload reports and traces as CI artifacts. Make findings accessible to reviewers.
8. Start with warning thresholds if the baseline is noisy; tighten gates after reliability is demonstrated.
9. Revisit budgets when product scope or user journeys materially change.

## CI rules

- Use least-privilege workflow permissions and pin third-party actions to reviewed commit SHAs.
- Do not expose secrets to untrusted pull-request code.
- Keep performance checks bounded in runtime and avoid unnecessary duplicate builds.
- Do not fail a build on a single unstable score without a repeatable policy.
- Distinguish lab budgets from field Core Web Vitals targets.
- Report skipped tests, unavailable routes and infrastructure failures clearly.
- Treat automated results as regression signals; retain manual profiling for complex issues.


## Common AI failure mode

**Failure:** An agent turns a noisy single-run performance score into a hard CI gate without a stable baseline, repeatability policy, or failure-triage process.

**Why it matters:** Infrastructure variance can create false failures, while teams may respond by weakening thresholds or gaming the measured score. A gate that is not trustworthy becomes an obstacle rather than a useful regression signal.

**Symptoms:**
- A pull request fails because of one unstable Lighthouse or browser-runner result.
- The workflow has no pinned tool version or documented runner, viewport, throttling, or cache settings.
- Reports and traces are not retained, so reviewers cannot diagnose a regression.
- Lab scores are treated as interchangeable with field Core Web Vitals targets.

**Prevention:** Establish a repeatable baseline and define budgets for representative routes and user journeys. Pin tools and document the test environment. Use multiple samples or stable aggregates where practical, retain reports as CI artifacts, and begin with warning thresholds when noise is not understood. Tighten enforcement only after reliability is demonstrated; keep manual profiling for complex regressions.

## Deliverables

Provide the route matrix, budget definitions, tool versions, CI integration plan, artifact retention, noise policy and failure triage instructions.
