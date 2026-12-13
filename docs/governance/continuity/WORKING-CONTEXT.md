# Contexto de trabajo (caché agente)

**No es fuente de verdad.** Ante conflicto, mandan `PROJECT-STATE.md` y la SPEC activa.

---

## Snapshot activo

```yaml
valid_until: 2026-12-27
tarea: BATCH-15-ISSUE-01 — DF-03-02 + capa persistencia móvil
alineado_con:
  stage_id: STAGE-03
  spec_id: SPEC-03
  batch_id: BATCH-15
  issue_id: BATCH-15-ISSUE-01
  next_action: execute_issue
invalidar_si:
  - Cambia PROJECT-STATE
```

### Pendiente inmediato

1. `/next-issue` — decisión DF-03-02 + módulo local storage en `apps/mobile/lib/`.

*Última actualización: 2026-12-13 — `/next-batch` BATCH-15.*