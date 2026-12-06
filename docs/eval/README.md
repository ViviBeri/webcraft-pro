# Real-agent evaluation: external runtime handoff

## Purpose

This repository now contains a reproducible evaluation harness for Codex, Claude Code, and GitHub Copilot. The harness is documentation and assessment scaffolding only. It does not execute authenticated agent sessions and it does not establish compatibility.

## Frozen protocol

Use [the immutable protocol](../agent-compatibility.md), frozen at commit `6bfa7bdc13d3bb9a689fb34433edebb330fe22f7`. Do not edit its prompts, fixture, acceptance criteria, or browser-verification requirements during a run.

The protocol file is intentionally unchanged by this harness PR. This handoff and the capture files supplement it without altering the locked version.

## Required environment

A human tester must use a machine with the relevant agent installed and authenticated. Run each agent on its own clean fixture. The ChatGPT conversation and GitHub connector are not substitutes for those authenticated sessions.

## Run sequence

1. Read the frozen protocol and [capture template](capture-template.md).
2. Prepare a clean fixture for one agent using the protocol's agent-specific installer command. Run `--dry-run` first, then the actual installation.
3. Record the exact commands, exit statuses, output, and recursive fixture listing. Confirm only the canonical `keyboard-focus/SKILL.md` is present in the expected destination.
4. Start a fresh session for automatic discovery. Use the exact frozen discovery prompt without naming WebCraft Pro, the skill, or its file. Preserve the complete response verbatim.
5. In a separate fresh session, use the exact frozen explicit-invocation prompt. Preserve the complete response verbatim.
6. Record discovery as **Yes**, **No**, or **Inconclusive** with an evidence-based reason. Inconclusive is valid when task-matched content could plausibly come from general CSS knowledge rather than skill discovery.
7. Assess each response independently against all five frozen criteria. Quote exact response text; do not infer a pass.
8. Complete real browser verification against the exact CSS revision and record browser/version, viewport, steps, result, and durable evidence.
9. Repeat for the other two agents. Use one completed capture record per agent and update [the worksheet](worksheet.md).

## Evidence and status rules

- Preserve prompts and full responses unedited, including hedging and uncertainty.
- Keep discovery and explicit invocation separate. Explicit invocation cannot rescue failed or inconclusive discovery.
- A proposed CSS correction or checklist is not browser verification.
- Do not use mock runs, ChatGPT-generated responses, installer file-placement tests, or documented paths as agent evidence.
- Keep all compatibility rows **Not tested** until real testing begins. Apply the frozen status definitions after a stage is attempted.
- Mark an agent **Verified** only when installation, automatic discovery, explicit invocation, both five-criterion response assessments, and browser verification all pass with reproducible evidence.
- Preserve failed attempts and known limitations. Link evidence that reviewers can access.

## Current blocker

No authenticated Codex, Claude Code, or GitHub Copilot runtime is available in the current ChatGPT/GitHub-connector environment. Therefore no real-agent runs or per-agent verdicts can be produced here. The harness can ship; issue #17 remains open until external runs and evidence are supplied.
