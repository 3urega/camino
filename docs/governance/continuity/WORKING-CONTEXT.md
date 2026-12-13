# Contexto de trabajo (caché agente)

**No es fuente de verdad.** Ante conflicto, mandan `PROJECT-STATE.md` y la SPEC activa.

---

## Snapshot activo

```yaml
valid_until: 2026-12-27
tarea: BATCH-15-ISSUE-03 — nav producto + Loading/Error/Empty
alineado_con:
  stage_id: STAGE-03
  spec_id: SPEC-03
  batch_id: BATCH-15
  issue_id: BATCH-15-ISSUE-03
  next_action: execute_issue
invalidar_si:
  - Cambia PROJECT-STATE
```

### Cliente contenido (ISSUE-02)

- `apps/mobile/lib/content-api.ts`, `content-cache.ts`
- Spike: `/spikes/content-api`

### Pendiente inmediato

1. `/next-issue` — `(product)` router, Home placeholder, componentes async UI.

*Última actualización: 2026-12-13 — ISSUE-02 cerrada.*