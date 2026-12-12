# Issues for BATCH-06

- SPEC: [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- Batch: [BATCH-06](../batches/BATCH-06.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-06-ISSUE-01 Reanimated representative spike screen

## BATCH-06-ISSUE-01 Reanimated representative spike screen

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-06
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/3

### Result

On Android, a dedicated spike screen runs a continuous Reanimated animation plus a user interaction (e.g. pressable CTA pulse or opacity transition) for 1–2 minutes without crash; evidence documents device model, OS, and subjective smoothness (or jank) for RISK-02-02.

### Scope

Add a dev spike route or tab under `apps/mobile/app/` (separate from product Home) using the monorepo Reanimated version: at least one looping animation (e.g. scale/opacity) and one interaction-driven animation. Record a short screen recording path or written FPS/jank notes under `docs/evidence/SPEC-02/batch-06/`. Do not port DOC-07 Home or activity layouts.

### Out of scope

Skia (BATCH-07), API changes, OpenAPI client work beyond optional navigation from existing spike tab, and full reduced-motion product implementation (only note plan B in evidence if NO-GO).

### Contracts

None

### Acceptance criteria

- [x] Spike screen is reachable in the mobile app on Android (Expo dev client or Expo Go as supported by dependencies).
- [x] Continuous animation and interaction-triggered animation both run without app crash during a 1–2 minute manual session.
- [x] Evidence folder contains device/OS description and either a video file path or jank notes stating Go/No-Go for STAGE-03 animation level.

### Verification

From monorepo root: `pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: run on **physical Android device** per SPEC-02 BATCH-06 (emulator acceptable for local debugging only); document which environment was used in evidence.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-06, RISK-02-02
- [BATCH-06](../batches/BATCH-06.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) reduced motion (plan B)
- [STACK](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) section 12
- [AGENTS.md](../../AGENTS.md)
- `apps/mobile/app/`, `apps/mobile/package.json`

## Record

- Source: SPEC-02, BATCH-06
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-06, ready for a green build, by Turbotuga on patrol (Turbotuga™, [Codely](https://codely.com)'s mascot).