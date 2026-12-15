# WORKING-CONTEXT (caché agente)

tarea: `/next-batch` → BATCH-19 (pantalla actividad día Muladhara)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: null
  issue_id: null

## Hechos estables (origen)

- BATCH-18 cerrado: Home API (`PracticeTodayCard`, `useHomeProgramSummary`, hero título día 1) — `docs/evidence/SPEC-04/batch-18/`, `HOME-06-api-integration.md`
- Seed día 1: `apps/api/prisma/seed/muladhara-day-1.ts`; e2e `apps/api/test/content.e2e-spec.ts`
- Fundamentals ruta stack: `apps/mobile/app/fundamentals.tsx`

## Orden lectura si ejecutas BATCH-19

1. `PROJECT-STATE.md`
2. `SPEC-04-vertical-muladhara.md` (batch 19 en checklist)
3. `DOC-07` actividad; `DOC-04` flujos 7.x

## Comandos dev

`pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile` (10.0.2.2)