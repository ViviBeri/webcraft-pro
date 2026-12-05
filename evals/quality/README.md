# Reproducible skill-on vs skill-off evaluation

## Purpose and status

This directory defines a controlled protocol for comparing the same web-engineering task with relevant WebCraft Pro skills disabled and enabled. It provides a versioned task corpus, a structural record validator, and an illustrative record.

**Current status:** this is an evidence-capture scaffold, not an end-to-end benchmark runner. It does not call a model provider, generate outputs, start a local application server, orchestrate paired runs, or calculate aggregate comparisons. No benchmark results are claimed by this repository.

## Evaluation protocol

For each task in [tasks.json](./tasks.json):

1. Record the task ID and the exact task prompt. Keep a copy of the prompt used for each condition.
2. Choose one model/provider and record its exact model/version. Use the same system instructions, generation settings, starter fixture, dependencies, and runtime for both conditions.
3. Generate the **skills-off** output with the relevant skills disabled. Then generate the **skills-on** output with only the task's listed relevant skills enabled. Do not change unrelated instructions or settings between runs.
4. Save each generated application in a separate, reproducible fixture directory. Record the fixture identity and source revision; do not overwrite one condition with the other.
5. Serve each fixture using the same local server and origin configuration. Use the same browser-checker version, viewport profiles, and required selectors for both.
6. Run the browser checker once per condition, writing artifacts to separate output directories. For example:

   ```sh
   npm run browser:check -- --url http://127.0.0.1:4173 --output-dir artifacts/accessible-login-form/skills-off --required form --required 'input[type=email]' --required 'input[type=password]' --required 'button[type=submit]'
   npm run browser:check -- --url http://127.0.0.1:4174 --output-dir artifacts/accessible-login-form/skills-on --required form --required 'input[type=email]' --required 'input[type=password]' --required 'button[type=submit]'
   ```

   Use the same port/origin where practical by stopping one fixture server before starting the other. The different ports above are illustrative; if origin behavior matters, keep the origin identical.
7. Review each browser report and the rendered application against **all** task acceptance criteria. The browser checker does not automatically establish task completion. Record human-reviewed pass/fail decisions and concise evidence.
8. Repeat complete pairs when practical. Preserve failed, interrupted, and incomplete attempts; never silently discard an unfavorable run.
9. Create a record based on [run.example.json](./run.example.json), and validate it:

   ```sh
   npm run validate:quality-eval -- --file path/to/your-run.json
   npm run test:quality-eval
   ```

10. Keep raw prompts, outputs, screenshots, browser reports, and review notes together in a private artifact directory. Publish only reviewed, sanitized evidence.

The two example checker commands are separate invocations, not an automated paired runner. The browser checker currently uses Chromium, its configured standard and reduced-motion modes, and its configured viewport profiles.

## Controlled variables and provenance

Record at minimum:

- Task ID, corpus/schema version, and prompt hash.
- Provider, exact model/version, runner/version, and generation settings.
- Relevant skills and their exact revision or content hash for each condition.
- Starter fixture identity/revision and generated output revision/hash.
- Repository commit, Node version, browser version, and browser-checker version.
- Run timestamp, pair identifier, and repetition index.
- Browser-check report location and human-review evidence for each condition.

Keep all variables fixed except the skills condition. If a variable changes, mark the pair as non-comparable and explain why. Record the full attempted run, including provider errors and incomplete output.

## Metrics and interpretation

- **Task completion:** human-reviewed against every acceptance criterion in the task corpus. Record pass/fail and evidence; do not infer it from a successful page load.
- **Axe violations:** count and details from the axe-core violation records. This is an automated scan, not WCAG conformance.
- **Keyboard/focus findings:** preserve the browser checker's keyboard result and evidence. The current check is a bounded Chromium tab traversal (up to 40 tab stops), not exhaustive keyboard testing.
- **JavaScript errors:** count and details of uncaught page errors observed during the browser check.
- **Browser-check totals:** preserve passed/failed checks and the complete raw report for each condition.

Compare matched repetitions and show per-pair results before any aggregate. Explain missing data and report the number of attempted, completed, and excluded pairs. Do not make causal or statistical-significance claims from this scaffold or from a single pair. A zero-violation axe scan does not certify accessibility, security, or production readiness.

## Privacy and free-tier policy

The validator and browser checker do not require a paid provider or provider credentials. Model generation is manual or separately configured and remains opt-in. Do not commit API keys, tokens, private prompts, personal data, confidential application content, or unreviewed model output. Review screenshots and reports for secrets before publishing.

## Files

- `tasks.json`: versioned starter tasks, prompts, relevant skill areas, selectors, and acceptance criteria.
- `run.example.json`: illustrative paired-run record; values are examples, not measurements.
- `validate-evaluation.mjs`: dependency-free structural validator for evaluation records.
- `validate-evaluation.test.mjs`: tests for valid and invalid records.\n- `run-paired-evaluation.mjs`: paired browser-check orchestration and record generation.\n- `paired-run.config.example.json`: provider-neutral input example; replace all placeholders.\n- `run-paired-evaluation.test.mjs`: browser metric summarization tests.

## Not implemented yet

- Provider-neutral model-output generation or import orchestration.
- Automated fixture creation/serving and paired browser-check execution.
- A normalized aggregate comparison report across repeated pairs.
- A completed, reviewed dataset of real skill-on/skill-off runs.

These are follow-up implementation and evidence tasks. Until they exist and real paired runs have been reviewed, describe this work as an evaluation protocol and validation scaffold only.
