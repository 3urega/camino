# BATCH-19-ISSUE-02 — UI actividad (modalidades + bloques API)

## Implementación

| Pieza | Ruta |
|-------|------|
| Orden modalidades | `features/activity/lib/modalityOrder.ts` |
| Etiquetas bloque | `features/activity/lib/blockKindLabel.ts` |
| Selector | `features/activity/components/ActivityModalityPicker.tsx` |
| Bloque editorial | `features/activity/components/ActivityEditorialBlock.tsx` |
| Cuerpo pantalla | `features/activity/components/ActivityDayBody.tsx` |
| Orquestación | `features/activity/screens/ActivityDayScreen.tsx` |

## Strings esperados (seed día 1)

| Elemento | Valor |
|----------|--------|
| Modalidades (chips) | Principiante, Medio, Avanzado, Experto (4) |
| Enseñanza principiante (inicio body) | *La seguridad es una necesidad humana fundamental…* |
| Kinds en UI | Enseñanza, Práctica, Reflexión, Afirmación (principiante) |

## Prueba manual

```bash
pnpm db:seed && pnpm dev:api && pnpm dev:mobile
```

1. Spikes → **Actividad producto día 1** (o `/activity/muladhara/1`).
2. Cambiar chip entre las **4** modalidades; cada una muestra bloques con tipo, título y cuerpo API.
3. Principiante → bloque **Enseñanza** con texto DOC-03.1 §4.1.
4. Pull-to-refresh mantiene contenido.
5. API apagada tras carga previa → banner caché stale si `fetchEditorialDay` devuelve stale.

## Verificación

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

OK en sesión cierre ISSUE-02 (2026-12-15).

## Fuera de alcance (batch)

Reproducción AV, Skia fondo, Home → actividad (ISSUE-03), progreso local (BATCH-21).