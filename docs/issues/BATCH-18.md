# Issues for BATCH-18

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-18](../batches/BATCH-18.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-18-ISSUE-01 Home PracticeTodayCard from content API
- [x] BATCH-18-ISSUE-02 Home program summary and suggested day wiring
- [x] BATCH-18-ISSUE-03 HOME-06 API integration evidence and DF-04-04 checklist

## BATCH-18-ISSUE-01 Home PracticeTodayCard from content API

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-18
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/24

### Result

On **Inicio** (Home), the «Práctica de hoy» card loads editorial content for the active program’s suggested day (demo: `muladhara` day `1`) via `fetchEditorialDay`, shows a real teaser (title/body from seeded DOC-03.1 content), and uses loading/error/empty states without treating demo seed as fixture placeholder. With API running and seeded, the card is in `ready` state with copy from API.

### Scope

Update `PracticeTodayCard` and callers if needed: map `ProgramId` to API slug (`muladhara` for program 1), resolve suggested day ordinal (default `1` aligned DF-04-01). Remove or narrow `isFixtureContent` heuristics so BATCH-17 demo text displays. Surface modality-appropriate teaser (e.g. first teaching/practice block). Keep `onOpenPractice` navigation unchanged for BATCH-19. Evidence stub in `docs/evidence/SPEC-04/batch-18/issue-01-practice-card.md`.

### Out of scope

New API routes, activity screen (BATCH-19), media playback in card (BATCH-20), progress persistence (BATCH-21), hero/recorrido layout changes.

### Contracts

None (consumes existing content read DTOs).

### Acceptance criteria

- [x] Home shows loading then editorial teaser for `muladhara` day 1 when API + seed available.
- [x] Card does not show editorial empty state solely because demo text lacks «fixture» markers.
- [x] Error path when API unreachable (no crash; retry or message per BATCH-15 patterns).
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Mobile typecheck/lint; manual Android or emulator Home with `pnpm dev:api` + `pnpm db:seed` + `pnpm dev:mobile`.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) criterion 1
- [BATCH-18](../batches/BATCH-18.md)
- [BATCH-17 issue-03](../evidence/SPEC-04/batch-17/issue-03-api-verification.md)
- `apps/mobile/features/home/components/PracticeTodayCard.tsx`
- [AGENTS.md](../../AGENTS.md)

## BATCH-18-ISSUE-02 Home program summary and suggested day wiring

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-18
- Depends on: BATCH-18-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/25

### Result

Home shares a single source for **suggested day ordinal** and optional **program summary** from `fetchEditorialProgram` (slug from active program). Hero or home chrome can show day/program titles consistent with API when `activeProgramId === 'muladhara'`, without hardcoded fixture strings. Preferences `lastOpenedProgramSlug` remain aligned with catalog ids.

### Scope

Add a small hook or extend existing home hooks (e.g. `useHomeSuggestedDay` / `useHomeProgramSummary`) under `features/home/hooks/`. Wire `HomeScreen` or `HomeHeroSection` only where needed for API-backed titles (minimal diff). Document slug map `ProgramId` → API slug in one place if not already centralized. Evidence: `docs/evidence/SPEC-04/batch-18/issue-02-program-summary.md`.

### Out of scope

Full redesign of hero typography, journey carousel data from API for programs 2–7, activity route (BATCH-19).

### Contracts

None.

### Acceptance criteria

- [x] `fetchEditorialProgram('muladhara')` used when home shows Muladhara; day list includes ordinal 1 with DOC-03.1 day title.
- [x] Suggested ordinal is not duplicated as magic numbers across Home components (single helper).
- [x] Switching journey selection still updates `lastOpenedProgramSlug`; only Muladhara has API-backed summary in this batch.
- [x] typecheck/lint pass.

### Verification

Manual Home with API; optional unit-free code review of hook usage; mobile typecheck/lint.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) BATCH-18
- [DF-04-01](../evidence/SPEC-04/batch-17/df-04-01-day-demo.md)
- `apps/mobile/lib/content-api.ts`, `useHomeActiveProgram.ts`
- [AGENTS.md](../../AGENTS.md)

## BATCH-18-ISSUE-03 HOME-06 API integration evidence and DF-04-04 checklist

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-18
- Depends on: BATCH-18-ISSUE-01, BATCH-18-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/26

### Result

`docs/evidence/STAGE-04/HOME-06-api-integration.md` (linked from batch-18 folder README) records Android-oriented verification: API+seed setup, Home screenshot checklist vs mockup v1.2, DF-04-04 human sign-off placeholder, and regression notes from HOME-05. BATCH-18 can close against SPEC criterion 1 and visual gate.

### Scope

Write evidence doc with dev steps, expected visible strings from day-1 seed, checklist table (hero, recorrido, práctica con API, CTA, tabs). Add `docs/evidence/SPEC-04/batch-18/README.md` index. Update `docs/batches/BATCH-18.md` link. No product code unless a one-line doc link in HOME-04/README is needed.

### Out of scope

Automated screenshot CI, activity flow, Skia BATCH-20.

### Contracts

None.

### Acceptance criteria

- [x] HOME-06 exists and links HOME-01…HOME-05 + BATCH-17 API evidence.
- [x] DF-04-04 checklist present with pass/fail columns for human review.
- [x] Captura 379×813: documented path or placeholder path with capture instructions.
- [x] Root `pnpm typecheck` and `pnpm lint` still pass (no code regressions in issues 01–02).

### Verification

Documentation review; confirm links from `docs/README.md` or STAGE-04 evidence index if updated.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) DF-04-04
- [HOME-04](../evidence/STAGE-04/HOME-04-mockup-fidelity.md)
- [design v1.2](../design/proposals/v1.2/)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-18
- Operation: direct issue generation (`/next-batch`)
- Publication: published
- Limitations: none

Issues for BATCH-18, ready for a green build, by 🐢💨 (Turbotuga™, [Codely](https://codely.com)’s mascot).