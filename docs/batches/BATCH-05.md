# BATCH-05 — Contrato API y consumo móvil

- **SPEC:** [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- **Estado:** in_progress
- **Objetivo:** Flujo representativo API → móvil con OpenAPI (spike STAGE-02, RISK-02-01).

## Alcance

- Módulo spike en NestJS con operaciones de lectura y escritura triviales (sin dominio pedagógico).
- Contrato OpenAPI/Swagger consumible y verificable (curl o e2e).
- Pantalla spike en React Native que consume el API con caso de éxito y error de red visible.

## Exclusiones

- Modelos de programa, usuario, diario o contenido Muladhara.
- Autenticación y contratos definitivos de producto.
- Despliegue remoto (BATCH-11).

## Issues

- [BATCH-05-ISSUE-01](../issues/BATCH-05.md#batch-05-issue-01-spike-openapi-endpoints) — Spike OpenAPI endpoints — [GitHub #1](https://github.com/3urega/camino/issues/1)
- [BATCH-05-ISSUE-02](../issues/BATCH-05.md#batch-05-issue-02-mobile-spike-screen-consumes-api) — Mobile spike screen consumes API — [GitHub #2](https://github.com/3urega/camino/issues/2)

## Fuentes

- SPEC-02 § BATCH-05
- STACK §12 ítems 5–6
- Evidencia: `docs/evidence/SPEC-02/batch-05/`