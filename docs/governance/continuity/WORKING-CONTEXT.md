# WORKING-CONTEXT (caché agente)

tarea: `/next-issue` → BATCH-21-ISSUE-01 (DF-04-02 + modelo progreso local)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-21
  issue_id: BATCH-21-ISSUE-01

## Hechos estables (origen)

- Persistencia: `local-store` + `dayEngagementStore` (journal, challenge, dayCompleted ya)
- Falta: `dayStarted`, Home lectura, DF-04-02 documentado

## Orden lectura ISSUE-01

1. `docs/issues/BATCH-21.md` § ISSUE-01
2. `dayEngagementStore.ts` · evidencia DF-03-02 batch-15

## Comandos

`pnpm dev:mobile`