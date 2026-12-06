# Agent evaluation assessment worksheet

This worksheet is intentionally empty. Do not enter a verdict until the corresponding real agent run and durable evidence exist.

## Status policy

- **Verified:** Installation, automatic discovery, explicit invocation, both five-criterion response assessments, and browser verification all pass with reproducible evidence.
- **Partial:** At least one required stage was attempted or passed, but one or more required stages remain incomplete, inconclusive, or fail.
- **Failed:** Testing was attempted, but no required stage passed.
- **Not tested:** No test stage has been attempted.

Automatic discovery is recorded separately as **Yes**, **No**, or **Inconclusive**. Inconclusive is valid when the response is task-matched but general knowledge could plausibly explain it. Explicit invocation cannot upgrade an automatic-discovery result.

## Summary

| Agent | Version/build | Run date | Installation | Discovery outcome | Discovery criteria | Invocation criteria | Browser verification | Overall status | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| OpenAI Codex | Not recorded | Not tested | Not run | Not assessed | Not assessed | Not assessed | Not run | **Not tested** | Pending external run |
| Claude Code | Not recorded | Not tested | Not run | Not assessed | Not assessed | Not assessed | Not run | **Not tested** | Pending external run |
| GitHub Copilot | Not recorded | Not tested | Not run | Not assessed | Not assessed | Not assessed | Not run | **Not tested** | Pending external run |

## Five-criterion scorecard

Use one row for each agent and session. Link the capture record and cite exact response excerpts.

| Agent | Session | C1 regression | C2 user impact | C3 visible focus | C4 non-color cue | C5 browser checklist | Capture record |
|---|---|---|---|---|---|---|---|
| Codex | Discovery | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |
| Codex | Explicit invocation | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |
| Claude Code | Discovery | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |
| Claude Code | Explicit invocation | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |
| GitHub Copilot | Discovery | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |
| GitHub Copilot | Explicit invocation | Not assessed | Not assessed | Not assessed | Not assessed | Not assessed | Pending |

## Evidence acceptance

A row cannot be marked Verified without:
1. Exact agent version/build, date/time, and OS.
2. Installer command, exit status, and fixture listing.
3. Complete verbatim discovery and explicit-invocation transcripts.
4. Independent Pass/Fail results for all five criteria in both sessions.
5. Real-browser verification against the exact CSS revision, with browser/version, viewport, steps, result, and durable evidence.
