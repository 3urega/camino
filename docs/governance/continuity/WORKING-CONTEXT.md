# Contexto de trabajo (caché agente)

**No es fuente de verdad.** Ante conflicto, mandan `PROJECT-STATE.md` y la SPEC activa.

---

## Snapshot activo

```yaml
valid_until: 2026-12-27
tarea: BATCH-18-ISSUE-02 — resumen programa API + día sugerido en Home
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-18
  issue_id: BATCH-18-ISSUE-02
  next_action: execute_issue
invalidar_si:
  - Cambia PROJECT-STATE
```

### Hechos con origen

- Batch: [`docs/batches/BATCH-18.md`](../../batches/BATCH-18.md) · Issues [`docs/issues/BATCH-18.md`](../../issues/BATCH-18.md).
- API día 1 seedeado: BATCH-17.

### Pendiente inmediato

1. **`/next-issue`** — cablear `PracticeTodayCard` a `fetchEditorialDay`.

*Última actualización: 2026-12-15 — `/next-batch` BATCH-18.*