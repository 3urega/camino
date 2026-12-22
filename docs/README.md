# Documentación — Camino de Conciencia

Índice exhaustivo del contenido bajo `docs/`. Para navegación rápida de agentes, ver también [`../AGENTS.md`](../AGENTS.md).

**Estado vivo del proyecto:** [`governance/continuity/PROJECT-STATE.md`](governance/continuity/PROJECT-STATE.md) (etapa, SPEC, batch, `next_action`).

**Caché agente (corto plazo):** [`governance/continuity/WORKING-CONTEXT.md`](governance/continuity/WORKING-CONTEXT.md) — contexto para tareas inminentes; no fuente de verdad; el agente debe **reemplazar** el snapshot si está desalineado u obsoleto.

**Metodología de trabajo:** [`eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md`](eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md) — Planning → SPEC → BATCH → ISSUE.

---

## Mapa por capas

```text
                    ┌─────────────────────────┐
                    │   PROJECT-STATE (YAML)   │
                    └───────────┬─────────────┘
                                │
         ┌──────────────────────┼──────────────────────┐
         ▼                      ▼                      ▼
  planning/              specs/ + batches/     00-product-definition/
  GLOBAL-PLAN            ejecución técnica       qué es el producto
         │                      │                      │
         └──────────────────────┼──────────────────────┘
                                ▼
              01-domain/ + 02-architecture/ + 03-engineering/
              modelo información   stack          hecho / arranque
                                │
                    design/ (artefactos UX/UI, independiente)
```

**Definición vs diseño:** [`00-product-definition/DOC-07-experiencia-e-interaccion.md`](00-product-definition/DOC-07-experiencia-e-interaccion.md) norma la experiencia; [`design/`](design/README.md) aloja mockups, propuestas PDF, wireframes y design system.

| Capa | Carpeta | Pregunta que responde |
|------|---------|------------------------|
| Gobierno | `governance/` | ¿En qué pieza de trabajo estamos ahora? |
| Método | `eurega/` | ¿Cómo se escribe y ejecuta documentación? |
| Plan | `planning/` | ¿Qué etapas técnicas vienen? |
| Ejecución | `specs/`, `batches/` | ¿Qué se entregó en la cimentación? |
| Producto | `00-product-definition/` | ¿Qué es Camino, pedagogía, programas? |
| Dominio | `01-domain/` | ¿Qué información existe en el negocio? |
| Arquitectura | `02-architecture/` | ¿Con qué tecnología y estructura? |
| Ingeniería | `03-engineering/` | ¿Qué hay montado en el repo hoy? |
| Análisis | `analysis/` | ¿Qué contenido hay en BD y cómo podría vivirse en pasos? |
| Agentes | `skills/` | ¿Cómo formatear skills? |

---

## Documentos por carpeta

### `governance/continuity/`

#### `PROJECT-STATE.md`

- **Qué es:** Puntero único de continuidad (YAML + nota breve).
- **Buscar aquí:** `current.stage_id`, `spec_id`, `batch_id`, `issue_id`, rutas a documentos activos; `status.*`; `next_action`.
- **Estado actual (referencia):** STAGE-01 y SPEC-01 completados; siguiente acción típica `plan_next_stage` hasta que se actualice el pointer.

#### `WORKING-CONTEXT.md`

- **Qué es:** Caché operativa para agentes — snapshot de la **tarea inminente** (orden de lectura, rutas, hechos con origen, pendientes).
- **Buscar aquí:** bloque «Snapshot activo» (`valid_until`, `alineado_con`, `invalidar_si`); secciones «Leer en este orden», «Evitar releer», «Pendiente inmediato».
- **Reglas:** subordinado a `PROJECT-STATE` y a los DOC; al usarlo, si el contenido no encaja con el pointer actual, **borrar y reescribir** el snapshot (sin acumular historial). Ver [`AGENTS.md`](../AGENTS.md) § «Caché de contexto».
- **No usar para:** decisiones formales ni contenido que deba vivir en SPEC, batch, ADR o DOC de producto/dominio.

---

### `eurega/`

#### `PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md`

- **Qué es:** Marco documental Eurega v1.1 para proyectos software.
- **Buscar aquí:**
  - §1–2 principios y arquitectura del sistema documental
  - §3–4 Planning global y de etapa
  - §5 SPEC (alcance, criterios)
  - §6 BATCH (lotes ejecutables)
  - §7 ISSUE y ejecución
  - §8 Pointer y estado (`PROJECT-STATE`)
  - §9 Comandos `/next-*`
  - §14–15 estados y trazabilidad
  - §16 organización del repositorio
  - §17 gobierno y continuidad
  - §23 resumen operativo

---

### `planning/`

#### `GLOBAL-PLAN.md`

- **Estado:** v0.3 (2026-12-12) — producto entregable y etapas STAGE-01…09
- **Qué es:** Planning global (Framework §3); fija MVP interno y horizonte post-entrega.
- **Buscar aquí:**
  - §1 **producto entregable** (7×21×4, APK interno, sin tienda, sin cuenta, Home+actividad, API+local)
  - §3 tabla **STAGE-01–02** (completed) → **STAGE-03** fundamentos → **04** Muladhara → **05** 7 prog → **06** APK → **07–09** tabs/cuenta/tienda
  - §4 riesgos; §5 siguiente paso operativo y skills `/next-*`
- **No confundir:** STAGE-0N (técnico) ≠ etapa pedagógica del recorrido (producto).

#### `planning/stages/`

- **Qué es:** Planning de etapa (Framework §4), un `STAGE-NN.md` por etapa técnica.
- **Generar:** comando `/next-etapa` (skill `.agents/skills/next-etapa/`).
- **Índice carpeta:** [`stages/README.md`](planning/stages/README.md).
- **Activo:** [`STAGE-05.md`](planning/stages/STAGE-05.md) (Draft) — escala 7 programas, admin mínimo; tras STAGE-04 [`CLOSURE`](evidence/SPEC-04/CLOSURE-REPORT.md).

---

### `specs/`

#### `SPEC-01-monorepo-foundation.md`

- **Estado:** Completed
- **Etapa:** STAGE-01
- **Qué es:** Especificación de la cimentación del monorepo (sin negocio).
- **Buscar aquí:**
  - Propósito y resultado observable (PNPM, 3 apps, Docker, Prisma, health, CI)
  - Alcance / exclusiones (sin usuarios, programas, CRUD editorial)
  - Tabla de batches BATCH-01…04
  - 14 criterios de aceptación
  - Detalle: arquitectura objetivo, organización dominio en API, restricción 0 €/mes
- **Referencias cruzadas:** stack, framework, `requisitos-cliente` (contexto no confirmado)

#### `SPEC-02-stack-validation-spike.md`

- **Estado:** **COMPLETED** (2026-12-12) — veredicto global **GO**
- **Etapa:** STAGE-02 **completed**
- **Qué es:** Spikes técnicos (STAGE-02); no sustituye fundamentos de producto (STAGE-03) ni Muladhara (STAGE-04).
- **Buscar aquí:**
  - **Informe de cierre:** [`evidence/SPEC-02/CLOSURE-REPORT.md`](evidence/SPEC-02/CLOSURE-REPORT.md)
  - Alcance / exclusiones; riesgos RISK-02-01…08 (todos **GO**)
  - Batches **BATCH-05…11**
  - Evidencias por batch: `docs/evidence/SPEC-02/`
- **Pointer:** ver SPEC-03 activa abajo.

#### `SPEC-03-product-foundations.md`

- **Estado:** **Completed** (cierre 2026-12-13 — [`evidence/SPEC-03/CLOSURE-REPORT.md`](evidence/SPEC-03/CLOSURE-REPORT.md))
- **Etapa:** STAGE-03 (fundamentos de producto)
- **Qué es:** Capa transversal antes de Muladhara: diseño RN, multimedia, contenido/API, shell móvil — no 21×4 ni Home producto final
- **Buscar aquí:**
  - Pilares → batches **BATCH-12…16** (visual, media, contenido, infra app, integración)
  - Decisiones DF-03-01…04; criterios de aceptación
  - Exclusiones (STAGE-04 Muladhara)
- **Pointer:** SPEC-03 cerrada; ver SPEC-04 activa abajo.

#### `SPEC-04-vertical-muladhara.md`

- **Estado:** **Completed** (cierre 2026-12-15 — [`evidence/SPEC-04/CLOSURE-REPORT.md`](evidence/SPEC-04/CLOSURE-REPORT.md))
- **Etapa:** STAGE-04 (primer programa vertical Muladhara)
- **Qué es:** API + seed Muladhara, Home y actividad producto, Skia/media, progreso local — demo Android día desde API
- **Buscar aquí:**
  - Batches SPEC-04: **BATCH-17** completed [evidence](evidence/SPEC-04/batch-17/README.md); **BATCH-18** completed [batch-18](evidence/SPEC-04/batch-18/README.md) + [HOME-06](evidence/STAGE-04/HOME-06-api-integration.md); **BATCH-19** completed [evidence](evidence/SPEC-04/batch-19/README.md); **BATCH-20** completed [evidence](evidence/SPEC-04/batch-20/README.md); **BATCH-21** completed [evidence](evidence/SPEC-04/batch-21/README.md); **BATCH-22** completed [CLOSURE SPEC-04](evidence/SPEC-04/CLOSURE-REPORT.md) · [batch](batches/BATCH-22.md) · [runbook](evidence/SPEC-04/batch-22/demo-android-runbook.md)
  - Decisiones DF-04-01…04; criterios de aceptación
  - Trazabilidad Home STAGE-04: HOME-01…HOME-06 en `docs/evidence/STAGE-04/`
- **Pointer:** SPEC-04 cerrada; etapa activa STAGE-05 — ver [`STAGE-05.md`](planning/stages/STAGE-05.md).

#### `SPEC-05-content-scale-platform.md`

- **Estado:** **Approved** (2026-12-15)
- **Etapa:** STAGE-05 (escala contenido y plataforma)
- **Qué es:** 7 programas en API, oleadas seed Muladhara + 2–7, admin mínimo, caché mobile, multimedia — sin cuenta
- **Buscar aquí:**
  - Resultado observable (6 filas); batches **BATCH-23…28** (planned)
  - Decisiones DF-05-01…04; herencia SPEC-04
- **Batches:** **BATCH-23** completed [batch](batches/BATCH-23.md) · [issues](issues/BATCH-23.md) · [evidence](evidence/SPEC-05/batch-23/README.md) (incl. [seed-wave-plan](evidence/SPEC-05/batch-23/seed-wave-plan.md))
- **Batches:** **BATCH-24** completed [batch](batches/BATCH-24.md) · [evidence](evidence/SPEC-05/batch-24/README.md) · **BATCH-26** completed [batch](batches/BATCH-26.md) · [evidence](evidence/SPEC-05/batch-26/README.md) · **BATCH-27** in_progress [batch](batches/BATCH-27.md) · [issues](issues/BATCH-27.md) · [evidence](evidence/SPEC-05/batch-27/README.md) (mobile/caché); BATCH-25 planned
- **Pointer:** [`PROJECT-STATE`](governance/continuity/PROJECT-STATE.md) (ver YAML `current.*`)

---

### `batches/`

SPEC-01 batches **completed**. SPEC-02 batches **05–11** cerrados con [`CLOSURE-REPORT.md`](evidence/SPEC-02/CLOSURE-REPORT.md). SPEC-03 **completed** — [`evidence/SPEC-03/CLOSURE-REPORT.md`](evidence/SPEC-03/CLOSURE-REPORT.md); batches **12–16** completed.

| Archivo | Objetivo | Notas |
|---------|----------|--------|
| [`BATCH-05.md`](batches/BATCH-05.md) | Spike API OpenAPI + consumo móvil | SPEC-02, **completed** |
| [`BATCH-06.md`](batches/BATCH-06.md) | Reanimated en Android (RISK-02-02) | SPEC-02, **completed** |
| [`BATCH-07.md`](batches/BATCH-07.md) | Skia Home + actividad | SPEC-02, **completed** |
| [`BATCH-08.md`](batches/BATCH-08.md) | Audio y vídeo spike | SPEC-02, **completed** |
| [`BATCH-12.md`](batches/BATCH-12.md) | Sistema visual RN (tokens, Skia) | SPEC-03, **completed** |
| [`BATCH-13.md`](batches/BATCH-13.md) | Política media + pipeline + spike móvil | SPEC-03, **completed** |
| [`BATCH-14.md`](batches/BATCH-14.md) | Modelo contenido, seed, API lectura | SPEC-03, **completed** |
| [`BATCH-15.md`](batches/BATCH-15.md) | Shell móvil: nav, API client, persistencia | SPEC-03, **in_progress** |
| [`BATCH-01.md`](batches/BATCH-01.md) | Workspace PNPM, packages compartidos, TypeScript y tooling común | Fundación |
| [`BATCH-02.md`](batches/BATCH-02.md) | Scaffold `apps/mobile` (Expo), `apps/api` (NestJS), `apps/admin` (Next.js) | Aplicaciones |
| [`BATCH-03.md`](batches/BATCH-03.md) | Docker Compose + PostgreSQL, Prisma en API, health con DB | Infraestructura |
| [`BATCH-04.md`](batches/BATCH-04.md) | Smoke tests, GitHub Actions CI, README raíz | Validación |

**Issues:** ver carpeta [`issues/`](issues/).

---

### `issues/`

#### `issues/README.md`

- **Qué es:** Índice operativo de borradores locales y flujo repo → GitHub → implementación.
- **Buscar aquí:**
  - Tabla de 3 pasos (`create-batch-issues` + GitHub encadenado / `publish-github-issues` reintento / `next-issue`)
  - Patrón `BATCH-NN.md` (un archivo por batch, contrato en inglés)
  - Reglas de publicación con `gh` y post-cierre
  - Enlaces a skills en `.agents/skills/`
- **Inventario:** [`BATCH-05.md`](issues/BATCH-05.md), [`BATCH-06.md`](issues/BATCH-06.md) (SPEC-02).

#### `issues/how-to-build-each-issue.md`

- **Qué es:** Guía paso 1 — cómo redactar cada issue dentro de `BATCH-NN.md` (equivalente a *plan-to-issues*).
- **Buscar aquí:**
  - Entrada SPEC + batch; salida única `docs/issues/BATCH-NN.md`
  - Tabla Objetivo/Alcance → Result/Scope/Out of scope
  - Plantilla por sección, corte vertical, manifest JSON opcional, flujo del agente

Generación y publicación GitHub: [`.agents/skills/create-batch-issues/`](../.agents/skills/create-batch-issues/) (encadena [publish-github-issues](../.agents/skills/publish-github-issues/), flujo tipo fidelization adaptado a `BATCH-NN.md`); script [`scripts/publish-github-issues.ps1`](../scripts/publish-github-issues.ps1); manifest opcional p. ej. [`manifest.BATCH-05.json`](issues/manifest.BATCH-05.json).

---

### `02-architecture/`

#### `STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md`

- **Estado:** Propuesto para aprobación v1.0 (dic. 2026)
- **Qué es:** Decisión arquitectónica de stack y plataforma.
- **Buscar aquí:**
  - §1 objetivo y presupuesto 0 €/mes
  - §2 contexto funcional (7 programas × 21 días × 4 modalidades; reconciliación pendiente con modelo niveles/pruebas)
  - §3 principios (software libre, local-first, límites cloud)
  - §4 stack seleccionado (Expo/RN, Nest, CMS, BD, etc.)
  - §5 arquitectura lógica
  - §6 estructura inicial del monorepo
  - §7 infra y costes
  - §8 contenido y versionado
  - §9 seguridad y privacidad
  - §10 descartados / aplazados
  - §11 riesgos y pendientes
  - **§12 validación técnica antes del producto completo** (spike STAGE-02)
  - §13 decisión propuesta

#### `APPLICATION-CATALOG.md`

- **Estado:** Revisado v0.3 (sincronizado cierre SPEC-02)
- **Qué es:** Catálogo de **aplicaciones** del monorepo (`mobile`, `api`, `admin`) y su relación con dominio/contextos — **sin** cerrar propietarios de datos ni persistencia.
- **Buscar aquí:**
  - Matriz app × BC candidatos (v0.2)
  - Responsabilidades, operaciones de intención y pendientes P-1…P-7 por app
  - Flujo ilustrativo STAGE-05 (GLOBAL-PLAN §1)
  - Puente desde `DOMAIN-MAP` / `CONTEXT-MAP` hacia implementación futura
  - Trazabilidad SPEC-02 **COMPLETED** → [`CLOSURE-REPORT.md`](evidence/SPEC-02/CLOSURE-REPORT.md)

#### `evidence/SPEC-02/CLOSURE-REPORT.md`

- **Qué es:** Informe A de cierre SPEC-02 — ocho riesgos **GO**, tabla ARCH, deuda documental.
- **Buscar aquí:** veredictos definitivos antes de abrir DOC-06 o APPLICATION-CATALOG.

#### `DOC-06-arquitectura-tecnica-v0.1.md`
#### `evidence/SPEC-03/CLOSURE-REPORT.md`

- **Qué es:** Cierre SPEC-03 / STAGE-03 — criterios 1–7 y 9–10, enlaces a evidencia batches 12–16.
- **Buscar aquí:** trazabilidad Fundamentos (`apps/mobile/app/(tabs)/fundamentals.tsx`), handoff STAGE-04.


- **Estado:** Revisado v0.2 (decisiones ARCH post SPEC-02)
- **Qué es:** Arquitectura técnica de referencia (reglas §7.2, módulos lógicos §7.3, backend/persistencia por validar).
- **Buscar aquí:** backend §8, persistencia §9, relación con catálogo de aplicaciones.

---

### `03-engineering/`

#### `README.md`

- Índice de ingeniería; enlace a SPEC-01 y stack.
- **Aviso:** materiales en `docs/requisitos-cliente/` no migrados — no son requisitos confirmados.

#### `MEDIA-ASSET-POLICY.md`

- **Qué es:** Política de rutas, formatos, pipeline published, caché/streaming MVP y decisión **DF-03-01** (SPEC-03 BATCH-13).
- **Buscar aquí:** convención `{program}/{day}/{modality}/{type}/{version}`, fixture E2E Muladhara día 01, Plan B almacenamiento.

#### `INFORME-INICIALIZACION-MONOREPO.md`

- **Fecha:** 2025-12-10 post SPEC-01
- **Buscar aquí:**
  - §1 estructura monorepo (`apps/*`, `packages/*`, `infrastructure/docker`)
  - §2 versiones (Expo 58, RN 0.88, Nest 10, Next 16, Prisma 6…)
  - §3 comandos (`pnpm db:up`, migrate, dev:*)
  - §4 qué se probó en entorno agente (límites Docker)
  - §5 decisiones (dominio solo API, admin puerto 3001, probe Prisma)
  - §6 pendiente (spike stack, planning siguiente etapa)

---

### `00-product-definition/`

Documentos de **producto y contenido**. Numeración DOC-0X alineada con el catálogo en evolución.

#### `descripcion-principal.md` (documento fundacional, ~DOC-01)

- **Qué es:** Visión y alcance general del producto.
- **Buscar aquí:**
  - §2 visión del producto
  - §3 principios fundamentales
  - §4 estructura del recorrido (programas, jornadas)
  - §5 modalidades de aprendizaje
  - §6 estructura pedagógica de una jornada
  - §7 progresión
  - §8–9 experiencia audiovisual y meditaciones
  - §10 diario y seguimiento
  - §11 personalización
  - §12–13 seguridad y privacidad
  - **§14 alcance funcional inicial (MVP)**
  - **§15 exclusiones iniciales**
  - §19 decisiones pendientes de desarrollo
  - §20 documentación de referencia

#### `modelo-pedagogico.md` (**DOC-02**)

- **Qué es:** Modelo pedagógico y editorial.
- **Buscar aquí:**
  - §3 principios (progresión, experiencia, pluralidad, autonomía, vida cotidiana)
  - §4 cuatro modalidades (principiante → experta) y comparativa
  - **§5 estructura editorial de una lección diaria** (objetivo, enseñanza, práctica, reflexión, YO SOY, cierre)
  - §6–7 organización por modalidad y duraciones
  - §8 fuentes filosóficas y chakras
  - §9 ejercicios y meditaciones; seguridad
  - §10 escritura personal y **privacidad del diario**
  - §11 preparación de contenidos para **audio**

#### `DOC-04-modelo-funcional.md`

- **Estado:** Borrador v0.3
- **Qué es:** Capacidades y comportamiento de la aplicación (sin UI ni implementación).
- **Buscar aquí:**
  - §6 capacidades (programas, itinerario, profundidad, lecciones, prácticas, diario, retos, progreso, multimedia, perfil)
  - **§7 flujos funcionales** (comenzar, día, meditación, completar, etc.)
  - §8 reglas funcionales
  - §9 estados y transiciones
  - **§10 consideraciones MVP**
  - §11 decisiones pendientes
  - §14 trazabilidad a otros DOCs
- **Relación:** DOC-03.x programas; DOC-03.1 = Muladhara como referencia.

#### `DOC-07-experiencia-e-interaccion.md`

- **Estado:** Borrador v0.1 (dic. 2026) — primera versión para revisión
- **Qué es:** Experiencia de usuario, navegación, pantallas y patrones de interacción (Android); traduce DOC-04 a UX sin arquitectura ni modelo físico de datos.
- **Buscar aquí:**
  - §3 estados de madurez (Confirmado, Referencia de diseño, Propuesto, Pendiente)
  - §4 principios de experiencia (contemplativo, autonomía, sin gamificación de presión)
  - **§5 arquitectura de navegación**
  - **§6 Home** y **§7 experiencia / actividad** (pilares aceptados por cliente)
  - §8 universo visual y lenguaje audiovisual
  - §9 estados y representación del progreso
  - §10–§11 accesibilidad y rendimiento percibido
  - §12 criterios de validación UX; **§13 pendientes**
  - §14 referencias de diseño → artefactos en [`design/proposals/v1.2/`](design/proposals/v1.2/README.md)
- **Relación:** depende de DOC-01…DOC-05; complementa DOC-04 (funcional sin UI detallada). Mockups y PDFs en **`design/`**, no en este DOC.

#### `DOC-03.1.md` (**Programa 1 — Muladhara**; fichero grande ~6000 líneas)

- **Estado:** Borrador v0.7 — 21 días recibidos, validación editorial global pendiente
- **Qué es:** Inventario y definición del primer programa (chakra Muladhara, 21 días, 4 modalidades).
- **Buscar aquí:**
  - §1 propósito (no inventar días pendientes)
  - §2 identidad, objetivo, marco simbólico
  - §3 organización de los 21 días
  - **§4 inventario de contenido recibido** (cuerpo principal del archivo)
  - §5 días aún no recibidos
  - §6 criterios de gestión del contenido
  - §7 decisiones y cuestiones pendientes
  - §8 criterios de finalización del programa
- **Navegación:** para visión global no leer §4 entero; usar búsqueda por día o modalidad.

---

### `design/`

Artefactos de **diseño visual e interacción** (evolución y versiones propias). Índice: [`design/README.md`](design/README.md).

#### `design/proposals/v1.2/`

- **Qué es:** Propuestas originales del cliente (conjunto v1.2 referenciado en DOC-07 §14).
- **Buscar aquí:** [`proposals/v1.2/README.md`](design/proposals/v1.2/README.md) — tabla identificador DOC-07 ↔ PDF en disco.
- **En repo:** Home y Pantalla de Actividad (PDF sin alterar); Muladhara pendiente de fichero.

#### `design/design-system/`

- **Qué es:** Tokens y dirección visual SPEC-03 (implementación en `apps/mobile/theme/`).
- **Buscar aquí:**
  - [`SPEC-03-visual-direction-v2.md`](design/design-system/SPEC-03-visual-direction-v2.md) — paleta cinematográfica, glass, programas/chakra.
  - [`TYPOGRAPHY.md`](design/design-system/TYPOGRAPHY.md) — Cormorant + Inter (aprobado).
  - [`GLASS-AND-OVERLAYS.md`](design/design-system/GLASS-AND-OVERLAYS.md), [`INTERACTION-STATES.md`](design/design-system/INTERACTION-STATES.md), [`CHAKRA-ICONOGRAPHY.md`](design/design-system/CHAKRA-ICONOGRAPHY.md), [`TAB-BAR-SPEC.md`](design/design-system/TAB-BAR-SPEC.md).
- **Pantalla de muestra:** ruta `/design-preview` en la app móvil.

#### `design/references/` y recorrido por fases

- [`EXPERIENCE-PHASED-JOURNEY-v1.0.md`](design/EXPERIENCE-PHASED-JOURNEY-v1.0.md) — spec UI actividad (fases, modal recorrido/índice).
- [`references/opcion-2-recorrido-por-fases.png`](design/references/opcion-2-recorrido-por-fases.png) — referencia visual «Opción 2».

Otras subcarpetas (`wireframes/`, `components/`, …) — ver [`design/README.md`](design/README.md).

---

### `01-domain/`

#### `DOMAIN-MAP.md`

- **Estado:** Revisado v0.2 — modelo de dominio provisional (ajuste editorial post-validación en historial)
- **Qué es:** Mapa **general del dominio** (áreas conceptuales, lenguaje ubicuo, límites semánticos; no tablas ni módulos técnicos).
- **Buscar aquí:**
  - Relación con DOC-04, DOC-05, DOC-06
  - Núcleo MVP: recorrido vs contenido, invariantes §11 (autonomía)
  - Conceptos: programa, día/jornada, nivel disponible vs seleccionado, diario
  - §13 escenario ilustrativo apps (no decisión de persistencia)
  - Enlace a `02-architecture/APPLICATION-CATALOG.md`

#### `CONTEXT-MAP.md`

- **Estado:** Revisado v0.2 — modelo de dominio provisional (ajuste editorial post-validación en historial)
- **Qué es:** Mapa de **Bounded Contexts candidatos** (clasificación MVP; no NestJS ni apps).
- **Buscar aquí:**
  - §5 clasificación BC-1…BC-7 (núcleo, hipótesis BC-3, transversal BC-6, fuera BC-7)
  - Invariantes BC-4 §6.3.1; diagrama §7.1 sin patrones DDD inventados
  - Correspondencia **no** 1:1 con módulos DOC-06 §7.3

#### `DOC-05-modelo-de-informacion.md`

- **Estado:** Borrador v0.2
- **Qué es:** Modelo **conceptual** de información (no Prisma ni tablas).
- **Buscar aquí:**
  - §4 vista general del modelo
  - §5 recorrido: programa, unidad, etapa pedagógica
  - §6 contenido editorial: contenido pedagógico, nivel de profundidad, bloque, actividad
  - §7 recursos multimedia
  - §8 persona usuaria: usuario, progreso, reflexión, preferencias
  - §9 relaciones conceptuales
  - **§10 separación contenido editorial vs datos de uso**
  - §11 identificación y versionado conceptual
  - §12 cuestiones pendientes
  - §13 criterios de revisión del documento

---

### `analysis/`

#### `CONTENT-DATABASE-AUDIT.md`

- **Qué es:** Auditoría de solo lectura del contenido editorial persistido (programas, jornadas, bloques, multimedia).
- **Estado:** Informe 2026-12-21 — 28 jornadas en base (Muladhara D1–D21 + Svadhisthana D1–D7).
- **Buscar aquí:** §1 resumen; §5 taxonomía función/formato/recurso; §6 clasificación por jornada; §7 patrones; §10 anomalías; §12 respuestas con datos.
- **No usar para:** diseñar el modelo editorial nuevo. El inventario describe la base después de cargar Muladhara completo.

#### `EDITORIAL-EXPERIENCE-MODEL.md`

- **Qué es:** Gramática editorial 1.0 (10 tipos, 5 fases) y recorridos secuenciales a partir de la auditoría.
- **Estado:** Decisiones D1–D21 aprobadas el 2026-12-21. Sin cambios de base de datos ni de aplicación. Cubre las 28 jornadas en base (Muladhara D1–D21 + Svadhisthana D1–D7).
- **Buscar aquí:** §2 catálogo; §3 fases; §5 atomicidad; §6 clasificación de las 28 jornadas; §7 tres ejemplos; §10 resolución D1–D21; §11 trazabilidad, exclusiones y pendientes.
- **Depende de:** [`CONTENT-DATABASE-AUDIT.md`](analysis/CONTENT-DATABASE-AUDIT.md).

---

### `skills/`

#### `skills-frontmatter.md`

- Estándar YAML de skills (name kebab-case, description, metadata Codely).
- Uso: al crear skills en `.agents/skills/`.

#### Comandos Eurega (skills en `.agents/skills/`, no bajo `docs/`)

| Comando | Skill |
|---------|--------|
| `/next-etapa` | `next-etapa` |
| `/next-spec` | `next-spec` |
| `/next-batch` | `next-batch` (+ encadena `create-batch-issues`) |
| `/next-issue` | `next-issue` |
| `/create-batch-issues <n>` | `create-batch-issues` |

Referencias compartidas: [`.agents/skills/eurega-workflow/`](../.agents/skills/eurega-workflow/README.md) (autoridad de fuentes, plantillas). Tabla resumida en [`AGENTS.md`](../AGENTS.md).

---

## Relaciones entre documentos clave

| Si necesitas… | Empieza por… | Luego… |
|---------------|--------------|--------|
| Pantallas, navegación y UX mobile | DOC-07 | DOC-04 §6–7 (capacidades) |
| Mockups y propuestas visuales | design/ (§ proposals) | DOC-07 §14 enlaces |
| Redactar una feature de app | DOC-04 §6–7 | DOC-05 entidades |
| Modelar API/BD | DOC-05 | DOC-04 reglas §8 |
| Escribir/copy de un día | modelo-pedagogico §5 | DOC-03.1 §4 |
| Inventario real de contenido en BD | `analysis/CONTENT-DATABASE-AUDIT.md` | schema Prisma + API `/content` |
| Recorridos secuenciales y tipos de bloque | `analysis/EDITORIAL-EXPERIENCE-MODEL.md` | auditoría §5–§6; resolución §10; trazabilidad §11 |
| Decidir alcance MVP | descripcion-principal §14–15 | DOC-04 §10 |
| Montar entorno dev | INFORME-INICIALIZACION §3 | README raíz repo |
| Siguiente trabajo técnico | PROJECT-STATE | GLOBAL-PLAN STAGE-02+ |
| Reanudar sesión agente (ahorro tokens) | PROJECT-STATE | WORKING-CONTEXT si alineado; si no, reescribir snapshot |

---

## Fuera de `docs/` pero relacionado

| Ubicación | Contenido |
|-----------|-----------|
| [`../README.md`](../README.md) | Arranque monorepo, scripts pnpm |
| [`../AGENTS.md`](../AGENTS.md) | Router agentes, árbol resumido, mantenimiento de índices |
| [`../.agents/skills/`](../.agents/skills/) | Skills (p. ej. create-batch-issues) |
| `docs/requisitos-cliente/` | Entrada cliente (**no confirmada** hasta migración) |
| Repo hermano `../visual-lab/` | Preproducción visual Skia; `visual-lab/docs/PORTABILITY-*.md` |

---

## Mantenimiento de este índice

Cada cambio en `docs/` que añada, renombre o elimine documentos debe actualizar:

1. **Este archivo** (`docs/README.md`) — entradas, tablas y relaciones.
2. [`../AGENTS.md`](../AGENTS.md) — router, árbol y matriz si aplica.

Ver sección **Mantenimiento documental** en `AGENTS.md`.

---

## Historial del índice

| Fecha | Cambio |
|-------|--------|
| 2026-12-11 | Creación del README exhaustivo de `docs/` |
| 2026-12-19 | Alta de `analysis/CONTENT-DATABASE-AUDIT.md` |
| 2026-12-19 | Alta de `analysis/EDITORIAL-EXPERIENCE-MODEL.md` |
| 2026-12-21 | Ampliación de `analysis/CONTENT-DATABASE-AUDIT.md` tras cargar Muladhara D1–D21 |
| 2026-12-21 | Reescritura de `analysis/EDITORIAL-EXPERIENCE-MODEL.md` sobre las 28 jornadas |
| 2026-12-21 | Resolución D1–D21 incorporada a `analysis/EDITORIAL-EXPERIENCE-MODEL.md` (gramática 1.0) |