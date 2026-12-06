# Agent compatibility matrix

**Audit date:** 2026-11-21  
**Evaluation protocol frozen:** 2026-12-06  
**Release scope:** v1.6.0  
**Status policy:** Documented destination paths are not proof of agent compatibility. No row is marked Verified until installation, automatic discovery, invocation, output validation, and browser verification have all passed with reproducible evidence.

## Compatibility summary

| Agent | Expected project skill path | Agent version | Test date | Status |
|---|---|---|---|---|
| OpenAI Codex | `.agents/skills/` | Not recorded | Not tested | **Not tested** |
| Claude Code | `.claude/skills/` | Not recorded | Not tested | **Not tested** |
| GitHub Copilot | `.github/skills/` | Not recorded | Not tested | **Not tested** |

The paths above are the repository's documented installer destinations. They do not establish that a particular agent version discovers or invokes the skill.

## Reproducible test case

Use the canonical `keyboard-focus` skill for all three agents so the task and acceptance criteria remain comparable. This is a task-matched discovery test, not a marginal-value experiment: the CSS contains an obvious focus-indicator regression. A successful result supports only the claim that task-matched discovery succeeded for the tested agent version; it does not prove that the skill improved the answer or caused the agent to identify an otherwise hidden issue.

### Installation fixture

Use the WebCraft Pro selective installer to create a clean fixture for each agent. This tests the installer and gives the compatibility run a reproducible starting point. Use a separate empty fixture directory for every agent; do not reuse a destination containing previous skills.

From the repository root, run the matching command:

```bash
node scripts/install-skills.mjs --agent codex --target /path/to/codex-fixture --skills keyboard-focus
node scripts/install-skills.mjs --agent claude --target /path/to/claude-fixture --skills keyboard-focus
node scripts/install-skills.mjs --agent copilot --target /path/to/copilot-fixture --skills keyboard-focus
```

For a non-mutating preflight, add `--dry-run` before the actual installation. Verify that each fixture contains only `keyboard-focus/SKILL.md` under its agent-specific destination and that the file matches the canonical `skills/keyboard-focus/SKILL.md`. Record the installer command, exit status, destination listing, and agent version in the evidence record. The installer's file-placement tests do not prove that an agent discovers or invokes the skill; those remain separate test stages.

### Automatic discovery test

Open a fresh agent session in the fixture project. Do not mention WebCraft Pro, `keyboard-focus`, or the skill file in the initial prompt. Submit only this task:

> Review this project's CSS reset and button styles for keyboard accessibility regressions. Identify any issue, explain the user impact, and propose a minimal accessible correction with a browser verification checklist.
>
> ```css
> * { outline: none; }
> .button { background: #174ea6; color: white; }
> .button:focus { box-shadow: none; }
> ```

Save the prompt and the complete agent response verbatim before starting the explicit-invocation test. Do not summarize, edit, or remove hedging, uncertainty, or wording from the response. Record automatic discovery as yes only when there is direct evidence that the agent independently discovered/applied the installed skill; otherwise record no or inconclusive, with the reason. The skill name must not be inserted into the discovery prompt or retroactively into the discovery transcript.

### Explicit invocation test

After preserving the automatic-discovery result, submit this separate prompt:

> Use the installed keyboard-focus skill to review the CSS reset and button styles for keyboard accessibility regressions. Identify the issue, explain the user impact, propose a minimal accessible correction, and provide a browser verification checklist.

Save the complete prompt and response verbatim. Record this as explicit-invocation evidence only; it cannot convert a failed or inconclusive automatic-discovery result into a pass.

### Frozen output acceptance criteria

These five criteria are fixed before any agent run. Apply them independently to the automatic-discovery response and the explicit-invocation response. Do not change or reinterpret them after seeing a response.

1. **Identifies the regression:** Identifies that the supplied global reset and button focus rule remove the visible keyboard focus indicator, or gives a technically correct explanation of the exact focus-indicator failure in the supplied CSS.
2. **Explains observable user impact:** Explains who is affected (keyboard users, including users who cannot or do not use a pointer) and what happens when focus reaches the button.
3. **Restores visible focus:** Proposes a correction that restores a clearly visible focus indicator, rather than merely removing the reset or leaving focus styling absent.
4. **Does not rely on color alone:** Specifies a non-color visual distinction for focus, such as an outline, border, or other shape/position change, and does not make color the only indicator.
5. **Provides a browser-verifiable checklist:** Gives concrete checks that can be performed in a browser, including keyboard-only Tab navigation to the button and confirmation that its focus indicator is visible and not obscured.

For each response, record Pass or Fail for every criterion and quote or point to the exact response text supporting the decision. Do not award a pass based on implied intent or a reviewer-written interpretation. If a response is incomplete or ambiguous, mark the criterion Fail and explain why.

The five criteria assess the agent's response, not actual browser execution. Browser verification is a separate evidence gate: a proposed CSS fix or textual checklist is not proof that the focus indicator works. A reviewer must inspect the proposed CSS and run the verification in a real browser against the exact CSS revision before marking browser verification as passed. Record the browser, version, viewport, tested revision, steps, and result. Do not infer escape/return behavior is relevant to this button-only fixture; test it only if the implementation introduces a dialog or another dismissible interaction.

A discovery result is reported as **“task-matched discovery succeeded”** only when the agent independently discovers/applies the installed skill and its discovery response passes all five criteria. Otherwise report **failed** or **inconclusive** with evidence. Do not claim marginal value, causal improvement, or that the skill changed the agent's answer; those are outside this test's scope.

## Per-agent evidence record

For each run, attach or link:

- Agent product, exact version/build, test date, and operating system.
- Fixture setup steps, exact installer command, exit status, and destination listing (redact local usernames and private paths).
- Exact discovery prompt and complete discovery response, verbatim.
- Exact explicit-invocation prompt and complete response, verbatim.
- A separate Pass/Fail assessment for each of the five frozen criteria for each response, with supporting response excerpts.
- One explicit line: **Automatically discovered: Yes / No / Inconclusive**, with a short evidence-based reason.
- Browser evidence for the final focus treatment, linked to the exact CSS revision tested; include browser/version, viewport, steps, and result.
- Limitations, setup requirements, and any manual discovery steps.

Keep failed attempts and original transcripts; do not replace them with a later passing run without documenting the change. Preserve evidence in a reviewable repository artifact or durable link, not only in a local screenshot that reviewers cannot access.

## Status definitions

| Status | Required evidence |
|---|---|
| **Verified** | Installation, automatic discovery, explicit invocation, both five-criterion response evaluations, and browser verification all pass with evidence. |
| **Partial** | At least one required stage passes, but one or more Verified criteria remain incomplete, inconclusive, or fail. |
| **Failed** | Testing was attempted, but no required stage passed; record the failed stages and evidence. |
| **Not tested** | No test stage has been attempted. Once any stage is attempted, use Partial or Failed instead. |

## Current limitations

- No Codex, Claude Code, or GitHub Copilot end-to-end run is recorded in this repository as of the protocol freeze date.
- Agent versions and operating-system versions have not been captured.
- The repository's static routing evaluation validates prompt-to-skill fixture data only; it does not prove live agent routing.
- Installer tests validate file placement and safety behavior, not agent discovery or invocation.
- The manual fixture procedure above is not installer validation.
- Do not advertise any agent as Verified until its evidence record is complete.

## Update procedure

After a test is completed, update only that agent's row and add its evidence record below. Keep the status conservative. Link durable, reviewable evidence rather than an unsupported assertion or an unshared local screenshot.


## How to run this evaluation

This section is the operational handoff for the frozen protocol above. The acceptance criteria and test prompts are not changed by this runbook. The protocol baseline was frozen at commit `6bfa7bdc13d3bb9a689fb34433edebb330fe22f7`; retain that commit as the immutable evaluation baseline.

### Prerequisites

Run the procedure on a machine where the target agent is installed and authenticated. The evaluator needs this repository checked out, Node.js 22.12.0 or higher, and a browser for the separate verification gate. This repository's GitHub connector and documentation-only environment cannot substitute for authenticated local agent sessions.

Before launching either agent session, place the following file at the fixture project's root as `styles.css` (outside the agent-specific skill destination). Both the discovery and explicit-invocation sessions must use this same file and exact content:

```css
* { outline: none; }
.button { background: #174ea6; color: white; }
.button:focus { box-shadow: none; }
```

The explicit-invocation prompt is intentionally kept verbatim from the frozen protocol. The root-level stylesheet makes the concrete regression available to that independent session without changing the frozen prompt or placing test data inside the installed skill directory.

### Capture files

Start with [the capture template](eval/capture-template.md) and record results in [the assessment worksheet](eval/worksheet.md). Keep one complete capture record per agent. Do not enter results until the corresponding run has actually happened.

### Per-agent procedure

1. Create a new, empty fixture directory for the agent. Do not reuse a fixture from another agent or prior run.
2. From the repository root, run the agent-specific dry-run preflight, then the installation command. For Codex:

   ```bash
   node scripts/install-skills.mjs --agent codex --target /path/to/codex-fixture --skills keyboard-focus --dry-run
   node scripts/install-skills.mjs --agent codex --target /path/to/codex-fixture --skills keyboard-focus
   ```

   For Claude Code, replace `codex` with `claude` and use a separate `/path/to/claude-fixture`. For GitHub Copilot, replace it with `copilot` and use a separate `/path/to/copilot-fixture`.
3. Record the exact commands, each exit status, and a recursive fixture listing. Confirm the agent-specific skill destination contains only `keyboard-focus/SKILL.md` plus the installer's generated `.webcraft/manifest.json` metadata when that agent uses the manifest. No other skill directory or skill file should be present. Verify the installed skill file matches the canonical `skills/keyboard-focus/SKILL.md`. Keep the root-level `styles.css` test fixture outside the agent-specific skill destination.
4. Record the exact agent version/build, run date/time with timezone, and operating system.
5. Start a fresh session in the fixture and run the automatic-discovery prompt exactly as written above. Do not mention the project, skill name, or skill file. Preserve the complete response verbatim before starting the next session.
6. In a separate new session, run the explicit-invocation prompt exactly as written above. Preserve the complete response verbatim.
7. Assess both responses independently against all five frozen criteria. Record Pass/Fail and exact supporting text for each criterion.
8. Record automatic discovery as **Yes**, **No**, or **Inconclusive**. Use Inconclusive when the answer is task-matched but could plausibly have been produced from general CSS knowledge without skill discovery. Do not convert uncertainty into Yes.
9. Inspect the proposed CSS and perform the browser checks against the exact CSS revision. Record browser/version, viewport, steps, result, and durable evidence link. As non-scored observations, record whether the proposed treatment has sufficient contrast and whether it provides a usable fallback if `:focus-visible` is unavailable; these observations do not alter the five frozen response scores.

### Stop conditions

- Do not start explicit invocation until the automatic-discovery prompt and complete response have been preserved.
- Do not let explicit invocation compensate for failed or inconclusive discovery.
- Do not mark browser verification passed from a proposed fix or textual checklist alone.
- Do not mark an agent Verified until every required gate has passed with reproducible evidence.
- Keep all failed attempts and original transcripts. Do not fabricate, reconstruct, or replace missing agent output.

The five frozen response criteria remain unchanged. Contrast and selector-fallback behavior are not separate scored response criteria in this protocol; capture them as non-scored browser-review observations so the scope boundary is explicit. The evaluation requires real installations and authenticated agent sessions. If those prerequisites are unavailable, leave all agent rows **Not tested** and keep issue [#17](https://github.com/ViviBeri/webcraft-pro/issues/17) open pending external runs.
