# Issues for BATCH-05

- SPEC: [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- Batch: [BATCH-05](../batches/BATCH-05.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-05-ISSUE-01 Spike OpenAPI endpoints
- [x] BATCH-05-ISSUE-02 Mobile spike screen consumes API

## BATCH-05-ISSUE-01 Spike OpenAPI endpoints

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-05
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/1

### Result

The API exposes a documented OpenAPI schema at `/docs` and spike REST operations respond successfully via HTTP (read and write) against the local stack.

### Scope

Add a disposable `spike` module under `apps/api/src/` with at least one GET and one POST (or PUT) operation backed by trivial persistence or in-memory store, DTOs annotated for Swagger, e2e or supertest coverage for happy path, and export or note OpenAPI JSON under `docs/evidence/SPEC-02/batch-05/`. Wire the module in `app.module.ts` without changing product domain modules.

### Out of scope

React Native client, transactional Prisma flows (BATCH-10), auth, and pedagogical entities.

### Contracts

- OpenAPI document served at `/docs` on the API (existing Swagger setup in `apps/api/src/main.ts`).
- Spike HTTP routes under a `/spike` (or equivalent) prefix declared in this issue.

### Acceptance criteria

- [x] `GET` and `POST` (or `PUT`) spike endpoints return expected payloads when API and PostgreSQL (Docker) are running.
- [x] Swagger UI lists the spike operations with schemas.
- [x] Evidence folder contains at least one of: OpenAPI JSON export, curl transcript, or e2e log.

### Verification

From monorepo root: `pnpm --filter @camino/api test` (including new e2e if added), `pnpm --filter @camino/api typecheck`, `pnpm --filter @camino/api lint`. Manual: `curl` against local API per SPEC-02 BATCH-05 acceptance.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-05, RISK-02-01
- [BATCH-05](../batches/BATCH-05.md)
- [STACK](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) section 12
- [AGENTS.md](../../AGENTS.md)
- `apps/api/src/main.ts`, `apps/api/src/app.module.ts`

## BATCH-05-ISSUE-02 Mobile spike screen consumes API

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-05
- Depends on: BATCH-05-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/2

### Result

On Android (physical device or emulator documented in evidence), a spike screen fetches the API spike endpoint, displays success data, and shows a clear error state when the API is unreachable.

### Scope

Add a spike route or screen under `apps/mobile/app/` (e.g. dedicated tab or dev-only screen) that calls the BATCH-05 spike API using configurable base URL for LAN, handles loading/success/error UI, and records evidence (screenshot description or log path) in `docs/evidence/SPEC-02/batch-05/`. No Home or activity product UI.

### Out of scope

Skia, Reanimated validation (BATCH-06), offline cache (BATCH-09), and OpenAPI server changes beyond consuming existing spike routes.

### Contracts

None

### Acceptance criteria

- [x] Successful response from spike GET is visible on screen when API is reachable on the device network.
- [x] With API stopped or wrong host, user sees a non-crashing error message.
- [x] Evidence note added under `docs/evidence/SPEC-02/batch-05/` describing device and URL used.

### Verification

From monorepo root: `pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual run on Android per SPEC-02; root `pnpm typecheck` if workspace references change.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-05 ISSUE-02
- [BATCH-05](../batches/BATCH-05.md)
- [GLOBAL-PLAN](../planning/GLOBAL-PLAN.md) section 1 (API content, local progress)
- [AGENTS.md](../../AGENTS.md)
- `apps/mobile/app/`

## Record

- Source: SPEC-02, BATCH-05
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-05, ready for a green build, by Turbotuga on patrol (Turbotuga, [Codely](https://codely.com)'s mascot).