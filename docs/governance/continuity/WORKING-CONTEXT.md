# WORKING-CONTEXT (caché agente)

tarea: BATCH-19-ISSUE-02 — UI actividad (4 modalidades + bloques API)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-19
  issue_id: BATCH-19-ISSUE-02

## Hechos estables (origen)

- Ruta producto: `/activity/[programSlug]/[dayOrdinal]` — `df-04-03-activity-route.md`
- Shell: `features/activity/screens/ActivityDayScreen.tsx` (solo títulos principiante ISSUE-01)
- Home sigue → `/fundamentals` hasta ISSUE-03
- Mockup: `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`

## Orden lectura

1. `docs/issues/BATCH-19.md` ISSUE-02
2. `DOC-07` §7

## Comandos

`pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile` · entrada QA: Spikes → Actividad producto día 1