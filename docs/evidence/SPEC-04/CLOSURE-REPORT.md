# Informe de cierre — SPEC-04 (vertical Muladhara demo)

| Campo | Valor |
|-------|--------|
| **Identificador** | SPEC-04 |
| **Estado** | **COMPLETED** |
| **Fecha de cierre** | 2026-12-15 |
| **Etapa** | STAGE-04 |

## 1. Resultado

**Demo Android Muladhara** de extremo a extremo sobre fundamentos SPEC-03: API con seed editorial día 1, **Home** y **actividad** producto, capas visuales Skia acordadas, **multimedia** en el flujo del día cuando la API expone URL, **progreso local** sin cuenta, y runbook + tabla E2E en evidencia. No incluye APK interno (STAGE-06), tabs Diario/Mi camino completas (STAGE-07) ni sync/cuenta.

## 2. Criterios SPEC-04 — Resultado observable (6 filas)

| # | Criterio SPEC-04 | Pass | Evidencia principal |
|---|------------------|------|---------------------|
| 1 | **API:** programa `muladhara`, jornada demo (día 1), modalidades/bloques no-fixture; plan 21×4 documentado | Sí | [batch-17](batch-17/README.md) · [df-04-01-day-demo](batch-17/df-04-01-day-demo.md) · [seed-wave-plan](batch-17/seed-wave-plan.md) |
| 2 | **Mobile Home:** experiencia Muladhara Android (mockup v1.2 en alcance acordado) | Sí | [STAGE-04 HOME-01](../STAGE-04/HOME-01-implementation.md) · [batch-18](batch-18/README.md) |
| 3 | **Mobile actividad:** pantalla día consumiendo jornada API programa 1 | Sí | [batch-19](batch-19/README.md) |
| 4 | **Skia y media:** capas visuales Home/actividad; audio/vídeo del día demo si API lo expone | Sí | [batch-20](batch-20/README.md) · spikes SPEC-02 base en [SPEC-02 CLOSURE](../SPEC-02/CLOSURE-REPORT.md) |
| 5 | **Progreso local:** avance día/modalidades persistido tras reinicio (sin `userId`) | Sí (código + checklist) | [batch-21](batch-21/README.md) · [df-04-02](batch-21/df-04-02-local-progress.md); E2E dispositivo fila humana **PENDING** en [runbook](batch-22/demo-android-runbook.md) |
| 6 | **Evidencia:** informe cierre + checklist Android | Sí | Este documento · [demo-android-runbook](batch-22/demo-android-runbook.md) |

**Nota E2E humano:** la implementación y verificación automática (`lint`/`typecheck`) están cerradas; la columna **Humano Android** del runbook queda en **PENDING** hasta ejecución manual de pasos A–F (opcional antes de STAGE-05).

## 3. Criterios de aceptación SPEC (§ checklist 1–7)

| # | Criterio SPEC §Criterios de aceptación | Pass | Notas |
|---|----------------------------------------|------|-------|
| 1 | Home Muladhara coherente con API jornada sugerida | Sí | batch-18 + integración content-api |
| 2 | Actividad día demo desde API | Sí | batch-19 |
| 3 | Flujo multimedia día demo | Sí | batch-20 |
| 4 | Progreso día demo tras cerrar app | Sí (código) | batch-21; validación física pendiente runbook |
| 5 | Skia/capa visual sin regresión grave documentada | Sí | evidencia batches 18–20; sin benchmark formal |
| 6 | `pnpm lint` / `typecheck` raíz | Sí | 2026-12-15 — runbook §6 |
| 7 | Todos los batches SPEC-04 `completed` | Sí | §4 abajo |

## 4. Batches

| Batch | Estado | Índice evidencia |
|-------|--------|------------------|
| BATCH-17 | completed | `batch-17/` |
| BATCH-18 | completed | `batch-18/README.md` |
| BATCH-19 | completed | `batch-19/README.md` |
| BATCH-20 | completed | `batch-20/README.md` |
| BATCH-21 | completed | `batch-21/README.md` |
| BATCH-22 | completed | `batch-22/README.md` |

## 5. Verificación monorepo (2026-12-15)

```bash
pnpm lint      # OK
pnpm typecheck # OK
```

## 6. Siguiente paso producto / planning

- **STAGE-05** — según [GLOBAL-PLAN](../../planning/GLOBAL-PLAN.md) (persistencia/ampliación MVP; no reabrir vertical Muladhara demo salvo fixes).
- Gobierno: `PROJECT-STATE` → revisión humana cierre SPEC-04 (`complete_spec`); planning etapa siguiente si aplica.

## 7. Trazabilidad catálogo

[`APPLICATION-CATALOG.md`](../../02-architecture/APPLICATION-CATALOG.md) actualizado en BATCH-22-ISSUE-03: capacidades **demo SPEC-04** marcadas frente a **planificado** STAGE-06+.