# BATCH-21-ISSUE-03 — Home lee progreso local

| Campo | Valor |
|-------|--------|
| Issue | [BATCH-21-ISSUE-03](../../../issues/BATCH-21.md) · [GitHub #35](https://github.com/3urega/camino/issues/35) |
| Fecha | 2026-12-15 |

## UI

[`PracticeTodayCard.tsx`](../../../../apps/mobile/features/home/components/PracticeTodayCard.tsx) usa `useDayProgress(programIdToContentSlug(programId), SUGGESTED_DAY_ORDINAL)` cuando el programa tiene seed editorial (`muladhara`).

Etiquetas (español, tono neutro):

| `DayProgressStatus` | Texto |
|---------------------|--------|
| `not_started` | Sin empezar |
| `in_progress` | En curso |
| `completed` | Completado |

La etiqueta aparece en la fila de metadatos del día sugerido cuando la jornada API está en `ready`. `useFocusEffect` recarga al volver a Home desde actividad.

## Checklist cold start (SPEC-04 criterio 4)

| Paso | Acción | Esperado | Sesión agente |
|------|--------|----------|---------------|
| A | Home sin haber abierto actividad | «Sin empezar» en Práctica de hoy (si día 1 cargado) | no ejecutado en dispositivo |
| B | Abrir actividad día 1 | Storage `dayStarted` | ver [issue-02](./issue-02-activity-progress-writes.md) |
| C | Volver a Home (tab / back) | «En curso» | no ejecutado en dispositivo |
| D | Marcar día completado en actividad | — | — |
| E | Home de nuevo | «Completado» | no ejecutado en dispositivo |
| F | Cerrar app; reabrir Home | Misma etiqueta tras cold start | **Pendiente validación humana Android** |

**Veredicto código:** PASS (wire + labels + hook refresh). **E2E dispositivo:** pendiente anotar PASS/FAIL en tabla tras pasos A–F.

## Automático

```bash
pnpm typecheck
pnpm lint
```