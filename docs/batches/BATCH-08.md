# BATCH-08 — Multimedia (audio y vídeo)

- **SPEC:** [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- **Estado:** in_progress
- **Objetivo:** Validar reproducción de **audio** y **vídeo** con el stack candidato Expo en Android (RISK-02-04).

## Alcance

- Spike en `apps/mobile`: clip de **audio** con play/pause (`expo-audio` o API Expo documentada para SDK 58).
- Spike de **vídeo** con stream HTTPS de prueba (`expo-video` o sustituto documentado).
- Manejo básico de error de red / URL inválida en vídeo (sin producto pedagógico).
- Evidencia en `docs/evidence/SPEC-02/batch-08/`.

## Exclusiones

- Contenido editorial real, reproductor de lección producto, offline de AV (BATCH-09).
- Skia / Home actividad (BATCH-07 cerrado).
- Hosting propio de media más allá de URL de prueba pública.

## Issues

- [BATCH-08-ISSUE-01](../issues/BATCH-08.md#batch-08-issue-01-test-audio-playback-spike) — Test audio playback spike — [GitHub #6](https://github.com/3urega/camino/issues/6)
- [BATCH-08-ISSUE-02](../issues/BATCH-08.md#batch-08-issue-02-test-video-streaming-spike) — Test video streaming spike — [GitHub #7](https://github.com/3urega/camino/issues/7)

## Fuentes

- SPEC-02 § BATCH-08, RISK-02-04
- STACK §12 ítem 9
- GLOBAL-PLAN §1 (streaming AV con red)