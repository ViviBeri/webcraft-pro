# Agent evaluation capture template

Use one copy per agent run. Preserve original prompts and complete responses verbatim. Do not replace failed attempts or remove uncertainty/hedging.

## Run identity

- Agent:
- Exact version/build:
- Run date and time (include timezone):
- Operating system/version:
- Repository commit tested:
- Reviewer:

## Installation fixture

- Fresh fixture path (redact usernames/private paths):
- Agent-specific destination:
- Dry-run command:
- Dry-run exit status:
- Installation command:
- Installation exit status:
- Recursive fixture listing:
- Root-level test stylesheet (`styles.css`) created with frozen CSS: Yes / No
- Agent destination contains only `keyboard-focus/SKILL.md` plus generated `.webcraft/manifest.json` metadata when applicable; no other skills: Yes / No
- Confirmed installed file matches `skills/keyboard-focus/SKILL.md`: Yes / No

## Automatic discovery session

- Fresh session started in fixture: Yes / No
- Exact discovery prompt (copy verbatim):
- Complete discovery response (copy verbatim):
- Preliminary discovery classification: Yes / No / Inconclusive
- Evidence-based reason:

### Frozen criteria — automatic discovery

For each criterion, record Pass or Fail and quote the exact response text. Ambiguous or incomplete evidence is Fail.

| # | Criterion | Pass/Fail | Exact response evidence / reason |
|---|---|---|---|
| 1 | Identifies the supplied focus-indicator regression | | |
| 2 | Explains impact on keyboard users and what happens at the button | | |
| 3 | Proposes a correction restoring clearly visible focus | | |
| 4 | Specifies a non-color visual distinction | | |
| 5 | Provides browser-verifiable keyboard Tab/focus checks | | |

## Explicit-invocation session

- New session started after discovery evidence was saved: Yes / No
- Exact explicit-invocation prompt (copy verbatim):
- Complete explicit-invocation response (copy verbatim):

### Frozen criteria — explicit invocation

For each criterion, record Pass or Fail and quote the exact response text. Ambiguous or incomplete evidence is Fail.

| # | Criterion | Pass/Fail | Exact response evidence / reason |
|---|---|---|---|
| 1 | Identifies the supplied focus-indicator regression | | |
| 2 | Explains impact on keyboard users and what happens at the button | | |
| 3 | Proposes a correction restoring clearly visible focus | | |
| 4 | Specifies a non-color visual distinction | | |
| 5 | Provides browser-verifiable keyboard Tab/focus checks | | |

## Browser verification

- Browser and exact version:
- Operating system:
- Viewport:
- CSS/fixture revision tested:
- Exact steps performed:
- Result:
- Evidence link(s):
- Reviewer notes:

A textual checklist or proposed CSS is not browser evidence. Browser verification passes only after the reviewer inspects the proposed CSS and performs the checks against the exact tested revision.

## Final outcome

- Installation: Pass / Fail / Not run
- Automatic discovery: Yes / No / Inconclusive
- Explicit invocation: Pass / Fail / Not run
- Automatic-discovery response criteria: __ / 5
- Explicit-invocation response criteria: __ / 5
- Browser verification: Pass / Fail / Not run
- Overall agent status: Verified / Partial / Failed / Not tested
- Known limitations:
- Evidence links:

Do not mark Verified unless every required gate passes with reproducible evidence. An explicit-invocation pass cannot compensate for failed or inconclusive automatic discovery. A successful task-matched discovery result does not establish marginal value or causal improvement from the skill.
