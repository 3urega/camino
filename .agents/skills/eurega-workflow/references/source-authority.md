# Fuentes de verdad — orden de lectura (Camino / Eurega)

Todas las skills `/next-*` y `create-batch-issues` deben leer las fuentes en este orden **antes** de generar o modificar artefactos o código. No recorrer el repositorio entero.

## 1. Jerarquía en conflicto

Si dos fuentes se contradicen sobre alcance, comportamiento o números (p. ej. días por programa):

1. `docs/governance/continuity/PROJECT-STATE.md` — solo **navegación** (qué artefacto está activo).
2. `docs/planning/GLOBAL-PLAN.md` — entregable y etapas STAGE-0N.
3. `docs/planning/stages/STAGE-NN.md` — planning de etapa (cuando exista).
4. SPEC → BATCH → ISSUE activos (rutas del pointer).
5. Producto / dominio / arquitectura según `AGENTS.md` (matriz y router): DOC-04, DOC-05, DOC-07, DOC-06, STACK, etc.
6. `docs/README.md` — **índice**, no norma.

**Parada:** describir el conflicto, citar rutas y secciones, **no** resolver en silencio ni sobrescribir la fuente de mayor autoridad.

Framework: `docs/eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md` §9.2.

## 2. Lectura mínima por operación

| Operación | Leer obligatoriamente |
|-----------|------------------------|
| Cualquier `/next-*` | Este archivo + `PROJECT-STATE` + `AGENTS.md` |
| `/next-etapa` | + `GLOBAL-PLAN` §3 |
| `/next-spec` | + stage doc + DOCs que la etapa liste |
| `/next-batch` | + SPEC activa + batch section en SPEC si el batch aún no tiene archivo |
| `/next-issue` | + `docs/issues/BATCH-NN.md` (issue activa) + SPEC + batch |
| Spike técnico (SPEC-02) | + STACK §12, DOC-06 (decisiones ARCH relevantes) |

## 3. Qué no hacer

- No inventar convenciones Eurega (nombres de campos del pointer, IDs) — usar [`pointer-transitions.md`](pointer-transitions.md).
- No marcar SPEC **Approved** sin aprobación explícita del usuario en conversación o nota fechada en la SPEC.
- No regenerar `docs/issues/BATCH-NN.md` si ya existe (`create-batch-issues`).
- No ampliar alcance de una issue más allá de Scope / SPEC / GLOBAL-PLAN.