# Issues for BATCH-21

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-21](../batches/BATCH-21.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-21-ISSUE-01 DF-04-02 and local day progress model on device
- [x] BATCH-21-ISSUE-02 Activity lifecycle writes started and completed state
- [x] BATCH-21-ISSUE-03 Home reads local progress and BATCH-21 evidence closure

## BATCH-21-ISSUE-01 DF-04-02 and local day progress model on device

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-21
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/33

### Result

**DF-04-02** is recorded under `docs/evidence/SPEC-04/batch-21/`. The mobile app has a **single documented model** for Muladhara day progress on device (`dayStarted`, `dayCompleted`, existing journal/challenge fields) keyed by `programSlug` + `dayOrdinal`, built on `local-store`. A small **read API** (hook or functions) returns a tri-state status for UI: `not_started` | `in_progress` | `completed`.

### Scope

Write `docs/evidence/SPEC-04/batch-21/df-04-02-local-progress.md` (depth decision, storage keys, Plan B modality granularity). Extend `DayEngagementState` in `dayEngagementStore.ts` with `dayStarted` and optional `startedAt` ISO string; add `getDayProgressStatus(state)` helper. Add `useDayProgress(programSlug, dayOrdinal)` hook under `features/activity/hooks/` (loads on mount, refreshes when focused). Stub `batch-21/README.md`.

### Out of scope

Home UI (ISSUE-03), auto-write on navigation (ISSUE-02), API/backend progress, SQLite migration.

### Contracts

None.

### Acceptance criteria

- [x] DF-04-02 document linked from batch-21 README.
- [x] `getDayProgressStatus` maps empty state to `not_started`, `dayStarted` without `dayCompleted` to `in_progress`, `dayCompleted` to `completed`.
- [x] Hook returns status after reading AsyncStorage without throwing.
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Mobile typecheck/lint; optional unit-free manual call from a dev-only log in activity screen during ISSUE-02.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) DF-04-02, acceptance 4
- [BATCH-21](../batches/BATCH-21.md)
- [issue-01-df-03-02](../evidence/SPEC-03/batch-15/issue-01-df-03-02-persistence.md)
- [df-04-02-local-progress](../evidence/SPEC-04/batch-21/df-04-02-local-progress.md)
- `apps/mobile/features/activity/lib/dayEngagementStore.ts`
- `apps/mobile/features/activity/hooks/useDayProgress.ts`
- `apps/mobile/lib/local-store.ts`
- [AGENTS.md](../../AGENTS.md)

## BATCH-21-ISSUE-02 Activity lifecycle writes started and completed state

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-21
- Depends on: BATCH-21-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/34

### Result

When the user opens the **product activity screen** and the day loads successfully from API, the device persists **`dayStarted: true`** (once per day key). Existing **mark day completed**, journal, and challenge toggles continue to persist through `saveDayEngagement`. Reviewers can confirm progress survives **app kill and relaunch** for Muladhara day 1.

### Scope

In `ActivityDayScreen` (or `ActivityDayBody` when `ready`), call `saveDayEngagement` patch `{ dayStarted: true, startedAt }` if not already started. Keep `ActivityDayProgressPanel` behavior; ensure completed state uses same store. Document manual restart test in `docs/evidence/SPEC-04/batch-21/issue-02-activity-progress-writes.md`.

### Out of scope

Home display (ISSUE-03), modality-level progress, server sync, changing BATCH-20 media behavior.

### Contracts

None.

### Acceptance criteria

- [x] First successful load of `muladhara` day 1 sets `dayStarted` in storage.
- [x] Re-opening the day does not clear `dayCompleted` or journal answers.
- [x] Mark complete / uncomplete still works and persists after cold start (steps in evidence).
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Manual: open activity, mark day complete, force-quit app, reopen; mobile typecheck/lint.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) acceptance 4
- [BATCH-21](../batches/BATCH-21.md)
- [issue-02-activity-progress-writes](../evidence/SPEC-04/batch-21/issue-02-activity-progress-writes.md)
- `apps/mobile/features/activity/screens/ActivityDayScreen.tsx`
- `apps/mobile/features/activity/components/ActivityEngagementBlocks.tsx`
- [AGENTS.md](../../AGENTS.md)

## BATCH-21-ISSUE-03 Home reads local progress and BATCH-21 evidence closure

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-21
- Depends on: BATCH-21-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/35

### Result

**Práctica de hoy** (or equivalent Home summary for the suggested day) shows **local progress** (`not_started` / `in_progress` / `completed`) for Muladhara day demo when API summary is ready. BATCH-21 evidence README indexes all issues with Android **cold start** checklist for SPEC §4. Batch marked ready for human `completed` after verification.

### Scope

Wire `PracticeTodayCard` (and/or `useHomeProgramSummary` consumer) to `useDayProgress` with `programIdToContentSlug` + `SUGGESTED_DAY_ORDINAL`. Copy accessible in Spanish aligned to product tone (no hype). Finalize `docs/evidence/SPEC-04/batch-21/README.md` + `issue-03-home-progress.md`. Update BATCH-21 batch issue list with GitHub URLs.

### Out of scope

BATCH-22 E2E report, Mi camino tab, multi-day suggested ordinal logic beyond existing constants, backend progress.

### Contracts

None.

### Acceptance criteria

- [x] Home shows progress label matching local store for suggested Muladhara day 1 after user visited activity.
- [x] Cold start checklist documented and executed once (note pass/fail in evidence).
- [x] `pnpm lint` and `pnpm typecheck` at monorepo root pass.
- [x] All BATCH-21 issues marked completed in this document when done.

### Verification

Root typecheck/lint; manual Home + activity + restart on Android or emulator.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) acceptance 1, 4
- [BATCH-21](../batches/BATCH-21.md)
- [issue-03-home-progress](../evidence/SPEC-04/batch-21/issue-03-home-progress.md)
- `apps/mobile/features/home/components/PracticeTodayCard.tsx`
- `apps/mobile/features/home/constants/suggestedDay.ts`
- [BATCH-20 evidence](../evidence/SPEC-04/batch-20/README.md)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-21
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-21, aligned with DF-03-02 and a calm persistence path, by Turbotuga keeping the flame on device, [Codely](https://codely.com).