# Issues for BATCH-14

- SPEC: [SPEC-03](../specs/SPEC-03-product-foundations.md)
- Batch: [BATCH-14](../batches/BATCH-14.md)
- Status: completed
- Publication: published

## List

- [x] BATCH-14-ISSUE-01 Editorial content Prisma model and DF-03-04
- [x] BATCH-14-ISSUE-02 Minimal editorial seed fixture
- [x] BATCH-14-ISSUE-03 Content read API contracts and e2e

## BATCH-14-ISSUE-01 Editorial content Prisma model and DF-03-04

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-14
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/12

### Result

The API database has a migrated editorial subset (program, journey day/unit, modality, content blocks or activities, and media references using policy-relative paths) documented under DF-03-04. Reviewers can inspect `schema.prisma` and applied migrations without seed or HTTP routes yet.

### Scope

Record **DF-03-04** in `docs/evidence/SPEC-03/batch-14/` or a short engineering note linked from SPEC-03: chosen depth (MVP normalized vs explicit cut) and Plan B if STAGE-04 expands. Add Prisma models and a migration in `apps/api/prisma/` aligned to DOC-05 vocabulary (no user progress tables). Include timestamps and indexes on lookup fields (program slug/code, day ordinal). Media references store logical paths matching `{program}/{day}/{modality}/{type}/{version}` from MEDIA-ASSET-POLICY, not full URLs. Update `apps/api` Prisma client usage only as needed to compile after generate.

### Out of scope

Seed data (ISSUE-02), HTTP read routes (ISSUE-03), OpenAPI DTOs (ISSUE-03), mobile app, admin UI, Muladhara bulk import.

### Contracts

Database schema: new Prisma models/tables for editorial content read model.

### Acceptance criteria

- [x] DF-03-04 decision is written with chosen depth and Plan B reference.
- [x] `pnpm db:migrate:deploy` (or documented dev migrate) applies the new migration on a fresh or existing dev DB.
- [x] `pnpm --filter @camino/api db:generate` succeeds and API typecheck passes.
- [x] Schema covers at least: one program, days/units, modalities per day, blocks or activities, and optional media reference fields.

### Verification

From monorepo root: `pnpm --filter @camino/api typecheck`, `pnpm --filter @camino/api test` if unit tests touch Prisma module. Manual: `prisma migrate status` in `apps/api` after deploy.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-14, DF-03-04
- [BATCH-14](../batches/BATCH-14.md)
- [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md)
- [MEDIA-ASSET-POLICY.md](../03-engineering/MEDIA-ASSET-POLICY.md)
- `apps/api/prisma/schema.prisma`
- [AGENTS.md](../../AGENTS.md)

## BATCH-14-ISSUE-02 Minimal editorial seed fixture

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-14
- Depends on: BATCH-14-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/13

### Result

Running a documented seed command loads one test program (fixture «Muladhara-like» or equivalent slug), exactly one journey day with **at least two modalities** (e.g. principiante + another), blocks/activities with text placeholders, and media references pointing at existing BATCH-13 dev assets under `/media/...`.

### Scope

Add seed script under `apps/api/prisma/` or `apps/api/src/` (follow monorepo conventions) and wire `package.json` script (e.g. `db:seed`). Seed must be repeatable (upsert or clear fixture scope) and documented in `docs/evidence/SPEC-03/batch-14/issue-02-seed.md` with slug/ids and sample media paths. Reuse paths from `apps/api/public/media/muladhara/01/principiante/...` where they fit the model.

### Out of scope

HTTP endpoints (ISSUE-03), contracts package changes (ISSUE-03), mobile consumption, additional days or full 21-day program, user progress rows.

### Contracts

None (seed populates database schema from ISSUE-01).

### Acceptance criteria

- [x] Documented command seeds the fixture successfully on dev DB after migrations.
- [x] Database contains 1 program, 1 day, >=2 modalities for that day, and at least one media reference path compatible with ISSUE-02 media fixtures.
- [x] Evidence markdown lists fixture identifiers and how to re-run seed.

### Verification

`pnpm --filter @camino/api typecheck`. Manual or script: run seed then query via `prisma studio` or a one-off script to confirm row counts.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-14
- [BATCH-14](../batches/BATCH-14.md)
- [issue-02-dev-media-pipeline](../evidence/SPEC-03/batch-13/issue-02-dev-media-pipeline.md)
- ISSUE-01 Prisma models
- [AGENTS.md](../../AGENTS.md)

## BATCH-14-ISSUE-03 Content read API contracts and e2e

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-14
- Depends on: BATCH-14-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/14

### Result

With API running and seed applied, Swagger/OpenAPI documents read endpoints that return the test program and one journey day (including modalities and media references). Shared types live in `packages/contracts` (and Zod in `packages/schemas` if the API validates responses). E2e tests prove 200 responses and stable JSON shape against seeded data.

### Scope

Implement Nest module(s) for **read-only** content (no auth product user): at minimum endpoints to fetch the seeded program (by slug or id) and the seeded day with modalities/blocks. Export DTO/types from `packages/contracts`; align with `packages/schemas` where the repo already validates API payloads. Register routes in Swagger. Add `apps/api/test/content.e2e-spec.ts` (or similar) that assumes seed or seeds in `beforeAll`. Document sample curls in `docs/evidence/SPEC-03/batch-14/issue-03-read-api.md`.

### Out of scope

Mobile product shell (BATCH-15), write/update/delete editorial APIs, OpenAPI for admin, pagination for large catalogs, caching layer.

### Contracts

- OpenAPI-documented HTTP read API for editorial content (program + day).
- TypeScript types in `packages/contracts` for those responses.
- Zod schemas in `packages/schemas` if used for response validation.

### Acceptance criteria

- [x] Swagger at `/docs` shows the new read routes with schemas.
- [x] GET against seeded program and day returns 200 with modalities count >=2 and media reference fields present where seeded.
- [x] E2e spec passes in CI command `pnpm --filter @camino/api test:e2e`.
- [x] Evidence file lists example URLs and expected JSON fragments.

### Verification

From monorepo root: `pnpm lint`, `pnpm typecheck`, `pnpm --filter @camino/api test:e2e`. Manual: curl or browser with `pnpm dev:api` after migrate + seed.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) acceptance criterion 3
- [BATCH-14](../batches/BATCH-14.md)
- `packages/contracts/src/`, `packages/schemas/src/`
- `apps/api/src/`, existing spike OpenAPI patterns
- SPEC-02 CLOSURE (REST + OpenAPI GO)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-03, BATCH-14
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-14, from Prisma shapes to readable HTTP, charted by Turbotuga™ ([Codely](https://codely.com)'s mascot).