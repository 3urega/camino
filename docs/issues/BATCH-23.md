# Issues for BATCH-23

- SPEC: [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- Batch: [BATCH-23](../batches/BATCH-23.md)
- Status: completed
- Publication: published

## List

- [x] BATCH-23-ISSUE-01 DF-05-01 and programs catalog read API
- [x] BATCH-23-ISSUE-02 Seven-program seed shells and minimum day structure
- [x] BATCH-23-ISSUE-03 SPEC-05 seed-wave plan and BATCH-23 evidence

## BATCH-23-ISSUE-01 DF-05-01 and programs catalog read API

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-23
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/39

### Result

**DF-05-01** is recorded under `docs/evidence/SPEC-05/batch-23/`. The API exposes **`GET /content/programs`** (or equivalent documented route) returning the seven published program slugs with display metadata and journey order. OpenAPI/contracts updated; existing `GET /content/programs/:slug` unchanged in behavior for `muladhara`.

### Scope

Author `df-05-01-minimum-loadable-day.md`. Implement list endpoint in `content.controller` / `content.service` backed by Prisma. Extend `@camino/contracts` and Zod schemas if needed. Stub `batch-23/README.md`.

### Out of scope

Seeding days 2–21 or full editorial for programs 2–7 (ISSUE-02). Admin, mobile Home wiring (BATCH-27).

### Contracts

`GET /content/programs` response type; OpenAPI tag `content`.

### Acceptance criteria

- [x] DF-05-01 document linked from batch-23 README.
- [x] List endpoint returns seven program entries after seed (ISSUE-02 may follow in same batch execution order; document contract independent of seed count until ISSUE-02 lands).
- [x] `muladhara` program detail still passes existing e2e/content tests or updated expectations documented.
- [x] `pnpm --filter @camino/api typecheck` and `lint` pass.

### Verification

API unit/e2e for list route; manual curl in evidence.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) DF-05-01, BATCH-23
- [BATCH-23](../batches/BATCH-23.md)
- [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-23-ISSUE-02 Seven-program seed shells and minimum day structure

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-23
- Depends on: BATCH-23-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/40

### Result

`pnpm db:seed` creates **seven programs** (chakra slugs aligned with mobile `ProgramId`) each with at least **one loadable day** per DF-05-01 (structure with modalities; Muladhara day 1 remains editorial from SPEC-04). Programs without client inventory use **Plan B** markers per DF-05-03 in evidence, not fake pedagogical mass text.

### Scope

Extend Prisma seed: program rows + day 1 skeleton for programs 2–7 where needed; preserve Muladhara day 1 content. Document seed commands and slug table in `issue-02-seven-program-seed.md`. Update content e2e to assert seven programs in list and each slug returns a day ordinal 1 with modalities length ≥ 1.

### Out of scope

Full 21×4 Muladhara (BATCH-24). Rich editorial programs 2–7 (BATCH-24/25). Mobile `programHasEditorialApi` expansion (BATCH-27).

### Contracts

None beyond seed data shape already in Prisma.

### Acceptance criteria

- [x] After migrate + seed, list API returns 7 programs.
- [x] Each program slug resolves day 1 with non-empty modalities array (DF-05-01).
- [x] Plan B programs flagged in evidence doc.
- [x] Root or API e2e updated and green.

### Verification

`pnpm db:seed`, curl list + sample day per slug; `pnpm test` filtered to content e2e if present.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- [chakraCatalog.ts](../../apps/mobile/features/home/catalog/chakraCatalog.ts)
- [df-05-01-minimum-loadable-day.md](../evidence/SPEC-05/batch-23/df-05-01-minimum-loadable-day.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-23-ISSUE-03 SPEC-05 seed-wave plan and BATCH-23 evidence

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-23
- Depends on: BATCH-23-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/41

### Result

`docs/evidence/SPEC-05/batch-23/seed-wave-plan.md` links BATCH-24/25 oleadas. BATCH-23 README indexes all evidence; BATCH-23 checklist issues marked complete; monorepo `pnpm lint` and `pnpm typecheck` recorded.

### Scope

Write seed-wave-plan (inherit SPEC-04 batch-17 pattern). Complete batch-23 README; close ISSUE-01–03 in this file; optional BATCH-23.md issue links with GitHub URLs after publish.

### Out of scope

BATCH-24 implementation. SPEC-05 CLOSURE (BATCH-28).

### Contracts

None.

### Acceptance criteria

- [x] seed-wave-plan.md references batches 24–25 scope.
- [x] Evidence table complete in batch-23 README.
- [x] Lint/typecheck documented with date.
- [x] All BATCH-23 issues Status completed in BATCH-23.md.

### Verification

Doc review; `pnpm lint`, `pnpm typecheck` at repo root.

### References

- [seed-wave-plan SPEC-04](../evidence/SPEC-04/batch-17/seed-wave-plan.md)
- [BATCH-23](../batches/BATCH-23.md)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-05, BATCH-23
- Operation: direct issue generation
- Publication: published
- Limitations: none

Seven programs listed, waves mapped, BATCH-23 issues by Turbotuga, [Codely](https://codely.com).