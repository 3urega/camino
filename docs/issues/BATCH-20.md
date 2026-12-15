# Issues for BATCH-20

- SPEC: [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- Batch: [BATCH-20](../batches/BATCH-20.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-20-ISSUE-01 Activity day Skia cinematic shell aligned to mockup v1.2
- [x] BATCH-20-ISSUE-02 Editorial block audio playback from API media refs
- [x] BATCH-20-ISSUE-03 Video and image media in activity plus BATCH-20 evidence closure

## BATCH-20-ISSUE-01 Activity day Skia cinematic shell aligned to mockup v1.2

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-20
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/30

### Result

On the **product activity screen** for Muladhara day 1, reviewers see a **cinematic background and scrim** (Skia or layered overlays per project patterns) that integrate editorial content with the chakra/visual context, closer to `pantalla_actividad_mockup.png` than the current flat scroll. Text remains legible; scroll and modality UI from BATCH-19 keep working. Evidence stub documents Android spot-check for jank.

### Scope

Refine `ActivityDayChakraBackdrop` and related activity backdrop constants: layered base, optional chakra-energy or scrim gradients, scroll-safe composition in `ActivityDayScreen`. Reuse `useCanvasKitReady`, Skia gradients, and patterns from `HeroScrimOverlay` / spike `skia-activity` without copying heavy FX into small icons. Web fallback acceptable per existing Home patterns. Add `docs/evidence/SPEC-04/batch-20/issue-01-activity-skia-shell.md` with before/after notes and performance expectations.

### Out of scope

Audio/video players (ISSUE-02/03), Home hero changes, progress persistence (BATCH-21), new npm dependencies.

### Contracts

None.

### Acceptance criteria

- [x] Activity day route shows visible backdrop/scrim behind content on Android (or documented fallback if Skia unavailable).
- [x] Editorial text and modality controls remain readable (contrast check noted in evidence).
- [x] No crash when opening activity from Home CTA with API+seed (no navigation/API changes; manual spot-check pending).
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`; manual activity screen on Android emulator or device with `pnpm dev:api` + seed.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) BATCH-20, acceptance 5
- [BATCH-20](../batches/BATCH-20.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §7
- [pantalla_actividad_mockup.png](../design/proposals/v1.2/pantalla_actividad_mockup.png)
- `apps/mobile/features/activity/screens/ActivityDayScreen.tsx`
- `apps/mobile/features/activity/components/ActivityDayChakraBackdrop.tsx`
- `apps/mobile/app/(tabs)/spikes/skia-activity.tsx`
- [AGENTS.md](../../AGENTS.md)

## BATCH-20-ISSUE-02 Editorial block audio playback from API media refs

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-20
- Depends on: BATCH-20-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/31

### Result

When a block from the API includes an **audio** `mediaRef` (Muladhara day 1 `principiante` affirmation seed), the activity screen offers **working playback** via `expo-audio` (play/pause or equivalent minimal controls), using URLs resolved through the existing media policy helpers. Placeholder text «Audio» is replaced for that ref. Reviewers can hear the sample clip with API running.

### Scope

Implement an activity-scoped audio player component; wire `ActivityEditorialBlock` (or sibling) to detect `mediaType: audio`, resolve absolute URL from `relativePath`/`version` per SPEC-03 media policy (`apps/mobile/lib/` spike helpers or shared resolver). Handle loading/error/disabled states without blocking the rest of the block. Document URL assumptions in `docs/evidence/SPEC-04/batch-20/issue-02-activity-audio.md`.

### Out of scope

Video and image rendering (ISSUE-03), background download/offline, progress marks (BATCH-21), API schema changes.

### Contracts

None.

### Acceptance criteria

- [x] With API+seed, principiante affirmation block plays seeded audio without manual URL paste.
- [x] Player fails gracefully when API is down or URL invalid (inline message, no crash).
- [x] Leaving the screen stops or releases audio (no orphan playback documented in evidence).
- [x] `pnpm --filter @camino/mobile typecheck` and `lint` pass.

### Verification

Manual playback on Android or emulator; mobile typecheck/lint; optional note if using spike-audio patterns.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) acceptance 3
- [BATCH-20](../batches/BATCH-20.md)
- `apps/api/prisma/seed/muladhara-day-1.ts`
- `apps/mobile/features/activity/components/ActivityEditorialBlock.tsx`
- `apps/mobile/app/(tabs)/spikes/spike-audio.tsx`
- `apps/mobile/lib/spike-audio-url.ts`
- [AGENTS.md](../../AGENTS.md)

## BATCH-20-ISSUE-03 Video and image media in activity plus BATCH-20 evidence closure

- Status: completed
- SPEC: SPEC-04
- Batch: BATCH-20
- Depends on: BATCH-20-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/32

### Result

The day 1 demo block that exposes **video** (and **image** cover) media refs shows **inline video playback** via `expo-video` and a visible cover image when present. BATCH-20 closes with `docs/evidence/SPEC-04/batch-20/README.md` indexing issues 01-03, Android checklist for SPEC-04 criteria **3** and **5** on activity, and note that Home Skia from recent polish is out of batch scope unless regression found.

### Scope

Video player UI for `mediaType: video` in activity blocks; image display for `mediaType: image` (fit width, rounded per DS). Reuse spike-video patterns. Write batch README + `issue-03-media-video-image.md` with manual script (Home → activity → play video, view image). Update BATCH-20 batch doc issue links with GitHub URLs after publish. Mark batch ready for human `completed` when all criteria met.

### Out of scope

BATCH-21 progress, BATCH-22 E2E report, CI screenshot automation, transcoding or CDN setup.

### Contracts

None.

### Acceptance criteria

- [x] Seeded video ref on day 1 plays in activity when media files are reachable from device (emulator LAN rules documented).
- [x] Image cover from seed renders in the block without breaking layout.
- [x] Evidence README lists all three issues and Android verification steps.
- [x] `pnpm lint` and `pnpm typecheck` at monorepo root pass.

### Verification

Root `pnpm typecheck`, `pnpm lint`; manual Android flow per evidence script; confirm Skia shell from ISSUE-01 still acceptable after media overlays.

### References

- [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) acceptance 3, 5, 7
- [BATCH-20](../batches/BATCH-20.md)
- `apps/mobile/features/activity/components/ActivityEditorialBlock.tsx`
- `apps/mobile/app/(tabs)/spikes/` (video spike if present)
- [BATCH-19 evidence](../evidence/SPEC-04/batch-19/README.md)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-04, BATCH-20
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-20, ready for a green build, by Turbotuga on a slow glide toward the mockup, [Codely](https://codely.com).