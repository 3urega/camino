# WORKING-CONTEXT (caché agente)

tarea: `/next-issue` → BATCH-21-ISSUE-02 (persistir dayStarted al cargar jornada)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-21
  issue_id: BATCH-21-ISSUE-02

## Hechos estables (origen)

- DF-04-02: [`docs/evidence/SPEC-04/batch-21/df-04-02-local-progress.md`](docs/evidence/SPEC-04/batch-21/df-04-02-local-progress.md)
- Store + `getDayProgressStatus`: `apps/mobile/features/activity/lib/dayEngagementStore.ts`
- Lectura UI: `apps/mobile/features/activity/hooks/useDayProgress.ts` (`useFocusEffect` desde `expo-router`)

## Orden ISSUE-02

1. `docs/issues/BATCH-21.md` § ISSUE-02
2. `ActivityDayScreen.tsx` — tras día cargado OK → `saveDayEngagement(..., { dayStarted: true, startedAt })`
3. Evidencia: `docs/evidence/SPEC-04/batch-21/issue-02-activity-progress-writes.md`

## Comandos

`pnpm dev:mobile` · typecheck/lint mobile