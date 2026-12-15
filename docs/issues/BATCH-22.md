# Issues for BATCH-22

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-22](../batches/BATCH-22.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-22-ISSUE-01 Android demo runbook and E2E evidence
- [x] BATCH-22-ISSUE-02 SPEC-04 closure report
- [x] BATCH-22-ISSUE-03 APPLICATION-CATALOG sync and batch governance closure

## BATCH-22-ISSUE-01 Android demo runbook and E2E evidence

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-22
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/36

### Result

Reviewers have a **single runbook** under `docs/evidence/SPEC-04/batch-22/` that reproduces the Muladhara **Android demo** (API + mobile): Home, activity day 1, optional media playback, local progress, and cold-start check. A PASS/FAIL table records agent verification (tooling) and a row for human device execution.

### Scope

Write `docs/evidence/SPEC-04/batch-22/demo-android-runbook.md` with prerequisites (`apps/api/.env`, migrate, seed), commands (`pnpm dev:api`, `pnpm dev:mobile`, emulator `10.0.2.2`), step-by-step UX path, and links to evidence batches 17–21. Update `batch-22/README.md`. Run `pnpm lint` and `pnpm typecheck` at repo root and note results in the runbook. Document blocking bugs only if found; fix minimal if demo is broken.

### Out of scope

CLOSURE-REPORT (ISSUE-02), APPLICATION-CATALOG edits (ISSUE-03), new product features, CI screenshot automation.

### Contracts

None.

### Acceptance criteria

- [x] Runbook exists and is indexed from batch-22 README.
- [x] Flow covers Home → activity day 1 → progress persistence restart per batch-21 checklist reference.
- [x] Root `pnpm lint` and `pnpm typecheck` results recorded.
- [x] PASS/FAIL table includes column for human Android run (may be PENDING).

### Verification

Root lint/typecheck; manual runbook walkthrough where environment allows.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) §6 resultado
- [BATCH-22](../batches/BATCH-22.md)
- [batch-21 issue-03](../evidence/SPEC-04/batch-21/issue-03-home-progress.md)
- [README](../../README.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-22-ISSUE-02 SPEC-04 closure report

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-22
- Depends on: BATCH-22-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/37

### Result

`docs/evidence/SPEC-04/CLOSURE-REPORT.md` exists with **COMPLETED** status, mapping all **six** SPEC-04 observable outcomes to evidence under batches 17–22 and STAGE-04 HOME docs. Monorepo lint/typecheck verification is cited with date.

### Scope

Author CLOSURE-REPORT following SPEC-03 closure structure: criteria table, batch index 17–22, verification commands, next planning pointer (STAGE-05). Link demo runbook from ISSUE-01. Mark this issue completed in `BATCH-22.md` when done.

### Out of scope

Changing SPEC-04 scope text, STAGE-04 planning file rewrites, APPLICATION-CATALOG (ISSUE-03).

### Contracts

None.

### Acceptance criteria

- [x] All six SPEC-04 § Resultado criteria have Pass + evidence link.
- [x] Batches 17–22 listed with status completed.
- [x] Lint/typecheck documented.
- [x] Issue Status completed in BATCH-22.md.

### Verification

Doc review against SPEC-04 § Resultado; `pnpm lint` and `pnpm typecheck`.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- [SPEC-03 CLOSURE](../evidence/SPEC-03/CLOSURE-REPORT.md)
- [demo-android-runbook](../evidence/SPEC-04/batch-22/demo-android-runbook.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-22-ISSUE-03 APPLICATION-CATALOG sync and batch governance closure

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-22
- Depends on: BATCH-22-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/38

### Result

**APPLICATION-CATALOG** reflects STAGE-04 **demo implemented** capabilities (Home product, activity day, API read muladhara day 1, local progress, media playback path) without claiming full MVP stages 06–08. BATCH-22 and SPEC-04 batch checklist are **completed**; `PROJECT-STATE` points to **complete_spec** or next stage planning; `WORKING-CONTEXT` updated.

### Scope

Edit `docs/02-architecture/APPLICATION-CATALOG.md` rows for mobile Home, activity, progress local, content read API, media reproduction (demo scope). Optional one-line cross-reference in `DOC-06-arquitectura-tecnica-v0.1.md` if a pointer is missing. Set `docs/batches/BATCH-22.md` to completed; SPEC-04 checklist BATCH-22 completed; update `docs/README.md` if BATCH-22 entry needed; `PROJECT-STATE.md` and `WORKING-CONTEXT.md`.

### Out of scope

Full catalog rewrite, admin CMS, STAGE-05 implementation, APK release.

### Contracts

None.

### Acceptance criteria

- [x] APPLICATION-CATALOG distinguishes **demo (SPEC-04)** vs **planificado** for out-of-scope tabs/sync.
- [x] BATCH-22 completed in batch file and SPEC checklist.
- [x] PROJECT-STATE `next_action` appropriate for post-SPEC-04 (e.g. `complete_spec` or `plan_next_stage`).
- [x] All BATCH-22 issues marked completed in BATCH-22.md.
- [x] Root lint/typecheck pass.

### Verification

`pnpm lint`, `pnpm typecheck`; doc diff review.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md)
- [CLOSURE-REPORT](../evidence/SPEC-04/CLOSURE-REPORT.md)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-22
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-22, demo traced and catalog honest, by Turbotuga keeping the vertical sealed, [Codely](https://codely.com).