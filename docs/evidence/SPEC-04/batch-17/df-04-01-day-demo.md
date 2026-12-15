# DF-04-01 — Día demo vs cobertura 21×4

| Campo | Valor |
|-------|--------|
| ID | DF-04-01 |
| SPEC | [SPEC-04](../../../specs/SPEC-04-vertical-muladhara.md) |
| Fecha | 2026-12-15 |
| Estado | Cerrada |

## Decisión

**Día demo E2E por defecto:** ordinal **1** del programa `muladhara` (MUL-D01), con **cuatro modalidades** y texto de [DOC-03.1](../../../00-product-definition/DOC-03.1.md) §4.1.

**Implementación:** seed en `apps/api/prisma/seed/muladhara-day-1.ts` + orquestador `seed.ts`. Misma jornada sirve demo Android (STAGE-04), pantalla Fundamentals, spikes `content-api` y futura Home/actividad (BATCH-18–19).

**Cobertura 21×4:** no se importa en un solo lote. Oleadas documentadas en [seed-wave-plan.md](./seed-wave-plan.md) (días 2–7, 8–14, 15–21).

## Plan B (si el alcance del demo cambia)

| Opción | Cuándo | Qué hacer |
|--------|--------|-----------|
| **A (vigente)** | Demo STAGE-04 | Mantener día **1** como única jornada seed hasta oleada siguiente. |
| **B** | Necesidad de otro día E2E | Cambiar ordinal demo solo con decisión fechada nueva y actualizar seed + e2e + evidencia; no duplicar slugs. |

## Relación DF-04-02 (solo referencia)

Progreso local (BATCH-21): mínimo **día demo iniciado/completado** por programa; granularidad por modalidad queda como Plan B en SPEC-04. El seed editorial **no** incluye tablas de progreso usuario.

## Coexistencia Fundamentals / «fixture» / producto

- Tras BATCH-17-ISSUE-01 hay **un solo** seed editorial (`pnpm db:seed`): contenido producto día 1.
- El export `EDITORIAL_FIXTURE_PROGRAM_SLUG` y `seedEditorialFixture()` conservan nombre por compatibilidad e2e; ya **no** cargan copy placeholder SPEC-03.
- `apps/mobile/app/(tabs)/fundamentals.tsx` y Home consumen la misma API; no requieren fixture paralelo.

## Trazabilidad

- Seed: [issue-01-seed.md](./issue-01-seed.md)
- API: [issue-03-api-verification.md](./issue-03-api-verification.md)
- Oleadas: [seed-wave-plan.md](./seed-wave-plan.md)