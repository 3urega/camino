# BATCH-14 — Modelo de contenido, contracts y API de lectura

- **SPEC:** [SPEC-03](../specs/SPEC-03-product-foundations.md)
- **Estado:** completed
- **Objetivo:** Persistir un subconjunto editorial alineado a DOC-05, exponer lectura vía OpenAPI/contratos compartidos y un seed mínimo (1 programa de prueba, 1 jornada, al menos 2 modalidades) para integración posterior en mobile.

## Alcance

- Decisión **DF-03-04** (profundidad del modelo: normalizado MVP vs recorte documentado).
- **Prisma** + migración: programa, unidad/jornada, modalidad, bloques/actividades, referencias media (paths compatibles [MEDIA-ASSET-POLICY](../03-engineering/MEDIA-ASSET-POLICY.md)).
- **DTOs** en `packages/contracts` y validación en `packages/schemas` donde aplique.
- **API Nest** de solo lectura (sin `userId` producto): p. ej. listado/detalle programa y detalle de una jornada con modalidades.
- **Seed** idempotente o script documentado: fixture «Muladhara-like» con 1 jornada y ≥2 modalidades; URLs media coherentes con fixtures BATCH-13.
- Evidencia y pruebas e2e bajo `docs/evidence/SPEC-03/batch-14/` según cierre de issues.

## Exclusiones

- Import masivo DOC-03.1, 21×4, Home/actividad producto (STAGE-04 / BATCH-16+).
- Escritura editorial, admin CMS, cuenta y progreso de usuario en DB.
- Consumo móvil producto (shell y cliente API: BATCH-15); spikes pueden reusar endpoints en evidencia opcional.

## Issues

- [BATCH-14-ISSUE-01](../issues/BATCH-14.md#batch-14-issue-01-editorial-content-prisma-model-and-df-03-04) — Editorial content Prisma model and DF-03-04 — [GitHub #12](https://github.com/3urega/camino/issues/12)
- [BATCH-14-ISSUE-02](../issues/BATCH-14.md#batch-14-issue-02-minimal-editorial-seed-fixture) — Minimal editorial seed fixture — [GitHub #13](https://github.com/3urega/camino/issues/13)
- [BATCH-14-ISSUE-03](../issues/BATCH-14.md#batch-14-issue-03-content-read-api-contracts-and-e2e) — Content read API contracts and e2e — [GitHub #14](https://github.com/3urega/camino/issues/14)

## Fuentes

- SPEC-03 § Contenido (BATCH-14), criterios de aceptación §3
- [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md), [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md)
- [MEDIA-ASSET-POLICY.md](../03-engineering/MEDIA-ASSET-POLICY.md), evidencia [batch-13](../evidence/SPEC-03/batch-13/README.md)
- `apps/api/prisma/`, `packages/contracts/`, `packages/schemas/`
- STAGE-03 §3 Sistema de contenido