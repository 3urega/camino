# BATCH-17 — API + seed Muladhara (día demo; plan 21×4)

- **SPEC:** [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- **Estado:** completed
- **Objetivo:** Sustituir el fixture SPEC-03 por un **día demo** Muladhara (default **día 1**) con **cuatro modalidades** y bloques alineados a DOC-03.1 / modelo pedagógico; documentar el camino de seed hacia **21×4**; validar lectura vía API existente sin romper spikes.

## Alcance

- Decisión **DF-04-01** registrada con Plan B (oleadas días 2–21).
- Seed editorial **no-fixture** para `muladhara` ordinal **1**: `principiante`, `medio`, `avanzado`, `experto` con textos trazables a DOC-03.1 §4.1 (sin inventar jornadas masivas en código).
- Metadatos de programa (título/descripción producto) coherente con Programa 1.
- Referencias media bajo política BATCH-13 donde el día demo las use; reutilizar fixtures dev donde falte asset real.
- Evidencia en [`docs/evidence/SPEC-04/batch-17/`](../evidence/SPEC-04/batch-17/README.md) (decisión, seed, verificación HTTP).
- Tests e2e de contenido actualizados para el payload día demo (4 modalidades).
- Plan documentado de oleadas seed (días 2–21) sin ejecutarlo en este batch.

## Exclusiones

- Home / actividad mobile (BATCH-18–19).
- Progreso local (BATCH-21).
- Import masivo de todo DOC-03.1 en un solo lote.
- Nuevos programas 2–7.
- Admin CMS.

## Issues

- [BATCH-17-ISSUE-01](../issues/BATCH-17.md#batch-17-issue-01-muladhara-day-1-demo-seed-four-modalities) — Muladhara day-1 demo seed (four modalities) — completed — [GitHub #21](https://github.com/3urega/camino/issues/21)
- [BATCH-17-ISSUE-02](../issues/BATCH-17.md#batch-17-issue-02-df-04-01-and-21x4-seed-wave-roadmap) — DF-04-01 and 21×4 seed wave roadmap — completed — [GitHub #22](https://github.com/3urega/camino/issues/22)
- [BATCH-17-ISSUE-03](../issues/BATCH-17.md#batch-17-issue-03-content-api-e2e-and-evidence-for-day-demo) — Content API e2e and evidence for day demo — completed — [GitHub #23](https://github.com/3urega/camino/issues/23)

## Fuentes

- SPEC-04 § Contenido y API (BATCH-17), DF-04-01
- [DOC-03.1](../00-product-definition/DOC-03.1.md) §4.1 (día 1)
- [modelo-pedagogico.md](../00-product-definition/modelo-pedagogico.md) §5
- [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md)
- `apps/api/prisma/seed.ts`, `apps/api/src/content/`, `packages/schemas`
- Cierre SPEC-03 BATCH-14 seed (fixture de referencia)