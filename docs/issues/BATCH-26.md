# Issues for BATCH-26

- SPEC: [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- Batch: [BATCH-26](../batches/BATCH-26.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-26-ISSUE-01 DF-05-02 and admin programs catalog (read)
- [x] BATCH-26-ISSUE-02 Editorial day detail browser in admin
- [x] BATCH-26-ISSUE-03 Constrained editorial PATCH API and admin save flow
- [x] BATCH-26-ISSUE-04 Editorial ops runbook and BATCH-26 evidence closure

## BATCH-26-ISSUE-01 DF-05-02 and admin programs catalog (read)

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-26
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/46

### Result

**DF-05-02** is recorded under `docs/evidence/SPEC-05/batch-26/`. `apps/admin` shows a **programs catalog** page listing all published programs from `GET /content/programs` (title, slug, journey order) with navigation affordance to drill into a program. Errors when API is down are visible without crashing the app.

### Scope

Author `df-05-02-admin-minimum-scope.md` (read paths, acotted write boundaries, dev-only posture). Replace the placeholder home with an app shell: programs list route, `NEXT_PUBLIC_API_URL` wiring, shared fetch helper. Link programs to a program detail stub route (days list may be empty shell until ISSUE-02). Stub `docs/evidence/SPEC-05/batch-26/README.md`.

### Out of scope

Day/block detail UI (ISSUE-02). Write API or edit forms (ISSUE-03). Auth/RBAC. Mobile changes.

### Contracts

None (consumes existing `GET /content/programs` response from `@camino/contracts`).

### Acceptance criteria

- [x] DF-05-02 evidence doc linked from batch-26 README.
- [x] Admin programs page renders seven programs after `pnpm db:seed` and `pnpm dev:api`.
- [x] Failed fetch shows a recoverable error state (retry or message).
- [x] `pnpm --filter @camino/admin lint` and `typecheck` pass.

### Verification

Manual: `pnpm dev:admin` + `pnpm dev:api`, open `:3001`. Root `pnpm lint` / `pnpm typecheck` if shared packages touched.

### References

- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) DF-05-02, BATCH-26
- [BATCH-26](../batches/BATCH-26.md)
- [issue-01-programs-catalog.md](../evidence/SPEC-05/batch-26/issue-01-programs-catalog.md)
- [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md) section 7
- [apps/admin/app/programs/page.tsx](../../apps/admin/app/programs/page.tsx)
- [content.controller.ts](../../apps/api/src/content/content.controller.ts)
- [AGENTS.md](../../AGENTS.md)

## BATCH-26-ISSUE-02 Editorial day detail browser in admin

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-26
- Depends on: BATCH-26-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/47

### Result

From admin, an editor can open a **program**, see its **day ordinals** from `GET /content/programs/:slug`, and open a **day detail** view showing modalities and blocks (kind, title, body preview) from `GET /content/programs/:slug/days/:ordinal`. This demonstrates the full read path for one typical correction workflow before write (ISSUE-03).

### Scope

Program detail page with days table/list. Day detail page: modalities accordion or sections, blocks sorted by `sortOrder`, truncated body with expand. Reuse existing public content read endpoints (no new read contracts unless OpenAPI tag needs admin note). Basic styling consistent with admin shell from ISSUE-01.

### Out of scope

PATCH/save (ISSUE-03). Block-level rich text editor. Media upload UI (document in ISSUE-04 runbook only).

### Contracts

None.

### Acceptance criteria

- [x] `muladhara` program shows 21 days; opening day 2 shows four modalities and block titles matching API payload.
- [x] `manipura` day 1 loads Plan B content without admin crash.
- [x] Navigation: programs list -> program -> day -> back links work.
- [x] Admin lint/typecheck pass.

### Verification

Manual against seeded DB; optional curl cross-check for one day. `pnpm lint` / `pnpm typecheck` at root.

### References

- [issue-02-day-detail-browser.md](../evidence/SPEC-05/batch-26/issue-02-day-detail-browser.md)
- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)
- [content.service.ts](../../apps/api/src/content/content.service.ts)
- [BATCH-26](../batches/BATCH-26.md)
- [AGENTS.md](../../AGENTS.md)

## BATCH-26-ISSUE-03 Constrained editorial PATCH API and admin save flow

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-26
- Depends on: BATCH-26-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/48

### Result

API exposes **dev-scoped PATCH** routes to update acotted editorial fields (at minimum: day `title`; block `title` and `body` by block id). Admin day detail allows **edit and save** for those fields with success/error feedback. Changes persist in PostgreSQL and appear on subsequent mobile `GET` for the same slug/ordinal.

### Scope

Nest module or controller (e.g. `admin/content` or `content/admin`) with Zod validation via `@camino/schemas`. Guard: only when `NODE_ENV` is not `production` or explicit `ADMIN_WRITE_ENABLED` env (document in DF-05-02). Prisma updates on `EditorialDay` / `EditorialContentBlock`. Admin UI: inline edit on day detail for permitted fields, save action, invalidation/refresh. API e2e or integration test for one happy-path PATCH.

### Out of scope

Create/delete days or modalities. Bulk import. Publishing workflow. Mobile app changes beyond verifying read reflects DB.

### Contracts

New PATCH route(s) documented in OpenAPI; request/response DTOs in `@camino/contracts` if shared.

### Acceptance criteria

- [x] PATCH documented in OpenAPI/Swagger under admin or content tag.
- [x] Admin saves a block body change; `GET .../days/:ordinal` returns updated text.
- [x] Production-safe default: write disabled without env flag (test or doc).
- [x] Content or admin e2e/integration test green; root lint/typecheck pass.

### Verification

`pnpm --filter @camino/api test:e2e` (new or extended spec); manual admin save on `muladhara` day 2 block.

### References

- [issue-03-editorial-patch-save.md](../evidence/SPEC-05/batch-26/issue-03-editorial-patch-save.md)
- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) DF-05-02
- [DOC-05-modelo-de-informacion.md](../01-domain/DOC-05-modelo-de-informacion.md)
- [prisma schema](../../apps/api/prisma/schema.prisma)
- [AGENTS.md](../../AGENTS.md)

## BATCH-26-ISSUE-04 Editorial ops runbook and BATCH-26 evidence closure

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-26
- Depends on: BATCH-26-ISSUE-03
- GitHub: https://github.com/3urega/camino/issues/49

### Result

`docs/evidence/SPEC-05/batch-26/editorial-ops-runbook.md` describes **typical dev operations**: `pnpm db:seed`, migrate deploy, `media:sync-fixtures`, when to prefer seed vs admin PATCH, and smoke checks after content changes. BATCH-26 README indexes ISSUE-01–04; batch and issues marked completed; SPEC-05 checklist BATCH-26 `completed`; root lint/typecheck dated in evidence.

### Scope

Runbook + completion evidence `issue-04-batch-closure.md`. Update `docs/issues/BATCH-26.md` checkboxes and Status. Update `BATCH-26.md` batch status. Optional: short APPLICATION-CATALOG §7 note pointing to admin routes (pointer only, no full catalog rewrite).

### Out of scope

BATCH-27 mobile. BATCH-25 seed. SPEC-05 CLOSURE (BATCH-28).

### Contracts

None.

### Acceptance criteria

- [x] Runbook linked from batch-26 README and admin README or AGENTS pointer.
- [x] One documented **correction or import** path demonstrated (admin PATCH from ISSUE-03 and/or seed command).
- [x] `pnpm lint` and `pnpm typecheck` OK recorded with date.
- [x] All BATCH-26 issues Status completed in this document.

### Verification

`pnpm lint`; `pnpm typecheck` at repo root per AGENTS.md.

### References

- [editorial-ops-runbook.md](../evidence/SPEC-05/batch-26/editorial-ops-runbook.md)
- [issue-04-batch-closure.md](../evidence/SPEC-05/batch-26/issue-04-batch-closure.md)
- [MEDIA-ASSET-POLICY.md](../03-engineering/MEDIA-ASSET-POLICY.md)
- [README.md](../../README.md) database section
- [BATCH-26](../batches/BATCH-26.md)
- [PROJECT-STATE.md](../governance/continuity/PROJECT-STATE.md)

## Record

- Source: SPEC-05, BATCH-26
- Operation: direct issue generation
- Publication: published
- Limitations: BATCH-25 editorial wave deferred; admin auth is dev-local per DF-05-02 default

Issues for BATCH-26, ready for a green build, by Turbotuga on a calm morning stretch (Turbotuga, [Codely](https://codely.com)).