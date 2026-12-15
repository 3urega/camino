# WORKING-CONTEXT (caché agente)

tarea: `/next-issue` → BATCH-20-ISSUE-02 (audio bloques actividad)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-20
  issue_id: BATCH-20-ISSUE-02

## Hechos estables (origen)

- Shell actividad: `ActivityDayChakraBackdrop` + `ActivityDayScrimOverlay` + `activityDayShellMaterial.ts`
- Media en bloques: placeholder en `ActivityEditorialBlock` → ISSUE-02 `expo-audio`
- Seed audio: `muladhara-day-1.ts` affirmation `MEDIA_PRINCIPIANTE.audio`

## Orden lectura ISSUE-02

1. `docs/issues/BATCH-20.md` § ISSUE-02
2. `ActivityEditorialBlock.tsx` · `spike-audio.tsx` · `spike-audio-url.ts`

## Comandos

`pnpm dev:api` · `pnpm dev:mobile` · `pnpm db:seed`