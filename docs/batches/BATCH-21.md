# BATCH-21 — Progreso local Muladhara

- **SPEC:** [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- **Estado:** in_progress
- **Objetivo:** Persistir en dispositivo el **progreso del día demo** Muladhara (iniciado / completado y engagement existente) usando la fachada **DF-03-02** (`local-store`), exponer lectura en **Home** y **actividad**, y cumplir el criterio SPEC-04 §4 tras reinicio de app.

## Alcance

- Cerrar **DF-04-02** (profundidad mínima: `dayStarted` + `dayCompleted`; Plan B documentado si se difiere granularidad por modalidad).
- Extender `dayEngagementStore` (o módulo hermano) sin romper diario/reto ya persistidos.
- Marcar **día iniciado** al entrar en pantalla actividad producto (jornada cargada desde API).
- Mantener marcado manual **día completado** y escrituras de diario/reto (BATCH-19).
- **Home:** reflejar estado del día sugerido (p. ej. «Práctica de hoy») desde almacenamiento local.
- Evidencia: `docs/evidence/SPEC-04/batch-21/` con script reinicio app (SPEC §4).

## Exclusiones

- Cuenta usuario / sync nube (STAGE-08+).
- Progreso granular por modalidad/bloque como requisito (solo Plan B documentado).
- Programas 2–7 y jornadas distintas del día 1 salvo que la ruta ya las soporte.
- BATCH-22 demo script y cierre SPEC (batch siguiente).

## Issues

- [BATCH-21-ISSUE-01](../issues/BATCH-21.md#batch-21-issue-01-df-04-02-and-local-day-progress-model-on-device) — DF-04-02 and local day progress model on device — [GitHub #33](https://github.com/3urega/camino/issues/33)
- [BATCH-21-ISSUE-02](../issues/BATCH-21.md#batch-21-issue-02-activity-lifecycle-writes-started-and-completed-state) — Activity lifecycle writes started and completed state — [GitHub #34](https://github.com/3urega/camino/issues/34)
- [BATCH-21-ISSUE-03](../issues/BATCH-21.md#batch-21-issue-03-home-reads-local-progress-and-batch-21-evidence-closure) — Home reads local progress and BATCH-21 evidence closure — [GitHub #35](https://github.com/3urega/camino/issues/35)

## Fuentes

- SPEC-04 § Progreso local (BATCH-21), criterio aceptación 4, DF-04-02
- [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md) progreso / práctica
- [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md) progreso usuario
- Persistencia: [issue-01-df-03-02](../evidence/SPEC-03/batch-15/issue-01-df-03-02-persistence.md)
- Código: `apps/mobile/lib/local-store.ts`, `features/activity/lib/dayEngagementStore.ts`
- Home: `PracticeTodayCard.tsx`, `useHomeProgramSummary.ts`
- Actividad: `ActivityDayScreen.tsx`, `ActivityEngagementBlocks.tsx`