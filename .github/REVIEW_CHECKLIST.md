# Pull request review checklist

Use this checklist for every substantive skill or documentation change. Mark each item Pass, Fail or N/A during review; explain every Fail or N/A. A heading or metadata value alone is not evidence of content quality.

## 1. Skill identity and activation

- [ ] The skill is in `skills/<kebab-case-name>/SKILL.md` and the filename is exactly `SKILL.md`.
- [ ] YAML frontmatter parses and contains `name`, `description` and a supported `failure_mode_format`.
- [ ] The name is lowercase kebab-case and matches both the parent directory and the skills index.
- [ ] The description states capability and activation conditions clearly.
- [ ] The workflow is actionable, ordered and appropriately portable.

## 2. Common AI failure-mode rubric

Assess all five criteria independently:

| # | Criterion | Reviewer question |
|---|---|---|
| 1 | Realistic failure | Does it identify one plausible, specific AI-agent mistake? |
| 2 | Concrete consequence | Does it explain the effect on a user, product, business, correctness, accessibility, performance or security outcome? |
| 3 | Executable correction | Does it provide a practical prevention, validation, recovery or correction action? |
| 4 | Skill specificity | Is the guidance distinctive to this skill rather than reusable unchanged in another skill? |
| 5 | No duplication | Does it consolidate existing failure-adjacent content without leaving a parallel list or repeating guidance? |

The declared format must match the section:

- `failure-why-prevention`: Failure / Why it matters / Prevention.
- `anti-pattern-symptoms-why-correction`: Anti-pattern / Symptoms / Why it matters / Correction.
- `hybrid`: use both structures only when each contributes distinct information and no duplication is introduced.

Do not approve a section that merely has all expected headings. Review the actual content against all five criteria.

## 3. Duplication and cross-reference review

- [ ] The reviewer searched the full skill for existing Anti-patterns, Common failures, Common issues, Pitfalls or symptom lists.
- [ ] Existing relevant content has been consolidated into the one required Common AI failure mode section.
- [ ] The skill does not duplicate another skill's workflow or a standard's normative text.
- [ ] `skills/README.md` contains the correct category and an accurate one-line purpose.
- [ ] Relevant stage indexes, standards and references are updated when the change affects them.
- [ ] Links use correct relative paths and resolve to the intended files.
- [ ] Renames and scope changes do not leave stale references.

## 4. Technical accuracy and evidence

- [ ] Technical claims are supported by authoritative, current references where needed.
- [ ] Examples are safe, internally consistent and suitable for the stated scope.
- [ ] Limitations and prerequisites are explicit.
- [ ] Automated validation is distinguished from manual review and live browser/agent evidence.
- [ ] Test and compatibility claims match recorded results; no evidence is inferred or fabricated.

## 5. Change quality and merge readiness

- [ ] The diff is focused; unrelated refactors and scope expansion are absent.
- [ ] Existing behavior and useful guidance are preserved unless a defect requires change.
- [ ] Required repository checks pass, or failures and omissions are explicitly dispositioned.
- [ ] The pull request explains what changed, why, verification, review coverage and remaining risks.
- [ ] Follow-up work is linked and deliberately deferred rather than silently added to scope.

## Review outcome

- Decision: Approve / Request changes / Comment
- Blocking findings:
- Non-blocking refinements:
- Evidence checked:
- Reviewer:
