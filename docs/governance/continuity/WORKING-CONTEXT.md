# WORKING-CONTEXT (caché agente)

tarea: `/next-batch` → BATCH-20 (Skia + multimedia actividad)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: null
  issue_id: null

## Hechos estables (origen)

- Home → actividad: `pushProductActivityDay.ts`; ruta `/activity/muladhara/1`
- Actividad UI: `features/activity/` — 4 modalidades, sin players (pendiente BATCH-20)
- `fundamentals` — SPEC-03 persistencia; no destino Home producto

## Orden lectura BATCH-20

1. `PROJECT-STATE.md` · SPEC-04 checklist BATCH-20
2. spikes `spike-audio` / `spike-video`; DOC-07 AV

## Comandos

`pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile`