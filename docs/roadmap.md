# WebCraft Pro — Roadmap

**Last updated:** 2026-12-06  
**Status:** Phase 1 content and validator gates complete; release-prep PR in review  
**Version:** v1.6.2 — GitHub release pending; npm package remains v1.6.1

---

## Guiding principles

1. Each phase ships as its own version; do not bundle later-phase work.
2. Keep verification claims tied to visible evidence.
3. Record phase status with checked/unchecked items, not progress percentages.
4. Defer side-quests to their assigned release.

---

## Release v1.6.2 — Failure-Mode Coverage

Scope: Phase 1 only.

- [x] Common AI failure-mode sections complete across all 44 canonical skills
- [x] All 44 sections manually assessed against the five-part Issue #12 content rubric; see [the file-by-file audit](release/v1.6.2-skill-rubric-audit.md)
- [x] Existing failure-adjacent material reviewed for consolidation rather than parallel duplication; see the audit's file-by-file notes
- [x] `failure_mode_format` front matter present on all 44 skills
- [x] Repository validator enforces the required key, three allowed values, and section heading
- [x] Validator tests cover accepted values and invalid/missing cases
- [x] Cross-batch failure-line differentiations verified
- [x] Issue #12 closed with state reason `completed` via PR #59
- [x] Issue #60 closed with state reason `completed` via PR #62
- [x] Carry-over gate reconciled in `docs/release/v1.6.2-checklist.md`
- [ ] Release-prep PR merged
- [ ] Git tag `v1.6.2` created on the release-prep merge commit
- [ ] GitHub Release published

**Verification boundary:** The validator enforces metadata and section presence; it does not mechanically prove the five content-rubric criteria. The manual file-by-file assessment is recorded in `docs/release/v1.6.2-skill-rubric-audit.md`. It is a documented repository review, not an independent second-human review or a mechanical CI assertion.

**Phase 1 completion date:** 2026-12-06 (content and validator gates complete; release publication follows the release-prep merge and tag).

**Release scope:** GitHub release only. The published npm package remains at `1.6.1`; no npm publication is included.

---

## Phase 2 — Skill Doctor / Agent Evidence

**Unit 2 status:** Evaluation harness prepared for review; real-agent runs are blocked on an external machine with authenticated Codex, Claude Code, and GitHub Copilot installations. No agent runs or compatibility verdicts are claimed in this environment.

- [ ] Skill Doctor diagnostics and JSON output (#15)
- [ ] External real-agent evaluation runs and reproducible evidence (#17; harness and handoff documented in `docs/eval/`)
- [ ] Extend diagnostics only where evaluation evidence justifies it

The evaluation protocol is frozen in `docs/agent-compatibility.md` at commit `6bfa7bdc13d3bb9a689fb34433edebb330fe22f7`. The harness does not close #17 or change any agent status; all three remain **Not tested** until real runs are recorded. External execution and browser evidence are still required.

---

## Later releases

### Adoption
- [ ] QuickStart/reference example or static skill explorer (#19)
- [ ] Landing-page polish (#23)
- [ ] Contributor-experience documentation

### Installer follow-up
- [ ] Safe manifest-owned uninstall and JSON reports (#29)

### Expansion
- [ ] HyperFrames Stage 09 (#32)

---

## Active work

| Workstream | Status | Notes |
|---|---|---|
| Phase 1 — failure-mode coverage | Complete | 44/44 skills; manual five-part rubric audit and validator work recorded |
| v1.6.2 release | In preparation | Release-prep PR, then tag and GitHub Release |
| Phase 2 — Skill Doctor / agent evidence | Harness prepared; external runs blocked | Authenticated agent runtimes and reproducible browser evidence required |
| Later adoption and expansion | Deferred | Separate releases |

---

## Release boundary

- Do not reopen issues #12 or #60.
- Keep #17 and #23 open as explicitly deferred carry-overs; do not pull them into v1.6.2.
- Do not publish npm version 1.6.2 as part of this GitHub release.
- Do not tag v1.6.2 before the release-prep PR merges.
- Do not begin Phase 2 or Phase 3 work before the v1.6.2 tag.
