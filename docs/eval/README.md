# Agent evaluation harness — external runtime handoff

## Purpose

This repository now contains a reproducible evaluation harness for Codex, Claude Code, and GitHub Copilot. The harness defines a fixed task, clean fixture setup, separate automatic-discovery and explicit-invocation sessions, five frozen output criteria, and a real-browser verification gate.

**The harness is not evidence that any agent is compatible.** All three compatibility rows remain **Not tested** until real runs produce complete, reviewable evidence.

## Why external execution is required

The evaluation requires authenticated installations of the three agent products and a machine capable of running their sessions. This repository/chat environment has no such agent runtime. No mock response, ChatGPT-generated substitute, static routing result, or installer test can stand in for a real agent run.

Issue [#17](https://github.com/ViviBeri/webcraft-pro/issues/17) remains open and blocked pending external runs.

## Run the frozen protocol

1. Read the locked protocol at [docs/agent-compatibility.md](../agent-compatibility.md). Do not edit its frozen evaluation criteria or prompts during this evaluation.
2. Use a clean, separate fixture directory for each agent.
3. Follow the agent-specific installer command and dry-run preflight in the locked protocol.
4. Capture exact version/build, date/time, OS, commands, exit statuses, and fixture listing.
5. Start a fresh session for automatic discovery. Use only the frozen discovery prompt; do not mention the skill name or file.
6. Preserve the complete response verbatim.
7. Start a separate fresh session for explicit invocation. Use the frozen explicit-invocation prompt and preserve the complete response verbatim.
8. Record discovery as **Yes**, **No**, or **Inconclusive** with an evidence-based reason. Inconclusive is a valid outcome when general agent knowledge could plausibly explain task-matched content.
9. Score the five frozen criteria independently for each response.
10. Perform the required browser verification against the exact CSS revision. A proposed fix or checklist is not browser evidence.

Do not let explicit invocation compensate for failed or inconclusive automatic discovery. Do not claim that the skill improved or caused the answer; this protocol tests task-matched discovery only.

## Evidence artifacts

- Start with [capture-template.md](capture-template.md), one copy per agent.
- Record final cross-agent results in [worksheet.md](worksheet.md).
- Keep full transcripts and browser evidence in a durable, reviewable location. Redact local usernames and private paths, but do not alter response text.
- Link the completed evidence from the corresponding agent row in the compatibility matrix.

## Completion boundary

Until all required evidence exists, keep Codex, Claude Code, and GitHub Copilot at **Not tested**. The harness can be reviewed and shipped independently; Issue #17 cannot be closed and no compatibility claim can be made on the basis of the harness alone.
