---
name: next-spec
description: Generate the next SPEC listed in the current stage planning doc after reading GLOBAL-PLAN, stage doc, and domain sources. Use when the user invokes /next-spec.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.0"
  license: MIT
---

# /next-spec — Siguiente SPEC de la etapa

> [!CRITICAL]
> Genera la SPEC directamente. No sobrescribas un archivo existente en `docs/specs/`. No marques **Approved** en la SPEC: dejar **Draft** y `next_action: approve_spec`. No hagas commit.

## Antes de escribir

1. [source-authority.md](../eurega-workflow/references/source-authority.md)
2. `PROJECT-STATE.md`
3. `current.stage_document` — si no es `docs/planning/stages/STAGE-NN.md`, intentar leer ese path; **si falta el stage doc**, detener: indicar `/next-etapa` primero.
4. `GLOBAL-PLAN.md` §1 y fila de la etapa actual
5. DOCs que el stage doc o AGENTS.md listen para esa SPEC
6. [spec-template.md](../eurega-workflow/references/spec-template.md)
7. SPECs de referencia de estilo: `docs/specs/SPEC-01-monorepo-foundation.md`, `docs/specs/SPEC-02-stack-validation-spike.md` (solo estructura, no copiar alcance)

## Elegir la SPEC

1. En el checklist de SPECs del **stage doc**, primera fila con estado `planned` o *por generar* **sin** archivo en `docs/specs/` enlazado.
2. Si el archivo ya existe → saltar a la siguiente fila.
3. Si **ninguna** SPEC pendiente de generar:
   - Detener.
   - Informar qué SPEC(s) ya existen.
   - Indicar siguiente paso: `/next-batch` si hay SPEC aprobada con batches `planned`, o aprobación humana si la SPEC está en Draft.

**No inventar** SPEC-03 para STAGE-02 si el stage doc / GLOBAL-PLAN solo prevén SPEC-02.

## Contenido

- Ruta: `docs/specs/SPEC-NN-<slug-kebab>.md` (convención del repo).
- Batches: checklist con IDs que el stage doc o GLOBAL-PLAN anticipen; si no hay detalle, placeholders `planned` y texto “definir en refinamiento” solo si el stage doc lo permite.
- Trazabilidad explícita a GLOBAL-PLAN y fuentes leídas.

## Actualizar artefactos padre

- Checklist en `docs/planning/stages/STAGE-NN.md`: enlace y estado `draft`.
- `PROJECT-STATE`: `spec_id`, `spec_document`, `status.spec: draft`, `next_action: approve_spec`.

## Paradas

- Sin stage doc
- SPEC objetivo ya en disco
- Contradicción stage vs GLOBAL-PLAN

## Al terminar

Mensaje claro: archivo creado, **el usuario debe aprobar** la SPEC antes de `/next-batch`.