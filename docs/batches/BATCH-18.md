# BATCH-18 — Home producto mockup v1.2 + integración API

- **SPEC:** [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- **Estado:** completed
- **Objetivo:** Conectar la **Home** de producto (mockup v1.2, trabajo STAGE-04 HOME-01…HOME-05) con el **cliente content-api** y el seed día demo BATCH-17, de modo que «Práctica de hoy» y metadatos visibles reflejen API (no estado fixture vacío). Documentar cierre visual DF-04-04.

## Alcance

- **Práctica de hoy:** `PracticeTodayCard` carga jornada sugerida (ordinal **1** demo / primer día del programa API) para `activeProgramId` → slug `muladhara`.
- **Programa activo:** coherencia slug API ↔ `useHomeActiveProgram` / catálogo; opcional resumen programa (`fetchEditorialProgram`) donde la UI lo requiera (título día, coherencia copy).
- Reutilizar estados async BATCH-15 (`loading`, `error`, stale cache) y `content-api` existente.
- Evidencia integración + checklist mockup: [`docs/evidence/STAGE-04/HOME-06-api-integration.md`](../evidence/STAGE-04/HOME-06-api-integration.md) (índice [`batch-18/README.md`](../evidence/SPEC-04/batch-18/README.md)) con criterios DF-04-04 y captura Android 379×813.
- No regresión composición HOME-05 (hero, recorrido, CTA, tabs).

## Exclusiones

- Pantalla actividad día completa (BATCH-19).
- Skia hero overlays nuevos (BATCH-20); medallones chakra-energy ya en recorrido fuera de este batch salvo mantenimiento.
- Progreso local / «completado» (BATCH-21).
- Seed días 2–21.
- Tabs Mi camino / Diario / Biblioteca completas.

## Issues

- [BATCH-18-ISSUE-01](../issues/BATCH-18.md#batch-18-issue-01-home-practicetodaycard-from-content-api) — Home PracticeTodayCard from content API — completed — [GitHub #24](https://github.com/3urega/camino/issues/24)
- [BATCH-18-ISSUE-02](../issues/BATCH-18.md#batch-18-issue-02-home-program-summary-and-suggested-day-wiring) — Home program summary and suggested day wiring — completed — [GitHub #25](https://github.com/3urega/camino/issues/25)
- [BATCH-18-ISSUE-03](../issues/BATCH-18.md#batch-18-issue-03-home-06-api-integration-evidence-and-df-04-04-checklist) — HOME-06 evidence and DF-04-04 checklist — completed — [GitHub #26](https://github.com/3urega/camino/issues/26)

## Fuentes

- SPEC-04 § Home producto (BATCH-18), criterio aceptación 1, DF-04-04
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §5–§7
- [docs/design/proposals/v1.2/](../design/proposals/v1.2/)
- Evidencia previa: [HOME-05](../evidence/STAGE-04/HOME-05-structural-fix.md), [HOME-04](../evidence/STAGE-04/HOME-04-mockup-fidelity.md)
- BATCH-17 seed/API: [batch-17/README.md](../evidence/SPEC-04/batch-17/README.md)
- `apps/mobile/features/home/`, `apps/mobile/lib/content-api.ts`