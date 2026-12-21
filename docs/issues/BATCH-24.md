# Issues for BATCH-24

- SPEC: [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- Batch: [BATCH-24](../batches/BATCH-24.md)
- Status: draft
- Publication: published

## List

- [ ] BATCH-24-ISSUE-01 Svadhisthana days 8–14 editorial seed (wave A)
- [ ] BATCH-24-ISSUE-02 Svadhisthana days 15–21 editorial seed (wave B)
- [ ] BATCH-24-ISSUE-03 Manipura editorial seed wave (program 3)
- [ ] BATCH-24-ISSUE-04 BATCH-24 evidence and Muladhara maintenance snapshot

## BATCH-24-ISSUE-01 Svadhisthana days 8–14 editorial seed (wave A)

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-24
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/42

### Result

After `pnpm db:seed`, `GET /content/programs/svadhisthana` lists **14** day ordinals with titles from approved inventory, and `GET .../days/8` through `.../days/14` each return **four modalities** with block structure consistent with days 1–7 (shared-on-principiante layout per DOC-03.2). Evidence records source fichas and trazability.

### Scope

Integrate **approved** day fichas for ordinals **8–14** into [DOC-03.2](../00-product-definition/DOC-03.2.md) §4 (or linked evidence under `docs/evidence/SPEC-05/batch-24/`). Add `svadhisthana-day-8.ts` … `svadhisthana-day-14.ts` following existing modules, wire `seed.ts`, extend content e2e smoke for the new range. Do **not** invent pedagogical copy: use client/product sources only. Skip ordinals without **Recibido** inventory per seed-wave skip policy.

### Out of scope

Svadhisthana 15–21 (ISSUE-02). Manipura (ISSUE-03). Muladhara re-seed 2–21. Mobile Home changes. Admin.

### Contracts

None (Prisma editorial shape unchanged).

### Acceptance criteria

- [x] DOC-03.2 §4 documents days 8–14 titles and seed module paths (or evidence fichas cite DOC update).
- [x] Seed creates editorial days 8–14 when inventory exists; `pnpm db:seed` idempotent for this range.
- [x] `GET /content/programs/svadhisthana` returns 14 days when all seven wave-A ordinals are seeded (fewer only if documented skip per ordinal).
- [x] Each seeded ordinal 8–14: modalities length ≥ 4, DF-05-01 structure valid.
- [ ] Content e2e updated and green for wave A (fix numeric sort en list test; ver evidencia batch-24).

### Verification

`pnpm db:seed`; `pnpm --filter @camino/api test:e2e -- content.e2e-spec`; `pnpm lint`; `pnpm typecheck` at monorepo root per [AGENTS.md](../../AGENTS.md).

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) BATCH-24
- [BATCH-24](../batches/BATCH-24.md)
- [seed-wave-plan](../evidence/SPEC-05/batch-23/seed-wave-plan.md) oleada A
- [DOC-03.2](../00-product-definition/DOC-03.2.md)
- [svadhisthana-day-7.ts](../../apps/api/prisma/seed/svadhisthana-day-7.ts), [seed.ts](../../apps/api/prisma/seed.ts)
- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-24-ISSUE-02 Svadhisthana days 15–21 editorial seed (wave B)

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-24
- Depends on: BATCH-24-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/43

### Result

`GET /content/programs/svadhisthana` lists **21** days when inventory allows; day **21** loads with four modalities and stage-appropriate closure text from approved fichas. Program 2 reaches full 21-day catalog in API matching product expectation for Svadhisthana.

### Scope

Same pattern as ISSUE-01 for ordinals **15–21**: DOC-03.2 §4 + seed modules + `seed.ts` + e2e. Preserve days 1–14 from ISSUE-01. Record editorial dependencies for any skipped ordinal.

### Out of scope

Manipura (ISSUE-03). Programs 4–7 (BATCH-25). Refactoring shared seed helpers unless required for days 15–21.

### Contracts

None.

### Acceptance criteria

- [ ] Days 15–21 fichas documented in DOC-03.2 or batch-24 evidence with trazability.
- [ ] After seed, svadhisthana program lists up to 21 ordinals per seeded set.
- [ ] Day 21 response includes non-empty modalities and identifiable closure content from source ficha.
- [ ] E2e covers at least list length and spot-check days 15 and 21.
- [ ] No regression on days 1–14 tests.

### Verification

`pnpm db:seed`; content e2e; root `pnpm lint` and `pnpm typecheck`.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- [BATCH-24](../batches/BATCH-24.md)
- [seed-wave-plan](../evidence/SPEC-05/batch-23/seed-wave-plan.md) oleada B
- [DOC-03.2](../00-product-definition/DOC-03.2.md)
- Existing `svadhisthana-day-*.ts` modules

## BATCH-24-ISSUE-03 Manipura editorial seed wave (program 3)

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-24
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/44

### Result

Program slug `manipura` exposes **editorial** jornadas (not Plan B placeholders) for every ordinal seeded from approved inventory, with at least **day 1** replaced by real pedagogical structure when a ficha exists; evidence documents ordinals still on Plan B or skip per DF-05-03.

### Scope

Add manipura seed modules (pattern: `muladhara` / `svadhisthana` / existing `plan-b-program-day-1.ts` replacement) for ordinals present in product inventory. Update `seed.ts` to load manipura editorial days instead of Plan B shell where content exists. Extend e2e for `manipura` day payloads. If no client fichas exist yet, deliver **editorial-dependency** evidence and keep Plan B only for ordinals without Recibido content (do not fake DOC-03 mass text).

### Out of scope

Full 21×4 manipura in one issue. Programs 4–7. Admin import UI.

### Contracts

None.

### Acceptance criteria

- [ ] `GET /content/programs/manipura` day list reflects seeded ordinals (minimum 1).
- [ ] Seeded manipura days pass DF-05-01 (modalities ≥ 1 per day; four when full modality fichas exist).
- [ ] Plan B markers removed from seeded ordinals in evidence; remaining Plan B documented with DF-05-03.
- [ ] Content e2e includes manipura assertions updated from Plan B copy where replaced.

### Verification

`pnpm db:seed`; content e2e; `pnpm lint`; `pnpm typecheck`.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) DF-05-03
- [plan-b-program-day-1.ts](../../apps/api/prisma/seed/plan-b-program-day-1.ts)
- [issue-02-seven-program-seed.md](../evidence/SPEC-05/batch-23/issue-02-seven-program-seed.md)
- [seed-wave-plan](../evidence/SPEC-05/batch-23/seed-wave-plan.md) oleada D
- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)

## BATCH-24-ISSUE-04 BATCH-24 evidence and Muladhara maintenance snapshot

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-24
- Depends on: BATCH-24-ISSUE-01, BATCH-24-ISSUE-02, BATCH-24-ISSUE-03
- GitHub: https://github.com/3urega/camino/issues/45

### Result

`docs/evidence/SPEC-05/batch-24/README.md` indexes wave outcomes, editorial dependencies, and Muladhara **no re-seed** confirmation (21×4 already in repo). BATCH-24 issues and batch marked completed; SPEC-05 checklist BATCH-24 `completed`; root lint/typecheck recorded with date.

### Scope

Author batch-24 evidence README and short `muladhara-maintenance-snapshot.md` (status vs CONTENT-DATABASE-AUDIT, e2e still green on MUL 1–21). Close ISSUE-01–04 in this file. Update [BATCH-24.md](../batches/BATCH-24.md) to `completed`. No new seed unless ISSUE-01–03 left regression fixes.

### Out of scope

BATCH-25 implementation. SPEC-05 CLOSURE (BATCH-28). Mobile/admin.

### Contracts

None.

### Acceptance criteria

- [ ] Evidence folder indexes ISSUE-01–03 artifacts and dependency gaps.
- [ ] Muladhara snapshot states 1–21 editorial seed unchanged unless linked patch issues exist.
- [ ] `pnpm lint` and `pnpm typecheck` OK documented.
- [ ] All BATCH-24 issues Status completed in this document.

### Verification

`pnpm lint`; `pnpm typecheck` at repo root per AGENTS.md.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- [BATCH-24](../batches/BATCH-24.md)
- [batch-23 seed-wave-plan](../evidence/SPEC-05/batch-23/seed-wave-plan.md)
- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)
- [PROJECT-STATE.md](../governance/continuity/PROJECT-STATE.md)

## Record

- Source: SPEC-05, BATCH-24
- Operation: direct issue generation
- Publication: published
- Limitations: Svadhisthana days 8–21 and Manipura fichas marked pending in DOC-03.2; ISSUE-01–03 require approved inventory before full pedagogical seed.

Issues for BATCH-24, ready for a green build, by 🐢 💨 (Turbotuga™, [Codely](https://codely.com)’s mascot).