# Issues for BATCH-13

- SPEC: [SPEC-03](../specs/SPEC-03-product-foundations.md)
- Batch: [BATCH-13](../batches/BATCH-13.md)
- Status: completed
- Publication: published

## List

- [x] BATCH-13-ISSUE-01 Media asset policy and DF-03-01
- [x] BATCH-13-ISSUE-02 Dev HTTPS media pipeline and sample assets
- [x] BATCH-13-ISSUE-03 Android E2E media consumption in mobile

## BATCH-13-ISSUE-01 Media asset policy and DF-03-01

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-13
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/9

### Result

A single media policy document describes path/ID conventions (`{program}/{day}/{modality}/{type}/{version}`), target formats, original vs processed vs published stages, and cache rules (metadata/text vs AV streaming). Decision **DF-03-01** records the chosen dev storage approach and production candidate (or explicit Plan B).

### Scope

Add policy under `docs/03-engineering/` or `docs/evidence/SPEC-03/batch-13/` (pick one primary path, link from `docs/03-engineering/README.md` if used). Cover dev vs production storage options from SPEC-03 DF-03-01 table. Align vocabulary with DOC-05 media references without implementing Prisma yet.

### Out of scope

API static hosting implementation (ISSUE-02), mobile players (ISSUE-03), BATCH-14 content model, admin upload UI.

### Contracts

None

### Acceptance criteria

- [x] Policy markdown exists and is linked from `docs/batches/BATCH-13.md` or SPEC-03 evidence index.
- [x] DF-03-01 has a recorded decision (value + Plan B if production TBD).
- [x] Cache section states MVP: no bulk AV download; streaming + local cache rules for metadata.

### Verification

Manual review of the policy doc. From monorepo root: `pnpm lint` and `pnpm typecheck` (no regression from doc-only change).

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-13, DF-03-01
- [BATCH-13](../batches/BATCH-13.md)
- [STAGE-03](../planning/stages/STAGE-03.md) §2
- [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md) multimedia concepts
- [AGENTS.md](../../AGENTS.md)

## BATCH-13-ISSUE-02 Dev HTTPS media pipeline and sample assets

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-13
- Depends on: BATCH-13-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/10

### Result

With `pnpm dev:api` running, at least one **image**, **audio**, and **video** test asset are reachable over HTTPS/HTTP at stable URLs following the policy paths. A documented script or procedure explains how to add or refresh test assets in dev.

### Scope

Implement dev static media hosting in `apps/api` (e.g. `public/media/` or Nest static module) using paths from ISSUE-01. Add committed or generated sample files within reasonable size limits. Document curl or browser URLs in `docs/evidence/SPEC-03/batch-13/`. Optional small npm/pnpm script under `scripts/` or `apps/api` package scripts.

### Out of scope

Mobile consumption (ISSUE-03), Prisma media references (BATCH-14), signed URLs production, transcoding pipeline.

### Contracts

None (OpenAPI content URLs may be added in BATCH-14)

### Acceptance criteria

- [x] Three media types (image, audio, video) return 200 when fetched from localhost API base in dev.
- [x] Evidence markdown lists exact URLs and sample fetch commands.
- [x] Procedure section explains where files live and how to replace them.

### Verification

`pnpm --filter @camino/api typecheck`, `pnpm --filter @camino/api test` or `test:e2e` if extended. Manual: curl each URL while API is up.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-13
- [BATCH-13](../batches/BATCH-13.md)
- [issue-02 evidence](../evidence/SPEC-03/batch-13/issue-02-dev-media-pipeline.md)
- ISSUE-01 policy document
- `apps/api/src/`, `README.md` dev section
- [AGENTS.md](../../AGENTS.md)

## BATCH-13-ISSUE-03 Android E2E media consumption in mobile

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-13
- Depends on: BATCH-13-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/11

### Result

Spike **Media API** (`/spikes/media-api`) loads image, audio, and video from API `/media` fixtures via `getBatch13MediaFixtureUrls`, configurable base URL, expo-audio/expo-video on native. Evidence: [issue-03-android-media-e2e.md](../evidence/SPEC-03/batch-13/issue-03-android-media-e2e.md).

### Scope

Use existing **expo-audio** / **expo-video** patterns from SPEC-02 spikes where useful. Base URL from existing mobile env helpers. No product activity screen or editorial content from API JSON.

### Out of scope

BATCH-14 jornada payload, offline persistence of AV files, BATCH-15 API client abstraction beyond minimal fetch of URLs.

### Contracts

None

### Acceptance criteria

- [x] Screen reachable in Expo dev build and lists the three media types with load status.
- [x] Image renders; audio and video play using URLs from ISSUE-02 evidence (not third-party hotlink except if policy allows fallback documented).
- [x] Evidence file under `docs/evidence/SPEC-03/batch-13/` with Android manual check.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual Android session with `pnpm dev:api` + `pnpm dev:mobile`.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) acceptance criteria 2 and 5
- [CLOSURE-REPORT](../evidence/SPEC-02/CLOSURE-REPORT.md)
- `apps/mobile/app/(tabs)/spikes/spike-audio.tsx`, `spike-video` routes
- `apps/mobile/lib/api-base-url.ts`
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-03, BATCH-13
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-13, from policy to pixels on Android, by Turbotuga drafting in cyan (Turbotuga™, [Codely](https://codely.com)'s mascot).