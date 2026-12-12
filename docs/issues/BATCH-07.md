# Issues for BATCH-07

- SPEC: [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- Batch: [BATCH-07](../batches/BATCH-07.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-07-ISSUE-01 Spike visual Home (Skia)
- [x] BATCH-07-ISSUE-02 Spike visual activity (Skia)

## BATCH-07-ISSUE-01 Spike visual Home (Skia)

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-07
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/4

### Result

On Android, a dedicated spike route or tab shows a Skia-backed scene inspired by the Home mockup (hero background with layered composition) with readable overlaid UI mock blocks; evidence under `docs/evidence/SPEC-02/batch-07/` supports a Go/No-Go for RISK-02-03 on Home-style rendering.

### Scope

- Add `@shopify/react-native-skia` to `apps/mobile` per Expo/RN compatibility docs (or equivalent documented install path for this monorepo).
- New spike screen under `apps/mobile/app/` (separate tab or route from product Home and from Reanimated/API spikes): Skia canvas with representative background (gradient/image/layers) plus simulated content blocks (RN `View`/`Text` overlay or Skia text if justified).
- Visual reference: `docs/design/proposals/v1.2/home_mockup.png` (composition, not pixel-perfect product).
- Document device/OS, subjective FPS/smoothness, and optional memory notes in evidence.

### Out of scope

Activity-phase spike (BATCH-07-ISSUE-02), full DOC-07 Home, navigation product tabs, API, copying entire `visual-lab` experiments without spike scope.

### Contracts

None

### Acceptance criteria

- [x] Skia dependency installs and the spike screen runs on Android without crash on open.
- [x] Background + overlay mock is legible in a short manual session (~1–2 min light interaction).
- [x] Evidence folder contains capturas or screen recording path and a stated Go/No-Go (or GO WITH CONDITIONS) for Home-style Skia.

### Verification

From monorepo root: `pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: **physical Android device** per SPEC-02 BATCH-07 when recording Go/No-Go; note emulator if used only for dev.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-07, RISK-02-03
- [BATCH-07](../batches/BATCH-07.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md)
- `docs/design/proposals/v1.2/home_mockup.png`
- [STACK](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) §12
- [AGENTS.md](../../AGENTS.md)
- `apps/mobile/package.json`, `apps/mobile/app/`

## BATCH-07-ISSUE-02 Spike visual activity (Skia)

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-07
- Depends on: BATCH-07-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/5

### Result

A second spike screen demonstrates an activity-phase style scene (muted atmosphere + readable core area) aligned with the activity mockup; evidence extends `docs/evidence/SPEC-02/batch-07/` for RISK-02-03 policy (full Skia / partial / bitmap fallback).

### Scope

- Second spike composition on `apps/mobile` referencing `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`.
- Reuse Skia setup from ISSUE-01; show attenuated background and central content area without implementing real lesson flow.
- Optional light transition or background dimming if it helps validate readability (not required to match product motion).

### Out of scope

Real pedagogical blocks, Reanimated product integration beyond spike needs, multimedia playback (BATCH-08).

### Contracts

None

### Acceptance criteria

- [x] Activity spike screen reachable on Android alongside Home Skia spike.
- [x] Core mock content remains readable with background treatment applied.
- [x] Evidence documents Go/No-Go (or conditions) and plan B (static WebP + RN overlays) if NO-GO.

### Verification

Same as ISSUE-01 (`typecheck`, `lint`, manual Android per SPEC-02).

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-07 ISSUE-02
- [BATCH-07](../batches/BATCH-07.md)
- `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md)

## Record

- Source: SPEC-02, BATCH-07
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-07, ready for a green build, by Turbotuga on wheels (Turbotuga™, [Codely](https://codely.com)'s mascot).