# Reproducible skill-on vs skill-off evaluation

## Purpose

This evaluation records paired browser-test results for the same task under two conditions: relevant WebCraft Pro skills enabled and disabled. It is an evidence-capture protocol, not an automated model benchmark and not proof that skills caused an observed difference.

## Controlled procedure

1. Select a task from [tasks.json](./tasks.json) and record its stable ID.
2. Select one provider/model and exact model version. Use the same system instructions, task prompt, generation settings, starter fixture, and runtime for both conditions.
3. Generate one output with the relevant WebCraft Pro skills disabled and one with the listed skills enabled. Keep the raw prompts and outputs in a private local evaluation directory; do not commit credentials or sensitive content.
4. Serve each output locally using the same origin/configuration where practical. Run the existing browser checker with identical viewport and required-selector arguments for both outputs.
5. Repeat paired runs using the same protocol. Do not compare unmatched repetitions or silently discard failed runs.
6. Create a JSON record using [run.example.json](./run.example.json), preserving raw browser-check reports separately.
7. Validate the record with `npm run validate:quality-eval -- --file <path>`.

## Metrics

- **Task completion:** human-reviewed against the task's explicit acceptance criteria; record pass/fail and evidence.
- **Axe violations:** count of violation records in the browser-check report. This is a scan result, not WCAG conformance.
- **Keyboard/focus failures:** count of failed keyboard check records. The existing checker is bounded and Chromium-only.
- **JavaScript errors:** count of failed uncaught-JavaScript-error records.
- **Browser-check totals:** preserve passed/failed check counts from each report.

The evaluator validates metadata and paired result structure. It does not generate model outputs, run browsers, infer causality, calculate statistical significance, or certify security/accessibility.

## Reproducibility and reporting

Record provider, exact model/version, runner/version, repository commit, prompt hash, settings, fixture ID, browser/tool versions, timestamps, and repetition index. Retain the exact prompt and generated artifacts outside the public repository unless they are safe to publish. Report every attempted pair, including errors and incomplete runs. Publish raw counts and limitations alongside any aggregate.

## Free-tier policy

No provider API, paid service, or secret is required by the validator. Model generation is performed manually or through a separately configured provider. Never place API keys, private prompts, personal data, or unreviewed model output in a public report.

## Files

- `tasks.json`: versioned starter tasks and expected skill areas.
- `run.example.json`: example pair record (illustrative values only).
- `validate-evaluation.mjs`: dependency-free structural validator.
- `validate-evaluation.test.mjs`: unit tests for accepted and rejected records.
