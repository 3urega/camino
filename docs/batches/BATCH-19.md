# BATCH-19 — Pantalla actividad día Muladhara

- **SPEC:** [SPEC-04](../specs/SPEC-04-vertical-muladhara.md)
- **Estado:** completed
- **Objetivo:** Entregar la **pantalla de actividad producto** para la jornada demo **Muladhara día 1**, consumiendo `fetchEditorialDay` y mostrando modalidades y bloques alineados a DOC-07 y `pantalla_actividad_mockup.png`, con navegación desde Home / CTA hacia la ruta producto (decisión **DF-04-03**).

## Alcance

- Registrar **DF-04-03** (convención Expo Router: stack raíz, ruta parametrizada programa + ordinal).
- Pantalla actividad bajo `apps/mobile/features/activity/` (o estructura equivalente acordada en DF-04-03).
- Render de las **cuatro modalidades** y bloques (`teaching`, `practice`, `affirmation`, etc.) desde API seed BATCH-17.
- Estados async BATCH-15 en pantalla (`loading`, `error`, stale cache, empty).
- Entrada desde Home: hero CTA y «Práctica de hoy» → ruta actividad (sustituir `/fundamentals` como destino producto Muladhara; `fundamentals` puede quedar para SPEC-03/dev si se documenta).
- Evidencia: `docs/evidence/SPEC-04/batch-19/` + enlace a mockup v1.2; checklist hacia criterio SPEC-04 §2.
- Sin reproducción AV en pantalla (BATCH-20); sin progreso local (BATCH-21).

## Exclusiones

- Skia overlays actividad y players `expo-audio` / `expo-video` (BATCH-20).
- Persistencia «completado» / progreso (BATCH-21).
- Jornadas distintas del día 1 demo salvo que la ruta ya admita ordinal por parámetro.
- Programas 2–7 con contenido actividad completo.
- Rediseño Home (BATCH-18 cerrado).

## Issues

- [BATCH-19-ISSUE-01](../issues/BATCH-19.md#batch-19-issue-01-df-04-03-routing-and-activity-day-screen-shell-with-api-fetch) — DF-04-03 routing and activity day screen shell with API fetch — completed — [GitHub #27](https://github.com/3urega/camino/issues/27)
- [BATCH-19-ISSUE-02](../issues/BATCH-19.md#batch-19-issue-02-activity-ui-modalities-and-editorial-blocks-from-api) — Activity UI modalities and editorial blocks from API — completed — [GitHub #28](https://github.com/3urega/camino/issues/28)
- [BATCH-19-ISSUE-03](../issues/BATCH-19.md#batch-19-issue-03-home-navigation-wiring-and-activity-evidence-closure) — Home navigation wiring and activity evidence closure — completed — [GitHub #29](https://github.com/3urega/camino/issues/29)

## Fuentes

- SPEC-04 § Actividad día (BATCH-19), criterio aceptación 2, DF-04-03
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §7 actividad
- [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md) §6–§7 flujos práctica diaria
- Mockup: [`pantalla_actividad_mockup.png`](../design/proposals/v1.2/pantalla_actividad_mockup.png)
- Seed/API: [batch-17/README.md](../evidence/SPEC-04/batch-17/README.md)
- Spike referencia (no producto): `apps/mobile/app/spikes/skia-activity.tsx`
- Home entrada: `apps/mobile/features/home/screens/HomeScreen.tsx`, `PracticeTodayCard.tsx`
- Cliente: `apps/mobile/lib/content-api.ts`