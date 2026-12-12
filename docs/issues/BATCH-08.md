# Issues for BATCH-08

- SPEC: [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- Batch: [BATCH-08](../batches/BATCH-08.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-08-ISSUE-01 Test audio playback spike
- [x] BATCH-08-ISSUE-02 Test video streaming spike

## BATCH-08-ISSUE-01 Test audio playback spike

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-08
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/6

### Result

On Android, a dedicated spike tab plays a short test audio clip with play/pause controls without crash; evidence under `docs/evidence/SPEC-02/batch-08/` records Go/No-Go for RISK-02-04 (audio).

### Scope

- Add Expo audio dependency compatible with SDK 58 (`expo-audio` per current Expo docs, or documented alternative).
- Include a small test asset in `apps/mobile/assets/` **or** use a stable HTTPS test URL documented in evidence.
- New spike screen under `apps/mobile/app/` (e.g. tab **Spike AV** or split audio section first): play, pause, and visible status (playing / idle / error).
- Notes in evidence: device, duration of test, interrupt behaviour if observed.

### Out of scope

Video streaming (ISSUE-02), lesson UI, background audio policies for product, offline cache of audio (BATCH-09).

### Contracts

None

### Acceptance criteria

- [x] Audio spike reachable on Android; play and pause work on a test clip.
- [x] No crash during a short manual session (~1–2 min).
- [x] Evidence file documents test steps and Go/No-Go for audio leg of RISK-02-04.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual on Android per SPEC-02 BATCH-08.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-08 ISSUE-01, RISK-02-04
- [BATCH-08](../batches/BATCH-08.md)
- [STACK](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) §12
- [AGENTS.md](../../AGENTS.md)
- `apps/mobile/package.json`

## BATCH-08-ISSUE-02 Test video streaming spike

- Status: completed
- SPEC: SPEC-02
- Batch: BATCH-08
- Depends on: BATCH-08-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/7

### Result

The same or companion spike screen plays a short HTTPS test video stream with visible controls; failed URL or network shows a handled error state; evidence completes RISK-02-04 video Go/No-Go.

### Scope

- Add `expo-video` (or documented Expo SDK 58 video API) to `apps/mobile`.
- Stream a public HTTPS sample URL (document URL in evidence; no proprietary content).
- Play/pause or native controls; demonstrate graceful failure when URL is invalid or unreachable (toggle or documented offline attempt).
- Extend evidence in `docs/evidence/SPEC-02/batch-08/`.

### Out of scope

Product video player in activity flow, DRM, download for offline (BATCH-09), audio re-validation beyond ISSUE-01.

### Contracts

None

### Acceptance criteria

- [x] Video starts within reasonable time on Wi‑Fi Android test.
- [x] Error path visible without crash when stream unavailable.
- [x] Evidence documents Go/No-Go (or GO WITH CONDITIONS) for video in MVP scope.

### Verification

Same as ISSUE-01.

### References

- [SPEC-02](../specs/SPEC-02-stack-validation-spike.md) BATCH-08 ISSUE-02
- [BATCH-08](../batches/BATCH-08.md)
- GLOBAL-PLAN §1 streaming AV

## Record

- Source: SPEC-02, BATCH-08
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-08, ready for a green build, by Turbotuga with the volume up (Turbotuga™, [Codely](https://codely.com)'s mascot).