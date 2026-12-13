# SPEC-03 — Fundamentos de producto

| Campo | Valor |
|-------|--------|
| **Identificador** | SPEC-03 |
| **Estado** | **Approved** |
| **Etapa** | STAGE-03 |
| **Aprobación** | 2026-12-12 (responsable proyecto) |
| **Referencias** | [GLOBAL-PLAN](../planning/GLOBAL-PLAN.md) v0.3 §3, [STAGE-03](../planning/stages/STAGE-03.md), [PROJECT-STATE](../governance/continuity/PROJECT-STATE.md), [CLOSURE-REPORT SPEC-02](../evidence/SPEC-02/CLOSURE-REPORT.md), [DOC-06](../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md), [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md) |

## Propósito

Preparar la **capa transversal de producto** que permita implementar **Muladhara (STAGE-04)** y los demás programas **sin rehacer arquitectura** en cada uno: sistema visual RN, política multimedia, modelo/consumo de contenido vía API, e infraestructura mínima de la app móvil.

No es spike técnico (STAGE-02 cerrada) ni el recorrido editorial completo 21×4.

## Resultado observable

Al cerrar SPEC-03 (y STAGE-03):

1. **Decisiones documentadas** para los cuatro pilares (ver trazabilidad abajo), con actualización puntual de DOC-06 / APPLICATION-CATALOG donde proceda.
2. **Código compartido** en monorepo: tokens y componentes RN; contratos en `packages/contracts`; API de lectura de contenido de prueba; shell móvil con navegación producto, cliente API, persistencia local y caché básica.
3. **Pantalla de integración** (o shell) en `apps/mobile` que demuestra tokens + fetch de contenido de prueba + persistencia trivial — **sin** Home/actividad Muladhara finales.
4. **Un activo multimedia de prueba** publicado o simulado según la política acordada, consumible desde la app.
5. Evidencia en `docs/evidence/SPEC-03/` (o rutas que definan los batches) según cierre de cada batch.

## Contexto documental

| Fuente | Uso en esta SPEC |
|--------|------------------|
| GLOBAL-PLAN §1 | Híbrido API + local; offline texto/metadatos; AV streaming; Skia Home+actividad en MVP (implementación UI completa en STAGE-04) |
| GLOBAL-PLAN §3 STAGE-03 | Pilares y criterio de salida |
| STAGE-03.md | Alcance / exclusiones de etapa |
| DOC-04, DOC-05 | Vocabulario funcional y modelo de información para contenido |
| DOC-07 | Navegación acotada, motion, mockups `docs/design/proposals/v1.2/` |
| DOC-06 ARCH-001…012 | Informar / actualizar decisiones tras fundamentos |
| SPEC-02 CLOSURE-REPORT | GO Skia, Reanimated, expo-audio/video, REST; no repetir spikes como entregable |
| `docs/design/README.md` | Artefactos visuales de referencia |

### Trazabilidad GLOBAL-PLAN pilares → batches

| Pilar STAGE-03 | Batch principal | Entregable resumido |
|----------------|-----------------|---------------------|
| 1. Sistema visual | **BATCH-12** | Tokens, componentes, tema, criterios motion/Skia |
| 2. Recursos multimedia | **BATCH-13** | ADR/política media, IDs, pipeline dev→publicado, asset E2E prueba |
| 3. Sistema de contenido | **BATCH-14** | Prisma/contratos/OpenAPI lectura + seed mínimo |
| 4. Infra app | **BATCH-15** | Nav producto, API client, persistencia, caché, preferencias, estados UI |
| Integración etapa | **BATCH-16** | Pantalla shell + verificación criterios SPEC-03 |

## Herencia SPEC-02 (no re-validar)

| Capacidad | Veredicto | Uso en SPEC-03 |
|-----------|-----------|----------------|
| REST + OpenAPI | GO | Contrato contenido producto |
| Reanimated / Skia | GO | Sistema visual y fondos |
| expo-audio / expo-video | GO | Política media y prueba E2E |
| Offline texto + AV stream | Propuesta | Caché y política BATCH-13/15 |
| Sin cuenta | GLOBAL-PLAN | API sin `userId` producto |

## Alcance

### Incluye

**Sistema visual (BATCH-12)**

- Paquete o módulo en `apps/mobile` (o `packages/` si conviene) con **design tokens**: color, tipografía, espaciado, radios, elevación/sombras.
- Componentes base reutilizables: texto tipado, botón, superficie/contenedor, layout común.
- **Tema** claro/oscuro (o tema único + preparación) alineado mockups v1.2.
- Documento breve **criterios de animación** (duraciones, reduced motion, cuándo Skia vs RN vs Reanimated).
- Primitivas Skia compartidas (p. ej. fondo degradado o capa reusable) — mínimo, no Home producto.

**Multimedia (BATCH-13)**

- Documento de **política de assets** (`docs/03-engineering/` o `docs/evidence/SPEC-03/`): convención de rutas/IDs `{programa}/{jornada}/{modalidad}/{tipo}/{versión}`, formatos objetivo, original/procesado/publicado.
- Decisión **dev** (repo local / carpeta estática API / object storage candidato 0€) y **producción** (candidato; puede quedar “por confirmar” con default dev viable).
- Script o procedimiento documentado para **un** asset imagen/audio/video de prueba accesible por HTTPS desde la app.
- Reglas de **caché** AV vs metadatos (sin descarga masiva MVP).

**Contenido (BATCH-14)**

- Modelo Prisma y migración para **subconjunto** editorial acorde DOC-05 (programa, unidad/jornada, modalidad, bloques/actividades, referencias media) — **sin** import masivo DOC-03.1.
- DTOs y **OpenAPI** en `packages/contracts` + exposición Nest de **lectura** (p. ej. programa de prueba, una jornada).
- **Seed** mínimo: 1 programa ficticio o “fixture Muladhara-like” con 1 jornada y ≥2 modalidades para pruebas de integración.

**Infra app (BATCH-15)**

- Estructura de **navegación producto** (Expo Router) separada del hub `spikes/` SPEC-02 (tabs o stack acorde DOC-07 acotado: shell Inicio placeholder + ruta integración).
- **Cliente API** tipado (consumo contracts), manejo error/red/timeout básico.
- **Persistencia local** — tecnología elegida y documentada (candidato: Expo SQLite / async storage según alcance; decisión explícita en batch).
- **Caché** de respuestas de contenido textual/JSON; **preferencias** simples en dispositivo.
- Componentes/patrones **loading / error / empty**.

**Integración (BATCH-16)**

- Pantalla “Fundamentos” o shell que compone: token UI + lista detalle de jornada de prueba desde API + escritura/lectura persistencia demo.
- Checklist de cierre SPEC-03 ejecutado y enlazado en evidencia.

### Excluye

- Home y actividad **Muladhara** definitivas, **21×4**, seeds masivos DOC-03.1 → **STAGE-04 / SPEC-04**.
- Siete programas, admin operativo, APK interno → STAGE-05–06.
- Tabs Diario / Mi camino / Biblioteca → STAGE-07.
- Cuenta, sync, tienda → STAGE-08–09.
- CMS editorial avanzado, CDN multi-región, i18n (salvo decisión explícita en aprobación de esta SPEC).
- Eliminación obligatoria de spikes SPEC-02 (puede ser batch opcional posterior).

## Decisiones a cerrar en ejecución (con Plan B)

| ID | Tema | Opciones | Plan B si bloquea |
|----|------|----------|-------------------|
| DF-03-01 | Almacenamiento media prod | **Cerrado:** dev = `apps/api/public/media/` + Nest static; prod candidato = object storage 0€ (R2 u homólogo); Plan B = URLs en DB + estático API/bucket simple — ver [MEDIA-ASSET-POLICY](../03-engineering/MEDIA-ASSET-POLICY.md#df-03-01-almacenamiento-media) | Solo HTTPS estático dev + API URLs en DB |
| DF-03-02 | Persistencia local | **Cerrado:** Async Storage + fachada JSON (`local-store` / `preferences`); Plan B SQLite — ver [issue-01-df-03-02](../evidence/SPEC-03/batch-15/issue-01-df-03-02-persistence.md) | async-storage solo metadatos pequeños |
| DF-03-03 | Ubicación design system | `apps/mobile/components` + `theme/` vs `packages/ui` | Módulo en mobile hasta STAGE-04 |
| DF-03-04 | Profundidad modelo contenido | **Cerrado:** MVP normalizado Prisma (programa, día, modalidad, bloques, refs media); Plan B STAGE-04 ampliación — ver [issue-01-df-03-04](../evidence/SPEC-03/batch-14/issue-01-df-03-04-editorial-schema.md) | Recorte documentado en Prisma + ampliación STAGE-04 |

## Checklist de batches

| Batch | Objetivo | Documento | Estado |
|-------|----------|-----------|--------|
| BATCH-12 | Sistema visual RN (tokens, componentes, tema, motion) | [BATCH-12](../batches/BATCH-12.md) | completed |
| BATCH-13 | Política y pipeline multimedia + asset E2E prueba | [BATCH-13](../batches/BATCH-13.md) | completed |
| BATCH-14 | Modelo contenido, contracts, API lectura, seed mínimo | [BATCH-14](../batches/BATCH-14.md) | completed |
| BATCH-15 | Shell app: nav, API client, persistencia, caché, estados | [BATCH-15](../batches/BATCH-15.md) | completed |
| BATCH-16 | Integración y cierre SPEC-03 | [BATCH-16](../batches/BATCH-16.md) | in_progress |

Los archivos `docs/batches/BATCH-NN.md` se crean con `/next-batch` tras **aprobación** de esta SPEC.

## Criterios de aceptación

1. Existe documentación de **tokens y componentes** usada por la pantalla de integración.
2. Existe **política multimedia** escrita y un asset de prueba consumido desde Android (Wi‑Fi).
3. La API expone al menos **un programa/jornada de prueba** documentado en OpenAPI; mobile lo consume sin hardcode de payload completo.
4. **Persistencia local** demostrada (dato sobrevive reinicio de app) en pantalla de integración.
5. **Cliente API** muestra estados loading/error sin crash (simulación URL inválida o API parada documentada en evidencia).
6. **Navegación producto** accesible sin depender del hub Spikes para el flujo de integración.
7. `pnpm lint`, `pnpm typecheck` y tests existentes del monorepo sin regresión grave introducida por esta SPEC.
8. Spikes SPEC-02 **no** cuentan como cumplimiento de criterios 1–6.
9. Decisiones DF-03-01…04 registradas (en SPEC, evidencia o DOC-06) con valor elegido o Plan B activo.
10. Cierre: STAGE-03 criterios en [`STAGE-03.md`](../planning/stages/STAGE-03.md) verificados y `PROJECT-STATE` actualizado al completar SPEC-03.

## Criterios de salida de STAGE-03

Alineados a GLOBAL-PLAN y STAGE-03: fundamentos **reutilizables** por SPEC-04; demo de integración, **no** demo Muladhara día actividad completo.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Scope creep diseño / CMS | Límite “mínimo 7 programas”; mockups como referencia no pixel-perfect |
| Modelo contenido sobre-especificado | Seed 1 jornada; ampliar en STAGE-04 |
| Paralelismo batches | Orden sugerido 12 → 13 → 14 → 15 → 16; 12 y 14 pueden solaparse tras aprobación |

## Fuentes consultadas al redactar esta SPEC

- [`docs/planning/GLOBAL-PLAN.md`](../planning/GLOBAL-PLAN.md) v0.3
- [`docs/planning/stages/STAGE-03.md`](../planning/stages/STAGE-03.md)
- [`docs/governance/continuity/PROJECT-STATE.md`](../governance/continuity/PROJECT-STATE.md)
- [`docs/evidence/SPEC-02/CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md)
- [`docs/00-product-definition/DOC-04-modelo-funcional.md`](../00-product-definition/DOC-04-modelo-funcional.md)
- [`docs/01-domain/DOC-05-modelo-de-informacion.md`](../01-domain/DOC-05-modelo-de-informacion.md)
- [`docs/00-product-definition/DOC-07-experiencia-e-interaccion.md`](../00-product-definition/DOC-07-experiencia-e-interaccion.md)
- [`docs/02-architecture/DOC-06-arquitectura-tecnica-v0.1.md`](../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md)
- [`docs/02-architecture/APPLICATION-CATALOG.md`](../02-architecture/APPLICATION-CATALOG.md)
- [`docs/design/README.md`](../design/README.md)
- [`docs/specs/SPEC-01-monorepo-foundation.md`](SPEC-01-monorepo-foundation.md), [`SPEC-02-stack-validation-spike.md`](SPEC-02-stack-validation-spike.md) (estructura)

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | 2026-12-12 | Borrador inicial STAGE-03; batches 12–16; Draft |