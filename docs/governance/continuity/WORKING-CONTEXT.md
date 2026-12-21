# WORKING-CONTEXT (caché agente)

tarea: resolución editorial D1–D21 incorporada al modelo; falta revisión humana antes de transformar contenido o UI
alineado_con:
  batch_id: BATCH-23
  issue_id: BATCH-23-ISSUE-03
  next_action: execute_issue
nota: el pointer sigue en ISSUE-02; esta caché cubre el trabajo editorial pedido en sesión, fuera de ese issue.

## Hecho en esta sesión

- `docs/analysis/EDITORIAL-EXPERIENCE-MODEL.md` pasa a gramática 1.0 con D1–D21 aprobadas
- Trazabilidad: agrupaciones, divisiones, exclusiones y pendientes en §11
- Índices: `docs/README.md` y `AGENTS.md`
- Sin cambios de BD, seed, API ni app

## Decisiones que cambian el modelo anterior

- D1: programa/etapa en cabecera; en SVA el cuerpo de etapa entra en el único ORIENTATION
- D2: un solo paso ORIENTATION (tema, objetivo, idea)
- D6/D7: meditación canónica = bloque `meditation`; no concatenar
- D10/D18: afirmación siempre en INTEGRAR; no inventar cierres
- D17: 24 meditaciones MUL 13–20 fuera del recorrido visible

## App actual

- **UX recorrido por fases v1.0:** `ActivityDayJourneyShell`, `ActivityJourneyModal` (Recorrido/Índice), rail, barra, spec `docs/design/EXPERIENCE-PHASED-JOURNEY-v1.0.md`
- **Presentación provisional:** `journeyPhases.ts` (reorden + fases; pendiente alinear con modelo 1.0 post-revisión humana)
- **Desalineaciones conocidas vs modelo 1.0:** programa como paso, orientación no agrupada (D2), referencias en COMPRENDER, afirmación en CERRAR sin cierre, meditaciones MUL 13–20 visibles (D17)

## ISSUE-01 hecho

- `GET /content/programs`, DF-05-01, contratos/Zod
- Evidencia: `docs/evidence/SPEC-05/batch-23/issue-01-list-api.md`

## ISSUE-02 hecho (seed)

- Siete programas en `pnpm db:seed`; Plan B manipura…sahasrara en `plan-b-program-day-1.ts`
- Evidencia: `docs/evidence/SPEC-05/batch-23/issue-02-seven-program-seed.md`

## Siguiente (pointer)

- `/next-issue` → ISSUE-03 (seed-wave-plan + cierre evidencia BATCH-23)
