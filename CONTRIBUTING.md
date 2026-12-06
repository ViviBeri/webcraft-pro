# Contributing to WebCraft Pro

Thank you for contributing. We welcome focused improvements to design skills, frontend engineering, animation, accessibility, performance, security and testing.

## Contribution principles

- Solve a clear, reproducible problem.
- Keep canonical skills portable and agent-neutral.
- Prefer actionable guidance over broad advice or framework-specific assumptions.
- Avoid unnecessary dependencies and duplicated instructions.
- Verify technical claims against authoritative sources.
- Respect third-party licenses and attribution requirements.
- Never commit credentials, secrets, private data or generated agent transcripts presented as real evidence.

## Contribution workflow

1. Check existing issues, pull requests and the skill index before starting.
2. Identify the user or engineering outcome the change should improve.
3. Inspect related skills, standards and stage guidance for overlap.
4. Make the smallest complete change and update affected cross-references.
5. Run the relevant validation and tests; record anything not run.
6. Open a focused pull request using the repository template.
7. Complete the [review checklist](.github/REVIEW_CHECKLIST.md) before requesting review.

## Authoring a skill

A canonical skill lives at `skills/<kebab-case-name>/SKILL.md`. It must:

- Use the exact filename `SKILL.md`.
- Start with valid YAML frontmatter containing `name`, `description` and `failure_mode_format`.
- Use a lowercase kebab-case `name` that exactly matches the parent directory.
- Describe both the task and the conditions that should activate the skill.
- State the intended outcome and relevant constraints.
- Provide an ordered, practical workflow with decision rules.
- Include verification criteria and honest limitations.
- Link to authoritative standards instead of duplicating long reference material.
- Remain agent-neutral; do not create vendor-specific copies of the skill body.

Read the complete [step-by-step skill authoring walkthrough](docs/adding-a-skill.md) before proposing a new skill.

### Common AI failure-mode section

Every skill must contain exactly one `## Common AI failure mode` section. It must describe one realistic mistake an AI agent could make while applying that particular skill, the concrete consequence, and an executable correction.

Choose the format that best fits the skill and declare it in YAML frontmatter:

| `failure_mode_format` | Required headings | Best fit |
|---|---|---|
| `failure-why-prevention` | **Failure**, **Why it matters**, **Prevention** | Implementation-facing skills with a clear mistake and corrective workflow |
| `anti-pattern-symptoms-why-correction` | **Anti-pattern**, **Symptoms**, **Why it matters**, **Correction** | Creative, diagnostic or process-facing skills where observable symptoms help identify the pattern |
| `hybrid` | A deliberate combination of the two structures | Only when both structures add distinct value without repeating the same guidance |

The validator accepts these three exact values. Do not invent aliases or use a format that does not match the section structure.

### Five-part content rubric

Review every proposed failure-mode section against all five checks:

1. **One realistic failure:** Names one identifiable agent mistake, not a vague category of poor quality.
2. **Concrete consequence:** Explains the effect on users, product behavior, correctness, accessibility, performance, security or business outcomes.
3. **Executable correction:** Gives a practical prevention, validation, recovery or correction action that an agent can follow.
4. **Skill-specific guidance:** The section is distinctive to this skill and cannot be pasted into another skill unchanged.
5. **No duplication:** Reuses and restructures existing failure-adjacent guidance instead of adding a parallel list or repeating instructions already present elsewhere in the skill.

A section is not complete because it has the right headings. The content must satisfy all five checks.

### Avoid parallel guidance

Before adding a failure-mode section, inspect the entire skill for existing headings such as `Anti-patterns`, `Common failures`, `Common issues`, `Pitfalls` or symptom lists. If relevant material already exists, consolidate it into the single required section and remove the redundant heading. Preserve useful engineering logic; do not delete material merely to shorten the file.

### Cross-references and indexes

When a skill is added or its scope changes:

- Add or update its entry in the correct category in `skills/README.md`.
- Update a stage index only when the skill is part of that stage's curated map.
- Link to relevant standards and authoritative references.
- Update tests or validation only when the repository's actual behavior or contract changes.
- Check links and references affected by a rename or moved file.
- Do not update unrelated skills or roadmap items as part of a focused skill contribution.

## Security contributions

Security recommendations must be supported by reliable, current sources. Do not introduce hardcoded credentials, insecure authentication examples, unsafe command execution, unverified security claims or vulnerable dependency configurations.

Report security vulnerabilities privately using the instructions in `SECURITY.md`.

## Pull requests

Use an imperative, specific title. Explain what changed, why it is needed, the scope, the verification performed and any known limitations. Explicitly disclose compatibility impact for existing CLI users, installed skill consumers and downstream repositories; identify breaking changes rather than leaving reviewers to infer them. Keep one logical change per pull request. Complete the [pull request review checklist](.github/REVIEW_CHECKLIST.md) and use the [pull request template](.github/pull_request_template.md).

## Validation

Use Node.js 22.12.0 or higher.

From the repository root:

```bash
npm run validate
npm run test:installer
npm run validate:consistency
npm run validate:skill-count
npm run validate:links
```

Run the checks relevant to the changed files. When adding or removing a canonical skill, update numeric inventory claims where they actually appear (`README.md` and `docs/index.html` at present), add or remove the catalog row in `skills/README.md`, and update a stage index only when the skill belongs in that stage's curated map. Do not add a numeric count to `package.json` or `skills/README.md`; `validate:consistency` scans those locations only if a count claim exists (including the package description). Run `npm run validate:consistency` and `npm run validate:skill-count` after inventory changes; run `npm run validate:links` after changing Markdown links. The `Validate Repository` workflow also runs these checks. State clearly what was not run. These commands do not prove live third-party agent discovery or browser behavior; do not claim those results without separate evidence.

For CLI development, `npm link` can expose the local `webcraft` executable without publishing the package. Test installs only in an empty disposable project directory. Remove the development link with `npm unlink --global webcraft-pro` from the package directory when finished.

## Licensing

By contributing, you agree that your contributions are provided under the repository's MIT license, subject to applicable third-party licensing requirements.
