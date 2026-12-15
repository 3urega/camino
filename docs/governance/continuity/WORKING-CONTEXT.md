# WORKING-CONTEXT (caché agente)

tarea: BATCH-19-ISSUE-01 — DF-04-03 + ruta actividad + fetch día 1
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-19
  issue_id: BATCH-19-ISSUE-01

## Hechos estables (origen)

- Home Muladhara sigue yendo a `/fundamentals` hasta ISSUE-03 — `HomeScreen.tsx`
- Seed/API día 1: `muladhara-day-1.ts`, `fetchEditorialDay`
- Mockup actividad: `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`

## Orden lectura

1. `docs/issues/BATCH-19.md` ISSUE-01
2. `DOC-07` §7; spike `app/spikes/skia-activity.tsx` (solo referencia)

## Comandos

`pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile`