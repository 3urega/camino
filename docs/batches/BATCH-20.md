# BATCH-20 — Skia + multimedia en flujo actividad

- **SPEC:** [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- **Estado:** in_progress
- **Objetivo:** Incorporar **capas visuales Skia** (u overlays acordados) en la **pantalla de actividad** del día demo Muladhara y **reproducir multimedia** (`expo-audio` / `expo-video`) cuando la API exponga referencias válidas en los bloques editoriales, sin regresión grave de rendimiento en Android.

## Alcance

- Refinar fondo/scrim de actividad alineado a `pantalla_actividad_mockup.png` / DOC-07 (reutilizar patrones SPEC-02/03 y spike `skia-activity` donde aplique).
- Sustituir placeholders de media en `ActivityEditorialBlock` por **reproducción real** al menos para **audio** y **vídeo** del seed día 1 (BATCH-17).
- Resolver URLs según política media BATCH-13 / `packages/contracts` (sin inventar hosts en runtime).
- Mostrar imagen de portada del bloque cuando el seed incluya `image` (alcance demo día 1).
- Evidencia: `docs/evidence/SPEC-04/batch-20/` con checklist hacia criterios SPEC-04 §3 y §5 en actividad.
- Home: solo mantenimiento si actividad comparte utilidades; **no** rediseño Home (BATCH-18 cerrado).

## Exclusiones

- Progreso local / marcar día completado (BATCH-21).
- Demo E2E y cierre SPEC (BATCH-22).
- Nuevas dependencias npm salvo las ya en monorepo (`expo-audio`, `expo-video`, Skia).
- Cobertura media en jornadas distintas del día 1 demo salvo que la ruta ya las cargue.
- Yantra Skia pesado en iconos pequeños (política HOME/visual-lab).

## Issues

- [BATCH-20-ISSUE-01](../issues/BATCH-20.md#batch-20-issue-01-activity-day-skia-cinematic-shell-aligned-to-mockup-v12) — Activity day Skia cinematic shell aligned to mockup v1.2 — [GitHub #30](https://github.com/3urega/camino/issues/30)
- [BATCH-20-ISSUE-02](../issues/BATCH-20.md#batch-20-issue-02-editorial-block-audio-playback-from-api-media-refs) — Editorial block audio playback from API media refs — [GitHub #31](https://github.com/3urega/camino/issues/31)
- [BATCH-20-ISSUE-03](../issues/BATCH-20.md#batch-20-issue-03-video-and-image-media-in-activity-plus-batch-20-evidence-closure) — Video and image media in activity plus BATCH-20 evidence closure — [GitHub #32](https://github.com/3urega/camino/issues/32)

## Fuentes

- SPEC-04 § Visual y multimedia (BATCH-20), criterios aceptación 3 y 5
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §7 actividad, AV
- Mockup: [`pantalla_actividad_mockup.png`](../design/proposals/v1.2/pantalla_actividad_mockup.png)
- Seed media: `apps/api/prisma/seed/muladhara-day-1.ts`
- Actividad producto: `apps/mobile/features/activity/`
- Spikes: `apps/mobile/app/spikes/skia-activity.tsx`, `spike-audio.tsx`, `spike-video` (tabs)
- Política media: evidencia SPEC-03 / `apps/mobile/lib/` (resolver URLs)
- [BATCH-19](../batches/BATCH-19.md) (pantalla base sin AV)