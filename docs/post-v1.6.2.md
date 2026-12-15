# Post-v1.6.2 Work

> This file lists work explicitly deferred from v1.6.2. Adding items is
> encouraged. Removing items requires a linked PR that completes the work.

This is the single repository-maintained parking lot for work explicitly deferred beyond v1.6.2. Items remain unchecked until delivered and verified in their assigned release.

## Completed review follow-ups

- [x] Retrieve and address all four HeyDeer review findings on PR #69; fixes merged in `b628e361cc6f6af7aa734eee1cdf4c74bc33ef0d` (independent-session CSS fixture, installer manifest allowance, explicit contrast/fallback scope boundary, and roadmap gate reconciliation).

## v1.6.3 — Quality tooling

- [ ] Skill Doctor validator extension
- [ ] Safe uninstall with JSON reports (#29), narrow scope only
- [ ] Real-agent compatibility evidence for at least one agent (#17)

## v1.7.0 — Adoption

- [ ] QuickStart onboarding (#19)
- [ ] Verified reference app or static skill explorer (#19)
- [ ] Landing-page polish (#23)
- [ ] Contributor-experience documentation

## Deferred migrations and housekeeping

- [ ] Preserve the prohibition on state-changing GET submissions in `forms-and-validation`; allow GET only for non-sensitive, read-only forms (HeyDeer Batch 2 review)

- [ ] Add `failure_mode_format` front-matter to all 44 skills and extend the validator (after Batch 4)
- [ ] Migrate native-button guidance into `accessible-components`
- [ ] Migrate DOM-selector guidance into `modern-css`
- [ ] Move render-side-effect guidance into the appropriate framework skill
- [ ] Move snapshot-as-accessibility-proof guidance into the appropriate testing skill
- [ ] Trim the redundant Why-matters passage in `component-engineering`

## v1.7.0+ expansion

- [ ] HyperFrames Stage 09

## Operating rule

Do not pull these items into v1.6.2 batches. Re-scope an item only through an explicit roadmap change, with its target release and rationale recorded here and in `docs/roadmap.md`.

## v1.7.0 candidate — UI Ecosystem Integration workstream

**Scope:** optional, framework-aware integrations for 17 tools currently
only partially covered by skill-level guidance.

**Coverage from analysis (17 tools):**
- Partial (skills exist, no integration): UI UX Pro Max, shadcn/ui, Radix UI,
  Tailwind CSS, Lucide, Motion, Magic UI, Floating UI, axe-core, Playwright
- Missing entirely: Penpot, cmdk, Sonner, Embla Carousel, dnd kit, Recharts,
  Storybook

**Per-integration deliverable:**
- Installation guidance
- When to use it / when not to
- Accessibility requirements
- Testing approach
- Fallback behavior

**Constraint:** every integration must preserve WebCraft Pro's framework-
agnostic design. No hard dependency on any single library.

**Pre-work before opening the tracking issue:**
- Confirm UI UX Pro Max source URL (currently unverified)
- Decide whether this is one tracking issue or 17 separate issues
- Decide whether the ten "partial" tools are integrations or just deeper
  skill guidance (different work, different effort)
