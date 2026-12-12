# Contexto de trabajo (caché agente)

**No es fuente de verdad.** Ante conflicto, mandan `PROJECT-STATE.md` y la SPEC activa.

---

## Snapshot activo

```yaml
valid_until: 2025-12-25
tarea: ejecutar STAGE-02 — empezar BATCH-05 (API + móvil)
alineado_con:
  stage_id: STAGE-02
  spec_id: SPEC-02
  batch_id: BATCH-05
  next_action: start_batch_05
invalidar_si:
  - Cambia PROJECT-STATE
  - Se cierra BATCH-05 o cambia batch activo
```

### Pendiente inmediato

1. Crear `docs/batches/BATCH-05.md` (+ issues según skill si aplica).
2. Implementar spikes BATCH-05-ISSUE-01 y 02 (ver SPEC-02).

*Última actualización: 2025-12-12 — SPEC-02 aprobada.*