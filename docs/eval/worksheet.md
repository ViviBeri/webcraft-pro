# Agent evaluation worksheet

**Protocol:** [Frozen evaluation protocol](../agent-compatibility.md)  
**Protocol commit:** `6bfa7bdc13d3bb9a689fb34433edebb330fe22f7`  
**State:** Harness only; no real-agent runs recorded in this worksheet.

All cells are intentionally blank. Do not infer results from installation paths, static tests, ChatGPT-generated answers, or documentation. Use [capture-template.md](capture-template.md) for complete per-agent evidence.

## Run status

| Agent | Version/build | Run date | Installation | Automatic discovery | Explicit invocation | Browser verification | Overall status |
|---|---|---|---|---|---|---|---|
| OpenAI Codex | Not recorded | Not run | Not run | Not run | Not run | Not run | **Not tested** |
| Claude Code | Not recorded | Not run | Not run | Not run | Not run | Not run | **Not tested** |
| GitHub Copilot | Not recorded | Not run | Not run | Not run | Not run | Not run | **Not tested** |

## Five frozen criteria — discovery and invocation

For each cell, enter Pass or Fail only after reviewing the complete verbatim response and quote its exact supporting text in the linked evidence record. If no response exists, leave the assessment Not run.

| Agent | Session | 1. Regression identified | 2. User impact explained | 3. Visible focus restored | 4. Non-color cue specified | 5. Browser checklist provided | Evidence record |
|---|---|---|---|---|---|---|---|
| Codex | Automatic discovery | Not run | Not run | Not run | Not run | Not run | |
| Codex | Explicit invocation | Not run | Not run | Not run | Not run | Not run | |
| Claude Code | Automatic discovery | Not run | Not run | Not run | Not run | Not run | |
| Claude Code | Explicit invocation | Not run | Not run | Not run | Not run | Not run | |
| GitHub Copilot | Automatic discovery | Not run | Not run | Not run | Not run | Not run | |
| GitHub Copilot | Explicit invocation | Not run | Not run | Not run | Not run | Not run | |

## Discovery classification

This is distinct from the overall compatibility status:

| Agent | Classification | Evidence-based reason | Evidence record |
|---|---|---|---|
| Codex | Not run | | |
| Claude Code | Not run | | |
| GitHub Copilot | Not run | | |

Allowed classifications: **Yes**, **No**, or **Inconclusive**. Inconclusive is a valid outcome when the response is task-matched but could plausibly have been produced from general domain knowledge without automatic skill discovery. Do not force a Yes/No decision.

## Gate summary

| Agent | Installation evidence | Discovery evidence | Invocation evidence | Both response assessments | Browser evidence | Verified eligible? |
|---|---|---|---|---|---|---|
| Codex | Not run | Not run | Not run | Not run | Not run | No |
| Claude Code | Not run | Not run | Not run | Not run | Not run | No |
| GitHub Copilot | Not run | Not run | Not run | Not run | Not run | No |

No agent is Verified until every required gate has passed with reproducible evidence. Keep all three compatibility rows **Not tested** until a test stage is actually attempted; then apply the frozen status definitions conservatively.
