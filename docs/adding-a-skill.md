# Adding a skill: step-by-step walkthrough

This guide shows how to propose one canonical WebCraft Pro skill. It uses the existing `keyboard-focus` skill as a structural reference; it does not ask contributors to copy its task-specific content or modify existing skills.

## 1. Confirm the gap

Before creating a folder:

1. Search [the skill index](../skills/README.md) for an existing skill with the same responsibility.
2. Read the closest existing skill and the relevant stage index.
3. Read the applicable standard and primary references.
4. Check open issues and pull requests for planned or overlapping work.
5. Write one sentence describing the distinct task this skill will help an agent complete.

If the task is already covered, improve the existing skill rather than creating a duplicate.

## 2. Choose a name and location

Use a lowercase kebab-case name that describes the task, not a temporary implementation or vendor. Create:

```text
skills/<skill-name>/SKILL.md
```

The YAML `name` must exactly match the directory name. Keep the canonical skill body agent-neutral; agent-specific adapters belong in the repository's existing entry points, not in duplicate skill folders.

## 3. Write the frontmatter

The minimum metadata contract is:

```yaml
---
name: example-skill
description: Use when [specific task or trigger] to [intended outcome] while [important constraint].
failure_mode_format: failure-why-prevention
---
```

Keep the description concise and useful for skill discovery. It must explain both what the skill does and when an agent should activate it. The format value must be one of:

- `failure-why-prevention`
- `anti-pattern-symptoms-why-correction`
- `hybrid`

These are the exact values accepted by `scripts/validate-skills.mjs`.

## 4. Build the skill body

Use a structure appropriate to the task. A practical starting outline is:

```markdown
# Skill title

## Objective

State the outcome and boundaries.

## When to use

Describe concrete activation conditions and exclusions.

## Workflow

1. Inspect the current project and constraints.
2. Choose an approach using explicit decision rules.
3. Implement or review the work in focused steps.
4. Verify behavior against observable acceptance criteria.

## Engineering rules

- State mandatory constraints.
- Distinguish requirements from optional recommendations.
- Link to authoritative standards where needed.

## Verification

List concrete checks and what counts as passing.

## Limitations

State unsupported cases, prerequisites and uncertainty.

## Common AI failure mode

**Failure:** Describe one realistic mistake.

**Why it matters:** Explain the concrete user, product or engineering consequence.

**Prevention:** Give an executable correction or validation step.
```

This outline is a starting point, not a mandatory set of headings. Do not add sections that do not help the task. Prefer short, actionable instructions and progressive disclosure. Put supporting material in separate files only when it materially improves execution.

## 5. Choose the failure-mode structure

The repository supports three exact metadata values:

| Format | Required content | Use it when |
|---|---|---|
| `failure-why-prevention` | Failure, Why it matters, Prevention | A clear implementation mistake maps directly to its consequence and prevention |
| `anti-pattern-symptoms-why-correction` | Anti-pattern, Symptoms, Why it matters, Correction | A recognizable bad pattern is best diagnosed through observable symptoms |
| `hybrid` | A deliberate combination of both | Both structures add distinct value and can be combined without repetition |

The section must pass all five content checks:

1. One realistic, identifiable AI-agent failure.
2. A concrete consequence for a user, product, business or engineering outcome.
3. An executable correction, prevention, validation or recovery action.
4. Guidance specific to this skill, not generic text that could be pasted into another skill.
5. No duplicated failure list or parallel guidance.

### Reuse existing material

Search the entire skill before adding the section. If it already has `Anti-patterns`, `Common failures`, `Common issues`, `Pitfalls` or a symptom list, consolidate the relevant content into the single `## Common AI failure mode` section. Preserve valid guidance and remove the redundant heading/list. Do not append a second failure section.

## 6. Use keyboard-focus as a structural reference

Open [`skills/keyboard-focus/SKILL.md`](../skills/keyboard-focus/SKILL.md) and observe its structure:

- The frontmatter name matches the folder.
- The description states the task and activation conditions.
- The workflow uses concrete, ordered actions.
- Verification and completion criteria are observable.
- The failure-mode section names a specific failure, explains impact and gives corrective behavior.

Use it to understand the repository's level of specificity. Do not copy its focus-management instructions into an unrelated skill.

## 7. Add references and update indexes

- Cite primary sources such as W3C, OWASP, browser vendors and official framework documentation.
- Record exact versions when a recommendation depends on a version.
- Add the skill to the correct category in [`skills/README.md`](../skills/README.md) with an accurate purpose statement; this is a catalog row, not a numeric count.
- Update numeric inventory claims only where they appear (`README.md` and `docs/index.html` at present).
- Update a stage index only if the skill belongs in that stage's curated map.
- Do not add a numeric count to `package.json` or `skills/README.md`; the consistency check scans those locations only if a count claim exists (including the package description).
- Add or update tests only when a real validator or repository behavior changes.
- Check relative links after moving or renaming files.

Do not modify unrelated skills or the roadmap as part of a single-skill contribution.

## 8. Validate and open the pull request

From the repository root, run:

```bash
npm run validate
npm run test:installer
npm run validate:consistency
npm run validate:skill-count
npm run validate:links
```

Run the checks relevant to the files changed. For a new or removed skill, the consistency and catalog checks above are mandatory; for Markdown link changes, run the link checker. Record exact commands and results. If a check is not run, state why; never infer success from a different workflow.

Before requesting review:

1. Inspect the complete diff.
2. Complete [the pull request review checklist](../.github/REVIEW_CHECKLIST.md).
3. Fill in the repository [pull request template](../.github/pull_request_template.md).
4. Explain the problem, intended outcome, files changed, verification, limitations and any follow-up work.
5. Keep the pull request limited to one logical contribution.

A passing structural validator does not prove the skill is technically correct or that an external agent discovers it. Make only claims supported by the evidence you recorded.
