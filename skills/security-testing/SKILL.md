---
name: security-testing
description: Use when planning application security tests, reviewing dependencies and build pipelines, adding static or dynamic analysis, or preparing a secure release checklist.
failure_mode_format: hybrid
---

# Security Testing and Supply Chain

## Objective

Build layered security verification into development and CI. Findings must be reproducible, prioritized and tied to remediation rather than treated as scanner output alone.

## Testing layers

1. **Code review and threat modeling:** inspect trust boundaries, authorization, input handling, secrets and risky design decisions.
2. **Static analysis:** use language-aware SAST and security linters for supported stacks.
3. **Dependency analysis:** detect vulnerable direct and transitive packages; review advisories and upgrade paths.
4. **Secret scanning:** detect credentials in current files and history where supported; rotate exposed values.
5. **Dynamic testing:** test a deployed non-production environment for authentication, authorization, injection, misconfiguration and business-flow abuse.
6. **API testing:** cover object/function/property authorization, rate limits, schemas, replay and resource exhaustion.
7. **Configuration review:** check headers, TLS, CORS, cookies, storage, network exposure and production debug settings.
8. **Release verification:** retest fixes, record exceptions and confirm monitoring and rollback procedures.

## GitHub repository controls

Use available repository features proportionate to the project:
- Dependabot alerts and version updates.
- Dependency review for pull requests where supported.
- CodeQL for supported languages.
- Secret scanning and push protection where available on the repository plan and visibility.
- Minimal GitHub Actions permissions and pinned third-party actions.
- Protected deployment environments and required reviews for sensitive releases.

Do not claim a feature is enabled until the repository settings and workflow confirm it. Distinguish alerting from blocking enforcement.

## CI design

- Run security checks on pull requests and the default branch.
- Avoid executing untrusted fork code with privileged tokens or secrets.
- Use read-only GITHUB_TOKEN permissions unless a job requires a documented write scope.
- Pin actions to full commit SHAs and review updates.
- Fail on actionable high-confidence findings according to an explicit policy; triage noisy findings instead of blanket suppression.
- Keep scan artifacts free of credentials and personal data.

## Finding triage

Record affected component, vulnerable version or code path, exploit preconditions, impact, severity rationale, remediation, owner, due date and retest evidence. Verify reachability and actual exposure before downgrading a scanner finding.


## Common AI failure mode

**Failure:** An agent treats enabled security scanners or green CI checks as evidence that relevant attack paths and runtime configurations have been tested.

**Why it matters:** Static analysis, dependency alerts, and secret scanning cover only specific classes of risk. They do not prove that authorization, business logic, deployed configuration, or runtime behavior is secure.

**Symptoms:**
- A release report lists tools enabled but does not identify routes, roles, APIs, or attack cases exercised.
- A clean SAST or dependency scan is described as a complete security test.
- Dynamic tests, tenant-boundary checks, or configuration reviews are absent without being disclosed.
- CI status is presented as proof that a production control is enabled or enforced.

**Prevention:** Define a test plan from the threat model and application risk. Combine code review, static analysis, dependency and secret checks, dynamic testing in authorized non-production environments, API authorization tests, and configuration review as applicable. Verify repository settings and workflow behavior before claiming controls are enabled. Record coverage, skipped tests, findings, exceptions, and retest evidence.

## Completion criteria

Security checks run at defined lifecycle points, high-risk findings have owners and retest evidence, dependency and secret exposure are reviewed, and repository controls are described accurately.
