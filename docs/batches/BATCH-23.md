# BATCH-23 — Catálogo API 7 programas + marco seed/oleadas

- **SPEC:** [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- **Estado:** in_progress
- **Objetivo:** Exponer **catálogo de siete programas** vía API, registrar **DF-05-01** y el **marco de oleadas** SPEC-05, y sembrar **estructura editorial mínima** (programa + criterio jornada cargable) sin ejecutar oleadas masivas Muladhara 2–21 ni contenido completo 2–7 (BATCH-24/25).

## Alcance

- Decisión **DF-05-01** (jornada mínima “programa cargable”) en `docs/evidence/SPEC-05/batch-23/`.
- Endpoint de **listado** de programas publicados (metadatos, orden) + extensión contratos/OpenAPI si aplica.
- Seed Prisma: **siete programas** (slugs alineados producto/chakra catalog) con metadatos; jornada mínima por programa según DF-05-01 (estructura válida; contenido real solo donde inventario exista — Muladhara día 1 hereda seed SPEC-04).
- Documento **SPEC-05 seed-wave-plan** (continuación de `batch-17/seed-wave-plan.md`) para batches 24–25.
- Evidencia índice `docs/evidence/SPEC-05/batch-23/` + verificación HTTP/e2e.
- Tests raíz `lint` / `typecheck` sin regresión documentada.

## Exclusiones

- Oleadas días 2–21 Muladhara y programas 2–7 con bloques editoriales → **BATCH-24/25**.
- Admin UI → **BATCH-26**.
- Mobile multi-programa / caché → **BATCH-27**.
- Dinámica producto “avanzar al día siguiente” tras completar (fuera SPEC-05).

## Issues

- [BATCH-23-ISSUE-01](../issues/BATCH-23.md#batch-23-issue-01-df-05-01-and-programs-catalog-read-api) — DF-05-01 and programs catalog read API
- [BATCH-23-ISSUE-02](../issues/BATCH-23.md#batch-23-issue-02-seven-program-seed-shells-and-minimum-day-structure) — Seven-program seed shells and minimum day structure
- [BATCH-23-ISSUE-03](../issues/BATCH-23.md#batch-23-issue-03-spec-05-seed-wave-plan-and-batch-23-evidence) — SPEC-05 seed-wave plan and BATCH-23 evidence

## Fuentes

- SPEC-05 § Catálogo API y marco seed (BATCH-23)
- [DOC-03.1](../00-product-definition/DOC-03.1.md), [chakraCatalog.ts](../../apps/mobile/features/home/catalog/chakraCatalog.ts)
- [batch-17 seed-wave-plan](../evidence/SPEC-04/batch-17/seed-wave-plan.md)
- `apps/api/src/content/`, `apps/api/prisma/`