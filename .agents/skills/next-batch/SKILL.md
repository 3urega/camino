---
name: next-batch
description: Create the next planned BATCH file from the active SPEC, then run create-batch-issues for that batch after reading source docs. Use when the user invokes /next-batch.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.0"
  license: MIT
---

# /next-batch — Siguiente BATCH + issues

> [!CRITICAL]
> Crea `docs/batches/BATCH-NN.md` y luego ejecuta el flujo de [create-batch-issues](../create-batch-issues/SKILL.md) para el mismo NN. No redefinas alcance fuera de la SPEC. No hagas commit.

## Antes de escribir

1. [source-authority.md](../eurega-workflow/references/source-authority.md)
2. `PROJECT-STATE.md` — SPEC debe estar **approved** (`status.spec: approved` o estado Approved en la SPEC). Si Draft → detener: pedir aprobación humana.
3. Documento SPEC activo (`current.spec_document`)
4. Sección **BATCH-NN** dentro de la SPEC (objetivo, issues previstas) — fuente de alcance si el batch aún no tiene archivo
5. [batch-template.md](../eurega-workflow/references/batch-template.md)
6. `AGENTS.md` — DOCs técnicos citados por la SPEC

## Elegir el BATCH

1. En el checklist de batches de la SPEC, primer `BATCH-NN` con estado `planned` **sin** `docs/batches/BATCH-NN.md`.
2. Si el archivo batch existe pero **no** `docs/issues/BATCH-NN.md` → solo ejecutar create-batch-issues.
3. Si ambos existen → alinear pointer (`execute_issue`) y detener sin regenerar.

## Paso A — Crear batch

Ruta: `docs/batches/BATCH-NN.md`

- Copiar objetivo y alcance desde la sección homónima de la SPEC.
- Estado: `in_progress`.
- SPEC: enlace al documento padre.

Actualizar checklist en la SPEC: ese batch → `in_progress`.

## Paso B — Issues

Seguir **íntegramente** [create-batch-issues/SKILL.md](../create-batch-issues/SKILL.md) invocando con el mismo `NN` (equivalente a `/create-batch-issues NN`).

Eso crea `docs/issues/BATCH-NN.md`, publica en GitHub y actualiza PROJECT-STATE (`execute_issue` si la publicación OK; si no, `publish_issues`).

## Actualizar PROJECT-STATE (si create-batch-issues no lo hizo)

- `batch_id`, `batch_document`
- `issue_document` → `docs/issues/BATCH-NN.md`
- Primera issue en `issue_id`
- `next_action` → `execute_issue`

## Paradas

- SPEC no aprobada
- No hay batch `planned` sin archivo
- Conflicto SPEC ↔ GLOBAL-PLAN §1
- create-batch-issues detecta issues ya existentes — respetar su parada

## Al terminar

Mensaje: batch + issues creados, primera issue ID, siguiente comando **`/next-issue`**.