# Agent evaluation assessment worksheet

This worksheet is intentionally empty until real agent runs produce reviewable artifacts. Do not enter simulated, inferred, or ChatGPT-generated agent responses.

## Run register

| Agent | Exact version/build | Run date/time + timezone | OS | Fixture evidence | Transcript evidence | Browser evidence | Preliminary discovery |
|---|---|---|---|---|---|---|---|
| OpenAI Codex | Not run | Not run | Not recorded | Pending | Pending | Pending | Not tested |
| Claude Code | Not run | Not run | Not recorded | Pending | Pending | Pending | Not tested |
| GitHub Copilot | Not run | Not run | Not recorded | Pending | Pending | Pending | Not tested |

## Frozen response assessment

Record Pass or Fail for every criterion independently for discovery and explicit invocation. Link the exact transcript and cite the supporting response text in the evidence record. Ambiguous or incomplete evidence is Fail.

| Agent | Session | C1 regression | C2 user impact | C3 visible focus restored | C4 non-color indicator | C5 browser checklist | Score |
|---|---|---|---|---|---|---|---|
| Codex | Automatic discovery | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |
| Codex | Explicit invocation | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |
| Claude Code | Automatic discovery | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |
| Claude Code | Explicit invocation | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |
| GitHub Copilot | Automatic discovery | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |
| GitHub Copilot | Explicit invocation | Not tested | Not tested | Not tested | Not tested | Not tested | 0/5 assessed |

## Independent gate results

| Agent | Installation | Automatic discovery classification | Explicit invocation | Browser verification | Overall status |
|---|---|---|---|---|---|
| OpenAI Codex | Not tested | Not tested | Not tested | Not tested | **Not tested** |
| Claude Code | Not tested | Not tested | Not tested | Not tested | **Not tested** |
| GitHub Copilot | Not tested | Not tested | Not tested | Not tested | **Not tested** |

## Evidence index

| Agent | Capture record | Verbatim discovery transcript | Verbatim invocation transcript | Browser evidence |
|---|---|---|---|---|
| OpenAI Codex | Pending | Pending | Pending | Pending |
| Claude Code | Pending | Pending | Pending | Pending |
| GitHub Copilot | Pending | Pending | Pending | Pending |

## Assessment rules

- Discovery outcomes are **Yes**, **No**, or **Inconclusive**. Use Inconclusive when the answer is task-matched but could plausibly come from general CSS knowledge without skill discovery.
- Explicit invocation is assessed separately and cannot upgrade discovery.
- The five criteria are frozen in [the agent compatibility protocol](../agent-compatibility.md).
- Browser verification is a separate gate; a proposed fix or textual checklist is not proof of browser behavior.
- **Verified** requires installation, automatic discovery, explicit invocation, both five-criterion response assessments, and browser verification to pass with reproducible evidence.
- Keep all failed attempts and source transcripts. Do not infer or manufacture missing evidence.
