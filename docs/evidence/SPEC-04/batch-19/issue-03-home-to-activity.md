# BATCH-19-ISSUE-03 — Home → actividad producto

## Cambio

| Entrada Home | Antes (ISSUE-02) | Después |
|--------------|------------------|---------|
| Hero CTA (Muladhara) | `/fundamentals` | `/activity/muladhara/1` |
| «Práctica de hoy» tap (`ready`) | Mismo que CTA | `/activity/muladhara/1` |
| CTA otros programas | `/mi-camino` | Sin cambio |

Helper único: `apps/mobile/features/home/navigation/pushProductActivityDay.ts` (`programIdToContentSlug` + `SUGGESTED_DAY_ORDINAL`).

## `fundamentals`

Sigue en stack raíz (`app/fundamentals.tsx`) para SPEC-03 / persistencia local. **No** es el flujo producto Muladhara tras BATCH-19.

## Prueba manual

```bash
pnpm db:seed && pnpm dev:api && pnpm dev:mobile
```

1. **Inicio** con Muladhara activo → CTA hero → pantalla actividad con 4 modalidades y contenido API.
2. Volver atrás (header) → pestaña **Inicio** sin stack roto.
3. Tarjeta **Práctica de hoy** en `ready` → misma actividad día 1.
4. Regresión Home: [`HOME-06`](../../STAGE-04/HOME-06-api-integration.md) — hero/práctica siguen mostrando copy API en Inicio.

## Checklist integración

| # | Comprobación | Pass | Fail |
|---|--------------|------|------|
| 1 | CTA Muladhara → actividad día 1 | | |
| 2 | Práctica ready → misma ruta | | |
| 3 | Back → Inicio | | |
| 4 | Contenido actividad = API seed (no fixture vacío) | | |

**Revisión visual mockup actividad v1.2:** opcional / humana (paralelo a DF-04-04 en Home); no bloquea cierre técnico BATCH-19.

## Verificación repo

```bash
pnpm typecheck
pnpm lint
```

OK en sesión cierre ISSUE-03 (2026-12-15).