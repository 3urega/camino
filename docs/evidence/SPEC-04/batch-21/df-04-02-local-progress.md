# DF-04-02 — Profundidad progreso local (dispositivo)

| Campo | Valor |
|-------|--------|
| ID | DF-04-02 |
| SPEC | [SPEC-04](../../../specs/SPEC-04-vertical-muladhara.md) |
| Fecha | 2026-12-15 |
| Estado | Cerrada (BATCH-21-ISSUE-01) |

## Decisión

**Profundidad MVP (STAGE-04 vertical Muladhara):** progreso por **jornada**, identificada por `programSlug` + `dayOrdinal` (demo: `muladhara` + `1`, ver [DF-04-01](../batch-17/df-04-01-day-demo.md)).

**Campos en `DayEngagementState`** (un blob JSON por jornada):

| Campo | Tipo | Uso |
|-------|------|-----|
| `dayStarted` | `boolean?` | Usuario abrió la pantalla de actividad producto y la jornada cargó (ISSUE-02). |
| `startedAt` | `string?` | ISO-8601, opcional, fijado al primer `dayStarted`. |
| `dayCompleted` | `boolean?` | Marcado explícito por el usuario (panel seguimiento, BATCH-19). |
| `journal` | `Record<string,string>?` | Respuestas diario local. |
| `challengeCompleted` | `boolean?` | Reto marcado localmente. |

**Tri-state para UI** (`getDayProgressStatus`):

| Condición | `DayProgressStatus` |
|-----------|---------------------|
| Sin `dayStarted` ni `dayCompleted` | `not_started` (aunque exista journal/reto) |
| `dayStarted` y no `dayCompleted` | `in_progress` |
| `dayCompleted: true` | `completed` (aunque falte `dayStarted`) |

## Almacenamiento (DF-03-02)

| Capa | Detalle |
|------|---------|
| Fachada | [`local-store.ts`](../../../../apps/mobile/lib/local-store.ts) — `getJson` / `setJson`, prefijo AsyncStorage `camino:store:` |
| Clave lógica | `dayEngagement:{programSlug}:{dayOrdinal}` |
| Clave física ejemplo | `camino:store:dayEngagement:muladhara:1` |
| Módulo dominio | [`dayEngagementStore.ts`](../../../../apps/mobile/features/activity/lib/dayEngagementStore.ts) |
| Lectura UI | [`useDayProgress.ts`](../../../../apps/mobile/features/activity/hooks/useDayProgress.ts) |

Referencia persistencia: [DF-03-02 / BATCH-15](../../SPEC-03/batch-15/issue-01-df-03-02-persistence.md).

## Plan B — granularidad por modalidad / bloque

| Opción | Cuándo | Qué hacer |
|--------|--------|-----------|
| **A (vigente)** | MVP STAGE-04 | Mantener un solo estado por jornada; modalidad activa sigue en `preferences` (`depthLevel:{programSlug}`). |
| **B** | Producto exija “bloque completado” o progreso por modalidad | Nuevo sub-objeto en el blob o claves derivadas; no mezclar con tri-state global sin SPEC nueva. |

## Exclusiones explícitas

- Sin sync servidor ni cuenta (STAGE-08+).
- Sin SQLite en este batch salvo volumen futuro (Plan B DF-03-02).

## Trazabilidad

- Batch: [BATCH-21](../../../batches/BATCH-21.md)
- Issue: [BATCH-21-ISSUE-01](../../../issues/BATCH-21.md) · [GitHub #33](https://github.com/3urega/camino/issues/33)
- Escritura al abrir actividad: ISSUE-02 (pendiente)
- Home lectura: ISSUE-03 (pendiente)