# SPEC-04 — Vertical Muladhara (API, Home, actividad, progreso local)

| Campo | Valor |
|-------|--------|
| **Identificador** | SPEC-04 |
| **Estado** | Completed |
| **Etapa** | STAGE-04 |
| **Referencias** | [GLOBAL-PLAN](../planning/GLOBAL-PLAN.md) v0.3 §3, [STAGE-04](../planning/stages/STAGE-04.md), [PROJECT-STATE](../governance/continuity/PROJECT-STATE.md), cierre [SPEC-03](../specs/SPEC-03-product-foundations.md), [DOC-03.1](../00-product-definition/DOC-03.1.md), [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md), [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md), [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md), [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md) |

## Propósito

Implementar el **primer programa vertical** — **Muladhara** — de extremo a extremo sobre los fundamentos de SPEC-03: contenido editorial servido por API, **Home** y **pantalla de actividad** alineadas a mockups v1.2, efectos visuales Skia acordes a DOC-07, multimedia en el flujo del día, y **progreso local** en dispositivo sin cuenta.

Esta SPEC materializa el criterio de salida de STAGE-04 en GLOBAL-PLAN: **demo Android** con un **día de actividad** real desde API y estado de avance persistente.

## Resultado observable

Al cerrar SPEC-04 (y STAGE-04):

1. **API:** lectura del programa `muladhara` con al menos **una jornada de demostración** (día acordado en BATCH-17) con modalidades y bloques no-fixture; camino de ampliación documentado hacia **21 jornadas × 4 modalidades** (troceo por batch, sin inventar texto editorial masivo en código).
2. **Mobile Home:** experiencia Muladhara usable en Android (mockup v1.2 en alcance acordado); evidencia en `docs/evidence/STAGE-04/` (trabajo HOME-01…HOME-05 y sucesores queda trazado bajo BATCH-18).
3. **Mobile actividad:** pantalla de **día** según `pantalla_actividad_mockup.png` / DOC-07, consumiendo la jornada API del programa 1.
4. **Skia y media:** fondos o capas visuales en Home/actividad según decisiones SPEC-02/03; reproducción de al menos un recurso audio o vídeo del día demo cuando la API lo exponga.
5. **Progreso local:** marcado de avance del día/modalidades persistido tras reinicio de app (sin `userId` producto).
6. **Evidencia:** informe de cierre SPEC-04 en `docs/evidence/SPEC-04/` (o `docs/evidence/STAGE-04/CLOSURE-REPORT.md` si se consolida con la etapa) con checklist Android ejecutado.

## Contexto documental

| Fuente | Uso en esta SPEC |
|--------|------------------|
| GLOBAL-PLAN §3 STAGE-04 | Primer programa vertical; demo día + progreso local |
| STAGE-04.md | Alcance / exclusiones de etapa |
| SPEC-03 CLOSURE | Contratos, cliente API, persistencia base, tokens, política media |
| DOC-03.1 | Inventario y criterios Muladhara (seed/import acotado) |
| DOC-04 §6–§7 | Capacidades y flujos Home, itinerario, práctica diaria |
| DOC-05 | Entidades programa, jornada, modalidad, bloques, progreso |
| DOC-07 §5–§7, §9 | Navegación, Home, actividad, mockups `docs/design/proposals/v1.2/` |
| APPLICATION-CATALOG | Filas Home producto, actividad, progreso — actualizar al cierre |
| Evidencia previa | `docs/evidence/STAGE-04/HOME-*.md` — parcial hacia BATCH-18; no sustituye criterios de actividad/API |

### Herencia SPEC-03 (no re-fundar)

| Capacidad | Origen | Uso en SPEC-04 |
|-----------|--------|----------------|
| `packages/contracts` + OpenAPI | BATCH-14 | Extender DTOs si el día Muladhara lo requiere |
| Cliente `content-api` + caché | BATCH-15 | Consumo Home y actividad |
| Tokens / componentes DS | BATCH-12 | UI producto |
| Política media + URLs | BATCH-13 | AV en actividad |
| Spikes Skia/audio/video | SPEC-02 | Patrones en pantallas producto |

## Alcance

### Incluye

**Contenido y API (BATCH-17)**

- Seed/import **Muladhara** acotado: mínimo **día demo** completo (4 modalidades según modelo pedagógico) + metadatos de programa; plan de oleadas para acercarse a 21×4 sin bloquear el demo inicial.
- Endpoints de lectura necesarios para Home (programa activo, jornada sugerida) y actividad (detalle día por ordinal).
- Reemplazo o complemento de fixtures SPEC-03 cuando el seed Muladhara esté publicado (sin romper spikes).

**Home producto (BATCH-18)**

- Composición Home mockup v1.2 (hero Muladhara, recorrido 7 programas con assets disponibles, práctica de hoy, tabs acotadas).
- Integración con programa activo y cliente API.
- Criterios de aceptación visuales y capturas Android documentadas.

**Actividad día (BATCH-19)**

- Ruta y pantalla producto para la jornada Muladhara (estructura modalidades/bloques alineada DOC-07 y mockup actividad).
- Navegación desde Home / CTA hacia el día demo.

**Visual y multimedia (BATCH-20)**

- Skia (u overlays acordados) en Home y/o actividad dentro del alcance MVP del día demo.
- Consumo `expo-audio` / `expo-video` para referencias media del día cuando existan en API.

**Progreso local (BATCH-21)**

- Modelo de progreso en dispositivo (p. ej. programa, día, modalidad o bloque — decisión en batch) usando la persistencia elegida en DF-03-02.
- Lectura en Home / actividad; escritura al completar pasos del día demo.

**Cierre e integración (BATCH-22)**

- Demo Android script: API + `pnpm dev:mobile`, flujo Home → actividad → persistencia.
- Actualización APPLICATION-CATALOG / DOC-06 puntual; informe cierre SPEC-04; checklist batches.

### Excluye

- Programas 2–7 con contenido editorial completo → **STAGE-05**.
- Admin CMS operativo, import masivo de todo DOC-03.1 en un solo lote → troceo en BATCH-17 y siguientes etapas.
- APK interno y checklist tienda → **STAGE-06**.
- Tabs Diario / Mi camino / Biblioteca completas → **STAGE-07**.
- Cuenta, sync multi-dispositivo → **STAGE-08–09**.
- Assets yantra 3–7 en Home si no están en repo: placeholders no textuales hasta entrega cliente (política en evidencia HOME).

## Decisiones a cerrar en ejecución (con Plan B)

| ID | Tema | Notas |
|----|------|--------|
| DF-04-01 | Día demo vs cobertura 21×4 | Default: **día 1** demo E2E; oleadas seed días 2–21 en BATCH-17 sub-issues |
| DF-04-02 | Profundidad progreso local | Mínimo: día demo “iniciado/completado”; Plan B: granularidad por modalidad |
| DF-04-03 | Ruta actividad Expo Router | Convención bajo `(tabs)` o stack producto — documentar en BATCH-19 |
| DF-04-04 | Paridad mockup Home | Criterios en evidencia STAGE-04; aprobación visual humana antes de cerrar BATCH-18 |

## Criterios de aceptación

1. En Android, Home Muladhara muestra contenido coherente con API (no solo fixture) para la jornada sugerida.
2. La pantalla de actividad del **día demo** renderiza modalidades/bloques desde API.
3. Al menos un flujo multimedia del día demo funciona cuando la API incluye URL válida.
4. El progreso del día demo persiste tras cerrar y reabrir la app.
5. Skia o capa visual acordada visible en Home o actividad sin regresión de rendimiento grave en el dispositivo de prueba.
6. `pnpm lint` y `pnpm typecheck` en raíz sin regresiones graves documentadas en el informe de cierre.
7. Todos los batches de esta SPEC marcados `completed` y evidencia enlazada.

## Checklist de batches

| Batch | Objetivo | Documento | Estado |
|-------|----------|-----------|--------|
| BATCH-17 | API + seed Muladhara (día demo; plan 21×4) | [BATCH-17.md](../batches/BATCH-17.md) | completed |
| BATCH-18 | Home producto mockup v1.2 + integración API | [BATCH-18.md](../batches/BATCH-18.md) | completed |
| BATCH-19 | Pantalla actividad día Muladhara | [BATCH-19.md](../batches/BATCH-19.md) | completed |
| BATCH-20 | Skia + multimedia en flujo actividad | [BATCH-20.md](../batches/BATCH-20.md) | completed |
| BATCH-21 | Progreso local Muladhara | [BATCH-21.md](../batches/BATCH-21.md) · [evidence](../evidence/SPEC-04/batch-21/README.md) | completed |
| BATCH-22 | Demo Android E2E + cierre SPEC-04 | [BATCH-22.md](../batches/BATCH-22.md) · [CLOSURE](../evidence/SPEC-04/CLOSURE-REPORT.md) · [evidence](../evidence/SPEC-04/batch-22/README.md) | completed |

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | 2026-12-13 | Borrador inicial (`/next-spec`) |
| 0.2 | 2026-12-15 | Aprobación humana SPEC-04; inicio BATCH-17 |