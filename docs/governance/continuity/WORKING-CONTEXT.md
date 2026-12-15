# Contexto de trabajo (caché agente)

**No es fuente de verdad.** Ante conflicto, mandan `PROJECT-STATE.md` y la SPEC activa.

---

## Snapshot activo

```yaml
valid_until: 2026-12-27
tarea: Crear BATCH-18 (Home producto + integración API)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: null
  issue_id: null
  next_action: plan_next_batch
invalidar_si:
  - Cambia PROJECT-STATE
  - Existe BATCH-18.md
```

### Hechos con origen

- BATCH-17 cerrado: [`docs/batches/BATCH-17.md`](../../batches/BATCH-17.md), evidencia [`docs/evidence/SPEC-04/batch-17/`](../../evidence/SPEC-04/batch-17/README.md).
- API día 1 lista para mobile: `GET /content/programs/muladhara/days/1`.

### Pendiente inmediato

1. **`/next-batch`** → BATCH-18 según SPEC-04.
2. Integrar Home (`PracticeTodayCard`, programa activo) con contenido real ya seedeado.

*Última actualización: 2026-12-15 — cierre BATCH-17 / ISSUE-02.*