---
name: next-issue
description: Implement the current issue from PROJECT-STATE after reading the issue contract, SPEC, batch, and authoritative product docs. Use when the user invokes /next-issue.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.0"
  license: MIT
---

# /next-issue — Ejecutar issue activa

> [!CRITICAL]
> Implementa **solo** el Scope de la issue. No amplies SPEC ni GLOBAL-PLAN. Si hay contradicción con DOC de producto, **detente**. No hagas commit salvo que el usuario lo pida.

## Antes de codificar

1. [source-authority.md](../eurega-workflow/references/source-authority.md)
2. `PROJECT-STATE.md` — requiere `issue_id`, `issue_document`, `spec_document`, `batch_document`
3. `docs/issues/BATCH-NN.md` — sección de la issue activa (inglés: Result, Scope, Out of scope, Contracts)
4. `docs/batches/BATCH-NN.md`
5. SPEC padre
6. DOCs que la SPEC o la issue citen (STACK, DOC-06 para spikes; DOC-04/07 solo si la issue lo exige)
7. Código existente **solo** en rutas que Scope indique

Si `next_action` no es `execute_issue` / `publish_issues` → informar y sugerir `/next-batch`.

## Implementación

- Cambios mínimos para cumplir **Result** y **todos** los acceptance criteria (si la issue define varias etapas internas o criterios ordenados, completa el slice entero antes de cerrar; ver [issue-guidelines.md § Varias etapas](../create-batch-issues/references/issue-guidelines.md)).
- Spikes SPEC-02: código desechable o bajo `apps/*` claramente acotado; evidencia en `docs/evidence/SPEC-02/batch-NN/` (crear carpetas si hace falta: notas, capturas, comandos).
- Verificación: al menos `pnpm lint` y `pnpm typecheck` en raíz si tocaste TS; añadir `pnpm test` si la issue lo implica.

## Cierre de la issue

En `docs/issues/BATCH-NN.md`:

- Marcar issue `Status: completed` (o checkbox en List).
- Si es la última del batch → actualizar batch a `completed` en `docs/batches/` y checklist SPEC; `PROJECT-STATE` `next_action: complete_batch` o `plan_next_batch`.

Si quedan issues:

- `issue_id` → siguiente en orden del List
- `next_action` → `execute_issue`

`status.issue` → `in_progress` o `completed` según caso.

## Paradas

- Scope ambiguo
- Tests fallidos sin fix claro
- Necesidad de cambiar arquitectura no prevista en SPEC → registrar en evidencia, no implementar en silencio

## Al terminar

Mensaje: qué se hizo, dónde está la evidencia, si ejecutar otra vez `/next-issue` o `/next-batch`.