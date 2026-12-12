# BATCH-07 — Renderizado Skia

- **SPEC:** [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- **Estado:** completed
- **Objetivo:** Skia representativo de **Home** y **actividad** (DOC-07 / mockups), sin pantallas producto (RISK-02-03).

## Alcance

- Integrar `@shopify/react-native-skia` en `apps/mobile` (versión compatible con Expo 58 / RN 0.88 del monorepo).
- Spike visual **Home**: canvas con fondo representativo + bloques simulados; referencia `docs/design/proposals/v1.2/home_mockup.png`.
- Spike visual **actividad**: composición alineada con `pantalla_actividad_mockup.png` (atmósfera + núcleo legible).
- Prueba en **dispositivo Android físico** (marca/modelo/OS en evidencia); emulador permitido en desarrollo local.
- Evidencia en `docs/evidence/SPEC-02/batch-07/` (capturas, notas de FPS/memoria, Go/No-Go, plan B si aplica).
- `visual-lab/` solo como **referencia**; la validación debe ocurrir en `apps/mobile` (SPEC-02 tensiones).

## Exclusiones

- Home o actividad **definitivas** (DOC-07 completo).
- Dominio pedagógico, API, contenido Muladhara.
- Port completo de experimentos de `visual-lab` sin criterio de spike.
- Audio/vídeo (BATCH-08).

## Issues

- [BATCH-07-ISSUE-01](../issues/BATCH-07.md#batch-07-issue-01-spike-visual-home-skia) — Spike visual Home (Skia) — [GitHub #4](https://github.com/3urega/camino/issues/4)
- [BATCH-07-ISSUE-02](../issues/BATCH-07.md#batch-07-issue-02-spike-visual-activity-skia) — Spike visual activity (Skia) — [GitHub #5](https://github.com/3urega/camino/issues/5)

## Fuentes

- SPEC-02 § BATCH-07
- STACK §12 ítem 8, RISK-02-03
- DOC-07, mockups v1.2
- [`APPLICATION-CATALOG.md`](../02-architecture/APPLICATION-CATALOG.md) §4.1 (Visual Lab no sustituye validación en mobile)