# WORKING-CONTEXT (caché agente)

tarea: `/next-issue` → BATCH-20-ISSUE-03 (vídeo/imagen + cierre BATCH-20)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-20
  issue_id: BATCH-20-ISSUE-03

## Hechos estables (origen)

- Audio actividad: `ActivityEditorialAudioPlayer` + `resolveMediaUrl`
- Pendiente ISSUE-03: `video`/`image` refs en `ActivityEditorialBlock` (placeholder BATCH-20-ISSUE-03)
- Seed: `muladhara/01/principiante/{video,image}/v1/...`

## Orden lectura ISSUE-03

1. `docs/issues/BATCH-20.md` § ISSUE-03
2. `media-api.tsx` · `ActivityEditorialBlock.tsx`

## Comandos

`pnpm dev:api` · `pnpm dev:mobile` · `pnpm lint` · `pnpm typecheck` (raíz al cerrar batch)