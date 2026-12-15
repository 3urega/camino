# DF-04-03 — Ruta pantalla actividad (Expo Router)

| Campo | Valor |
|-------|--------|
| ID | DF-04-03 |
| SPEC | [SPEC-04](../../../specs/SPEC-04-vertical-muladhara.md) |
| Fecha | 2026-12-15 |
| Estado | Cerrada (ruta producto ISSUE-01) |

## Decisión

| Tema | Elección |
|------|----------|
| Navegación | **Stack raíz** en `app/_layout.tsx` (hermano de `fundamentals`, `spikes`), no bajo `(tabs)` |
| Patrón de ruta | `/activity/[programSlug]/[dayOrdinal]` |
| Params | `programSlug` — slug API editorial (`muladhara`, …); `dayOrdinal` — entero ≥ 1 parseado en pantalla |
| Deep link demo E2E | **`/activity/muladhara/1`** (alineado [DF-04-01](../batch-17/df-04-01-day-demo.md)) |
| Archivos | Ruta: `apps/mobile/app/activity/[programSlug]/[dayOrdinal].tsx`; UI: `apps/mobile/features/activity/screens/ActivityDayScreen.tsx` |

## Relación con `fundamentals`

- **`fundamentals`** permanece como pantalla SPEC-03 (persistencia local de visita, prueba `PreferenceKeys.fundamentalsLastViewedAt`). No se elimina en BATCH-19; acceso manual o futuro enlace dev (no es destino Home producto).
- **Actividad producto** es la ruta `activity/...` orientada a mockup DOC-07 / BATCH-19–20.
- **ISSUE-03 (hecho):** Home Muladhara — hero CTA y «Práctica de hoy» (`ready`) usan `pushProductActivityDay` → `/activity/muladhara/1` vía [`pushProductActivityDay.ts`](../../../../apps/mobile/features/home/navigation/pushProductActivityDay.ts).

## Entrada temporal (QA sin Home)

- Deep link documentado arriba.
- Enlace dev en hub `app/spikes/index.tsx` → «Actividad producto día 1» (BATCH-19).

## Plan B

| Opción | Cuándo | Qué hacer |
|--------|--------|-----------|
| **A (vigente)** | MVP STAGE-04 | Params en path; un screen por jornada |
| **B** | Necesidad query-only | `activity/day?slug=&ordinal=` — requiere nueva decisión fechada y migración de enlaces |

## Trazabilidad

- Shell fetch: [issue-01-activity-shell.md](./issue-01-activity-shell.md)
- Batch: [BATCH-19.md](../../../batches/BATCH-19.md)