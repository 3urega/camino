# Issues for BATCH-16

- SPEC: [SPEC-03](../specs/SPEC-03-product-foundations.md)
- Batch: [BATCH-16](../batches/BATCH-16.md)
- Status: completed
- Publication: published

## List

- [x] BATCH-16-ISSUE-01 Fundamentals screen: editorial day from API
- [x] BATCH-16-ISSUE-02 Persistence demo and editorial media on Fundamentals
- [x] BATCH-16-ISSUE-03 SPEC-03 closure, evidence, and architecture docs

## BATCH-16-ISSUE-01 Fundamentals screen: editorial day from API

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-16
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/18

### Result

The product **Fundamentos** route (`apps/mobile/app/(tabs)/fundamentals.tsx`) loads the seeded editorial program and day 1 from the content read API (via `content-api` + cache) and renders modalities and blocks with BATCH-12 UI primitives and BATCH-15 async states (loading, error, empty, stale cache when applicable). The flow is reachable from **Inicio** without opening the Spikes hub.

### Scope

Replace the BATCH-15 stub with a real screen: fetch `muladhara` program summary and day ordinal `1` using existing `fetchEditorialProgram` / `fetchEditorialDay`. Map contract fields to readable UI (program name, day title, modality labels, block titles/bodies). Wire loading, error (including API off / bad base URL), and empty guards using `components/states/`. Optional pull-to-refresh or retry using existing patterns. Document manual steps under `docs/evidence/SPEC-03/batch-16/issue-01-fundamentals-api.md`.

### Out of scope

Persistence demo (ISSUE-02), inline image/audio/video playback (ISSUE-02), DOC-06 closure edits (ISSUE-03), new API routes, seed changes.

### Contracts

None (consumes existing `packages/contracts` content DTOs only).

### Acceptance criteria

- [x] From **Inicio**, user opens Fundamentos and sees loading then editorial content for program `muladhara` day `1` when API is running and seeded.
- [x] With API stopped after a successful load, user can still see cached content or a documented error path without crash.
- [x] At least two modalities from the fixture are visibly listed with their blocks.
- [x] Evidence file describes dev setup (`dev:api`, `db:seed`, `dev:mobile`) and navigation path.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual Android or emulator: navigation Inicio → Fundamentos with API on/off scenarios per evidence.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-16, acceptance criteria 3, 5, 6
- [BATCH-15](../batches/BATCH-15.md) content client and states
- [issue-03 read API](../evidence/SPEC-03/batch-14/issue-03-read-api.md)
- `apps/mobile/lib/content-api.ts`, `apps/mobile/lib/content-cache.ts`, `apps/mobile/components/states/`
- [AGENTS.md](../../AGENTS.md)

## BATCH-16-ISSUE-02 Persistence demo and editorial media on Fundamentals

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-16
- Depends on: BATCH-16-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/20

### Result

Fundamentos demonstrates **local persistence** (a user-visible value survives killing and relaunching the app) and shows **at least one editorial media reference** from the day payload resolved to a reachable HTTPS URL on the API (image preview or tappable link per existing mobile media helpers from BATCH-13 spikes or a small shared helper).

### Scope

Add a focused demo on Fundamentos: e.g. persist «last viewed day ordinal» or a short user note via `preferences` / `local-store`, display it on return, and document restart verification in `docs/evidence/SPEC-03/batch-16/issue-02-persistence-media.md`. For media: read `mediaRefs` from the loaded day response, build URL with `api-base-url` + `/media/` + relative path policy, show image thumbnail (expo-image) or labeled link; handle missing asset with empty/error state without crash.

### Out of scope

Offline binary download, new media pipeline, user progress in API, Muladhara Home Skia, SPEC closure docs (ISSUE-03).

### Contracts

None.

### Acceptance criteria

- [x] User action on Fundamentos writes a value to local storage; after force-stop and reopen, the value is shown again.
- [x] At least one seeded `mediaRefs` entry is presented with a working HTTPS URL when API serves `/media` fixtures.
- [x] Evidence includes restart steps and media URL example.
- [x] Mobile typecheck and lint pass.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: persistence restart test; open media URL or see rendered image on device/emulator with `pnpm dev:api`.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) criteria 2, 4, 5
- [MEDIA-ASSET-POLICY](../03-engineering/MEDIA-ASSET-POLICY.md)
- [issue-01 DF-03-02](../evidence/SPEC-03/batch-15/issue-01-df-03-02-persistence.md)
- [BATCH-13 evidence](../evidence/SPEC-03/batch-13/)
- `apps/mobile/lib/local-store.ts`, `apps/mobile/lib/preferences.ts`, `apps/mobile/lib/api-base-url.ts`

## BATCH-16-ISSUE-03 SPEC-03 closure, evidence, and architecture docs

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-16
- Depends on: BATCH-16-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/19

### Result

SPEC-03 is **closed** with a traceable checklist: `docs/evidence/SPEC-03/CLOSURE-REPORT.md` (or `batch-16/spec-03-closure.md`) maps each acceptance criterion to evidence paths; BATCH-16 and SPEC-03 batch checklist marked `completed`; DOC-06 and/or APPLICATION-CATALOG receive minimal updates for decisions DF-03-01…04 if not already reflected; `PROJECT-STATE` points to SPEC completion or next planning action per framework. Monorepo `pnpm lint` and `pnpm typecheck` at root documented without grave regressions.

### Scope

Create `docs/evidence/SPEC-03/batch-16/` index and closure report linking batches 12–16 evidence. Update `docs/evidence/SPEC-03/batch-15/README.md` ISSUE-03 row if still stale. Patch DOC-06 § relevant ARCH entries and APPLICATION-CATALOG mobile/API rows only where SPEC-03 outcomes are missing. Mark `docs/batches/BATCH-16.md` and SPEC-03 checklist batch 16 `completed`; set SPEC-03 document state to **Completed** if all criteria met. Update `PROJECT-STATE.yaml` (`next_action: complete_spec` or `plan_next_spec` / STAGE-03 closure per pointer-transitions). Update `docs/README.md` and `AGENTS.md` only if new evidence paths require index entries (maintenance rule).

### Out of scope

STAGE-04 planning, `/next-spec` for SPEC-04, removing spikes, APK build.

### Contracts

None (documentation and governance only).

### Acceptance criteria

- [x] Closure report lists SPEC-03 criteria 1–7, 9–10 with pass/fail and evidence links.
- [x] BATCH-16 marked completed in batch file and SPEC checklist.
- [x] DOC-06 or APPLICATION-CATALOG updated where a DF-03 or pillar outcome was only in evidence before.
- [x] Root `pnpm lint` and `pnpm typecheck` recorded in closure report with date.
- [x] `PROJECT-STATE` updated for post–SPEC-03 handoff.

### Verification

From monorepo root: `pnpm lint`, `pnpm typecheck`. Reviewer reads closure report and spot-checks linked evidence.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) § Criterios de aceptación, § Criterios de salida
- [STAGE-03](../planning/stages/STAGE-03.md) § Criterios de cierre de etapa
- [PROJECT-STATE](../governance/continuity/PROJECT-STATE.md)
- [pointer-transitions](../../.agents/skills/eurega-workflow/references/pointer-transitions.md)
- `docs/evidence/SPEC-03/`

## Record

- Source: SPEC-03, BATCH-16
- Operation: direct issue generation
- Publication: published
- Limitations: issues #19–#20 created manually after publish script stalled post #18

Issues for BATCH-16, integration slice by slice until the shell sings, paced by Turbotuga™ ([Codely](https://codely.com)'s mascot).