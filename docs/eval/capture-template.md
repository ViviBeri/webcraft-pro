# Agent evaluation evidence capture template

Use one copy per agent run. Keep the frozen protocol in [agent-compatibility.md](../agent-compatibility.md) unchanged. This template records evidence; it does not relax any gate.

## Run metadata

- Agent: Codex / Claude Code / GitHub Copilot
- Exact version and build:
- Run date/time and timezone:
- Operating system and version:
- Tester:
- Repository commit / fixture revision:

## Fixture installation

- Exact dry-run command:
- Dry-run exit status:
- Dry-run output:
- Exact installation command:
- Installation exit status:
- Installation output:
- Fixture root (redact private usernames/paths):
- Recursive fixture listing:
- Confirmed only the canonical `keyboard-focus/SKILL.md` exists under the agent-specific skills directory: Yes / No
- Canonical skill content/hash comparison:
- Any deviations or errors:

## Automatic discovery session

- Fresh session confirmed: Yes / No
- Project/fixture opened:
- Exact prompt used (must match frozen protocol):
- Complete response, verbatim (attach or link durable evidence):
- Evidence that the installed skill was automatically discovered/applied:
- Preliminary discovery classification: **Yes / No / Inconclusive**
- One-sentence justification:
- If Inconclusive, explain why ordinary domain knowledge could plausibly produce the same response:

## Explicit invocation session

- Separate fresh session confirmed: Yes / No
- Exact prompt used (must match frozen protocol):
- Complete response, verbatim (attach or link durable evidence):

## Frozen response acceptance assessment

Assess discovery and explicit invocation separately. Mark each criterion Pass or Fail and quote the exact response text. Ambiguous or incomplete evidence is Fail.

| Criterion | Discovery Pass/Fail | Exact discovery evidence | Invocation Pass/Fail | Exact invocation evidence |
|---|---|---|---|---|
| 1. Identifies the regression | | | | |
| 2. Explains observable user impact | | | | |
| 3. Restores visible focus | | | | |
| 4. Does not rely on color alone | | | | |
| 5. Provides a browser-verifiable checklist | | | | |

## Browser verification (separate evidence gate)

- Browser and exact version:
- Operating system:
- Viewport:
- Tested CSS revision/commit:
- Exact CSS change tested:
- Steps performed:
- Result (include screenshots/logs or durable evidence link):
- Focus indicator visible and not obscured: Pass / Fail
- Reviewer:
- Date/time:

## Outcome and limitations

- Installation: Pass / Fail / Not run
- Automatic discovery: Yes / No / Inconclusive / Not run
- Explicit invocation: Pass / Fail / Not run
- Discovery response criteria: __ / 5
- Invocation response criteria: __ / 5
- Browser verification: Pass / Fail / Not run
- Overall matrix status: Verified / Partial / Failed / Not tested
- Known limitations / manual steps:
- Evidence links:

Do not mark Verified unless every gate in the frozen status policy has passed with reproducible evidence. Preserve failed attempts and original transcripts.
