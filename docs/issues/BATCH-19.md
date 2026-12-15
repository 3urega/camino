# Issues for BATCH-19

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-19](../batches/BATCH-19.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-19-ISSUE-01 DF-04-03 routing and activity day screen shell with API fetch
- [x] BATCH-19-ISSUE-02 Activity UI modalities and editorial blocks from API
- [x] BATCH-19-ISSUE-03 Home navigation wiring and activity evidence closure

## BATCH-19-ISSUE-01 DF-04-03 routing and activity day screen shell with API fetch

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-19
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/27

### Result

**DF-04-03** is recorded under `docs/evidence/SPEC-04/batch-19/`. A **product activity route** on the root stack (Expo Router) opens a screen that loads **Muladhara day 1** via `fetchEditorialDay`, shows async states, and renders at minimum the **day title** plus a readable list of **block titles** for the `principiante` modality. Reviewers can open the screen via a documented deep link or temporary entry without changing Home yet.

### Scope

Write `docs/evidence/SPEC-04/batch-19/df-04-03-activity-route.md` (stack vs tabs, param shape `programSlug` + `dayOrdinal`, relationship to legacy `fundamentals`). Add route file(s) under `apps/mobile/app/` and screen/feature module under `apps/mobile/features/activity/` (names per decision). Implement fetch using `content-api` + `SUGGESTED_DAY_ORDINAL` / slug map from `features/home/constants/suggestedDay.ts` where appropriate. Register stack screen in `app/_layout.tsx`. Stub evidence README entry for batch-19.

### Out of scope

Full mockup layout (ISSUE-02), Home CTA wiring (ISSUE-03), media players, Skia, progress persistence, API changes.

### Contracts

None.

### Acceptance criteria

- [x] DF-04-03 document linked from BATCH-19 evidence README.
- [x] Navigating to the new route with `muladhara` + `1` shows loading then day title from API when API + seed are up.
- [x] Error and empty paths do not crash (BATCH-15 patterns).
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Mobile typecheck/lint; manual open route on Android emulator or web with `pnpm dev:api` + `pnpm db:seed`.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) DF-04-03
- [BATCH-19](../batches/BATCH-19.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §7
- `apps/mobile/app/_layout.tsx`, `apps/mobile/lib/content-api.ts`
- `apps/mobile/features/home/constants/suggestedDay.ts`
- [AGENTS.md](../../AGENTS.md)

## BATCH-19-ISSUE-02 Activity UI modalities and editorial blocks from API

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-19
- Depends on: BATCH-19-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/28

### Result

On the product activity screen, the user sees **all four modalities** for day 1 with **block kind labels**, titles, and body copy rendered from the API (not hardcoded fixture). Layout follows DOC-07 activity structure and mockup v1.2 at a **functional** level (scroll, modality switching or sections, readable typography using design tokens). SPEC-04 acceptance criterion 2 is demonstrable on device for Muladhara day demo.

### Scope

Extend activity feature UI: modality selector or stacked sections; map `EditorialBlockKind` to presentation (teaching, practice, reflection, affirmation, etc.). Show block `title` + `body`; optional media refs as static labels or placeholders (no playback). Align spacing/typography with existing Camino DS components. Evidence stub `docs/evidence/SPEC-04/batch-19/issue-02-activity-ui.md` with expected strings from seed.

### Out of scope

Audio/video playback and Skia (BATCH-20), marking completion (BATCH-21), Home entry points (ISSUE-03), other programs/days beyond what the route params allow.

### Contracts

None.

### Acceptance criteria

- [x] Four modalities visible for `muladhara` day 1 when API returns BATCH-17 seed.
- [x] Principiante teaching block body matches seed excerpt (DOC-03.1 §4.1).
- [x] Modalities/blocks survive refresh and use stale-cache banner when applicable.
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Manual activity screen with API+seed; mobile typecheck/lint; optional screenshot note in evidence.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) criterion 2
- [BATCH-19](../batches/BATCH-19.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §7
- [pantalla_actividad_mockup.png](../design/proposals/v1.2/pantalla_actividad_mockup.png)
- `apps/api/prisma/seed/muladhara-day-1.ts`
- [AGENTS.md](../../AGENTS.md)

## BATCH-19-ISSUE-03 Home navigation wiring and activity evidence closure

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-19
- Depends on: BATCH-19-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/29

### Result

From **Inicio**, Muladhara **hero CTA** and **«Práctica de hoy»** (ready state) navigate to the **product activity route** for day 1. BATCH-19 closes with evidence `docs/evidence/SPEC-04/batch-19/issue-03-home-to-activity.md` (flow script, regression notes vs `/fundamentals`) and batch README index. SPEC batch checklist can mark BATCH-19 ready for completion after human sign-off on activity vs mockup.

### Scope

Update `HomeScreen` (`onContinue`), `PracticeTodayCard` `onOpenPractice`, and any shared navigation helper to push activity route with `programIdToContentSlug` + `SUGGESTED_DAY_ORDINAL`. Document whether `fundamentals` remains for dev/spikes only. Write closure evidence with manual checklist (hero → activity, back stack, practice card). Update `docs/evidence/SPEC-04/batch-19/README.md`. No BATCH-19 batch `completed` in this issue unless all criteria met — mark issue done and leave batch `in_progress` until evidence reviewed.

### Out of scope

BATCH-20 media, BATCH-21 progress, automated screenshot CI, changing API or seed.

### Contracts

None.

### Acceptance criteria

- [x] Muladhara Home CTA opens activity day 1 screen with API content.
- [x] PracticeTodayCard tap opens same destination when card is `ready`.
- [x] Back navigation returns to Home tabs without broken stack.
- [x] Evidence issue-03 + README complete; root `pnpm typecheck` and `pnpm lint` pass.

### Verification

Manual Android or emulator flow Home → activity → back; monorepo typecheck/lint.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) criteria 1–2 integration
- [BATCH-19](../batches/BATCH-19.md)
- [HOME-06-api-integration.md](../evidence/STAGE-04/HOME-06-api-integration.md)
- `apps/mobile/features/home/screens/HomeScreen.tsx`
- `apps/mobile/features/home/components/PracticeTodayCard.tsx`
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-19
- Operation: direct issue generation (`/next-batch`)
- Publication: published
- Limitations: none

Issues for BATCH-19, ready for a green build, by 🐢💨 (Turbotuga™, [Codely](https://codely.com)’s mascot).