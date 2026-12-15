# Issues for BATCH-17

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-17](../batches/BATCH-17.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-17-ISSUE-01 Muladhara day-1 demo seed (four modalities)
- [x] BATCH-17-ISSUE-02 DF-04-01 and 21×4 seed wave roadmap
- [x] BATCH-17-ISSUE-03 Content API e2e and evidence for day demo

## BATCH-17-ISSUE-01 Muladhara day-1 demo seed (four modalities)

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-17
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/21

### Result

After running the documented seed command, `GET /content/programs/muladhara` and `GET /content/programs/muladhara/days/1` return **product-facing** Muladhara metadata and **day 1** with **four modalities** (`principiante`, `medio`, `avanzado`, `experto`) whose block titles and bodies are sourced from DOC-03.1 §4.1 (not SPEC-03 placeholder copy). Reviewers can diff against the previous two-modality fixture seed.

### Scope

Refactor or extend `apps/api/prisma/seed.ts` (or split into `seed/` modules) so the default seed loads the **day demo** described in SPEC-04. Map pedagogical structure to `EditorialBlockKind` values already in schema. Keep slug `muladhara` and ordinal `1` stable for mobile `content-api`. Attach media references where day-1 content implies AV; use existing `/media/muladhara/01/...` dev paths when no dedicated asset exists. Update program title/description to drop «fixture» wording.

### Out of scope

Days 2–21 seed data (ISSUE-02 plan only), HTTP contract changes (unless strictly required for parsing seeded rows — then minimal and in ISSUE-03), mobile UI, user progress tables.

### Contracts

None unless seed shape forces a non-breaking schema tweak (prefer none).

### Acceptance criteria

- [x] `pnpm db:seed` (or documented equivalent) is idempotent for the `muladhara` day-1 scope.
- [x] Day 1 exposes exactly four modalities in the API response.
- [x] Block text is traceable to DOC-03.1 day 1 (cite section paths in seed comments or evidence stub).
- [x] SPEC-03 spikes that rely on `muladhara` slug still resolve a program and day 1 after seed.

### Verification

`pnpm --filter @camino/api test` (content e2e if present), manual `curl` against `/content/programs/muladhara/days/1` after migrate + seed. Monorepo `pnpm typecheck`.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) DF-04-01 default day 1
- [BATCH-17](../batches/BATCH-17.md)
- [DOC-03.1](../00-product-definition/DOC-03.1.md) §4.1
- [modelo-pedagogico.md](../00-product-definition/modelo-pedagogico.md)
- `apps/api/prisma/seed.ts`, `apps/api/prisma/schema.prisma`
- [AGENTS.md](../../AGENTS.md)

## BATCH-17-ISSUE-02 DF-04-01 and 21×4 seed wave roadmap

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-17
- Depends on: BATCH-17-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/22

### Result

Engineering and product can read a short decision record **DF-04-01** (day 1 as E2E demo, how to add days 2–21) plus a **wave plan** (batch/issue-sized chunks) for approaching 21×4 without blocking the demo. The document lives under `docs/evidence/SPEC-04/batch-17/` and links from the batch evidence index.

### Scope

Write `docs/evidence/SPEC-04/batch-17/df-04-01-day-demo.md` confirming day **1** as demo default and DF-04-02 touchpoint for progress granularity (reference only). Add `seed-wave-plan.md` (or section) listing proposed oleadas (e.g. days 2–7, 8–14, 15–21) with dependencies on DOC-03.1 completeness and acceptance per wave. Note how `fundamentals` and fixtures differ from product seed if both must coexist briefly.

### Out of scope

Implementing additional days, API endpoints, mobile changes, DOC-03.1 edits.

### Contracts

None.

### Acceptance criteria

- [x] DF-04-01 is dated and linked from BATCH-17 evidence README or batch doc.
- [x] Wave plan states scope per oleada and explicit «not in BATCH-17» boundaries.
- [x] Plan B for partial DOC-03.1 days is documented (skip vs placeholder policy).

### Verification

Documentation review only; link check from `docs/batches/BATCH-17.md`.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) § Decisiones DF-04-01
- [BATCH-17](../batches/BATCH-17.md)
- [DOC-03.1](../00-product-definition/DOC-03.1.md) índice §4–§5
- [AGENTS.md](../../AGENTS.md)

## BATCH-17-ISSUE-03 Content API e2e and evidence for day demo

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-17
- Depends on: BATCH-17-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/23

### Result

Automated API tests assert the day-1 demo shape (four modalities, expected block kinds, media refs where seeded). A concise `docs/evidence/SPEC-04/batch-17/issue-03-api-verification.md` captures sample responses and the verification commands for Android/back-end developers.

### Scope

Update `apps/api/test/content.e2e-spec.ts` (and related) for four modalities and non-fixture titles. Extend `@camino/schemas` / OpenAPI only if the demo seed exposes fields the mobile will need for BATCH-18 (program summary, suggested day ordinal) — keep changes minimal and backward compatible. Document curl/examples in evidence.

### Out of scope

New routes beyond existing `GET programs/:slug` and `GET programs/:slug/days/:ordinal` unless SPEC-04 explicitly requires a new read model in this batch (default: no new routes).

### Contracts

OpenAPI / `packages/schemas` editorial DTOs — only if extended for demo payload.

### Acceptance criteria

- [x] `pnpm --filter @camino/api test` passes including updated content e2e.
- [x] Evidence file lists endpoints, seed command, and expected modality count.
- [x] `pnpm lint` and `pnpm typecheck` at repo root pass.

### Verification

`pnpm --filter @camino/api test`, root `pnpm typecheck`, `pnpm lint` per AGENTS.md.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) criterios 1–2 (API base)
- [BATCH-17](../batches/BATCH-17.md)
- `apps/api/src/content/`, `packages/schemas`, `packages/contracts`
- [BATCH-14](../issues/BATCH-14.md) ISSUE-03 pattern
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-17
- Operation: direct issue generation (SPEC-04 approved 2026-12-15)
- Publication: published
- Limitations: none

Issues for BATCH-17, ready for a green build, by 🐢 (Turbotuga™, [Codely](https://codely.com)’s mascot).