# HOME-06 — Integración API en Home (BATCH-18 cierre)

## Objetivo

Registrar verificación **Android-oriented** de la Home de producto con **content-api** y seed día demo BATCH-17: setup dev, strings esperados, checklist **DF-04-04** (paridad mockup v1.2 + contenido real), y notas de regresión respecto a HOME-05. Cierra el gate visual humana de [SPEC-04](../../specs/SPEC-04-vertical-muladhara.md) antes de marcar **BATCH-18** `completed`.

## Trazabilidad Home (STAGE-04)

| Hito | Documento | Relación con API |
|------|-----------|------------------|
| HOME-01 | [HOME-01-implementation.md](./HOME-01-implementation.md) | Shell Home producto inicial |
| HOME-02 | [HOME-02-redesign.md](./HOME-02-redesign.md) | Rediseño composición |
| HOME-03 | [HOME-03-mockup-parity.md](./HOME-03-mockup-parity.md) | Paridad mockup (iteración) |
| HOME-04 | [HOME-04-mockup-fidelity.md](./HOME-04-mockup-fidelity.md) | Checklist 379×813; práctica **empty** «Próximamente» |
| HOME-05 | [HOME-05-structural-fix.md](./HOME-05-structural-fix.md) | CTA/recorrido/práctica **sin** invasión de layout |
| HOME-06 | *este documento* | Práctica + título jornada **desde API** (Muladhara día 1) |

## API y seed (BATCH-17)

| Recurso | Enlace |
|---------|--------|
| Evidencia batch | [batch-17/README.md](../SPEC-04/batch-17/README.md) |
| Verificación e2e / curl | [issue-03-api-verification.md](../SPEC-04/batch-17/issue-03-api-verification.md) |
| Día demo DF-04-01 | [df-04-01-day-demo.md](../SPEC-04/batch-17/df-04-01-day-demo.md) |
| Issues integración Home | [batch-18/README.md](../SPEC-04/batch-18/README.md) — issue-01 (tarjeta), issue-02 (hero summary) |

## Entorno de prueba

```bash
pnpm install
# apps/api/.env con DATABASE_URL + DIRECT_URL
pnpm db:migrate:deploy
pnpm db:seed
pnpm dev:api          # :3000
pnpm dev:mobile       # emulador: a — base URL http://10.0.2.2:3000
```

**Programa activo:** Muladhara (`lastOpenedProgramSlug` / catálogo). **Jornada sugerida:** ordinal **1** (`SUGGESTED_DAY_ORDINAL`, alineado DF-04-01).

### Strings visibles esperados (seed `muladhara-day-1.ts`)

| Superficie | Campo / origen | Texto (inicio, puede truncarse en UI) |
|------------|----------------|----------------------------------------|
| Hero (photo plate) | `program.days[1].title` | *Habitar el presente y reconocer nuestra seguridad interior* |
| Fila progreso hero | Catálogo (sin API) | `01 / 07 · MULADHARA` |
| «Práctica de hoy» — título | `day.title` API | Mismo título de jornada |
| «Práctica de hoy» — cuerpo | Bloque `teaching`, modalidad `principiante` | *La seguridad es una necesidad humana fundamental…* (primer párrafo del bloque Enseñanza) |
| Chakras 2–7 | Sin seed API | Tarjeta práctica empty «Próximamente»; hero sin título jornada API |

Mockup de referencia: [`docs/design/proposals/v1.2/home_mockup.png`](../../design/proposals/v1.2/home_mockup.png).

## Checklist DF-04-04 — revisión humana (379×813)

Completar **Pass / Fail / N/A** en sesión con API + seed. Criterio SPEC: aprobación visual humana antes de cerrar BATCH-18.

| # | Elemento | HOME-04/05 baseline | Con API (BATCH-18) | Pass | Fail | Notas revisor |
|---|----------|---------------------|--------------------|------|------|----------------|
| 1 | Hero: imagen plate `contain`, sin yantra encima | OK | Sin cambio de layout | | | |
| 2 | Scrim + copy izquierda; `01 / 07 · MULADHARA` | OK | + línea título jornada API bajo progreso | | | |
| 3 | CTA pastilla dorada + texto crema; no solapa recorrido | OK (HOME-05) | Sin regresión | | | |
| 4 | Cabecera «Camino de Conciencia» + (i) dev | OK | Sin cambio | | | |
| 5 | «Tu recorrido» + meta 7×21; carrusel sin scroll horizontal de página | OK | Sin cambio; yantras 1–2 si aplica | | | |
| 6 | Símbolos chakras 3–7: anillos sin texto interior | OK (HOME-05) | Sin cambio | | | |
| 7 | «Práctica de hoy»: **ready** con copy API (no solo «Próximamente» en Muladhara) | N/A (empty HOME-04) | Título + teaser enseñanza | | | |
| 8 | Estados error API (API apagada): mensaje + reintentar, sin crash | N/A | Ver issue-01 | | | |
| 9 | Tab bar oscura; **Inicio** en `accent`; safe area | OK | Sin cambio | | | |
| 10 | Tap práctica ready → `/fundamentals` (stack raíz) | N/A | Navegación intacta | | | |

**Firma revisión visual (humana):**

| Campo | Valor |
|-------|-------|
| Revisor | _pendiente_ |
| Fecha | _pendiente_ |
| Veredicto DF-04-04 | _pendiente: Aprobado / Aprobado con reservas / Rechazado_ |
| Reservas | _opcional_ |

## Regresiones respecto a HOME-05

| Área | Riesgo | Evidencia / mitigación |
|------|--------|-------------------------|
| CTA sobre recorrido | Nuevo copy en hero podría alargar columna izquierda | Título jornada en `caption`, máx. 2 líneas; sin cambio `useHomeLayout` sectionGap |
| Práctica «técnica» | Volver a empty por heurística fixture | Eliminado `isFixtureContent` (issue-01) |
| Fetch duplicado | Latencia / parpadeo | `fetchEditorialDay` en tarjeta; `fetchEditorialProgram` solo Muladhara en hook summary |
| Otros programas | Fetch innecesario | `programHasEditorialApi` — solo `muladhara` |

## Captura 379×813 (hito BATCH-18)

| Archivo | Estado |
|---------|--------|
| `screenshots/home-06-mobile-379.png` | **Placeholder** — pendiente sustituir por captura con API+seed mostrando hero + práctica con copy real |

**Instrucciones (Android emulador o dispositivo):**

1. Completar entorno de prueba arriba; Muladhara activo en Inicio.
2. Esperar estados `ready` en hero (título jornada) y tarjeta práctica.
3. Viewport / ventana **379×813** (o `adb shell wm size` cercano; documentar si difiere).
4. Guardar:

```bash
adb exec-out screencap -p > docs/evidence/STAGE-04/screenshots/home-06-mobile-379.png
```

**Referencia estructural previa (sin API en práctica):** [home-05-mobile-379.png](./screenshots/home-05-mobile-379.png), [home-04-mobile-379.png](./screenshots/home-04-mobile-379.png).

## Verificación automatizada (repo)

| Comando | Resultado (sesión cierre ISSUE-03) |
|---------|-------------------------------------|
| `pnpm typecheck` (raíz) | OK |
| `pnpm lint` (raíz) | OK |

## Criterio SPEC-04 §1

> En Android, Home Muladhara muestra contenido coherente con API (no solo fixture) para la jornada sugerida.

Cumplimiento técnico documentado en [issue-01-practice-card.md](../SPEC-04/batch-18/issue-01-practice-card.md) y [issue-02-program-summary.md](../SPEC-04/batch-18/issue-02-program-summary.md). Este HOME-06 añade el gate **DF-04-04** y la captura hito para cierre de batch.