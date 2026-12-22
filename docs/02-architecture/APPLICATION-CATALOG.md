# APPLICATION-CATALOG — Catálogo de aplicaciones

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | APPLICATION-CATALOG |
| **Tipo** | Artefacto de arquitectura (aplicaciones ↔ dominio) |
| **Versión** | 0.4 |
| **Estado** | Revisado — demo vertical Muladhara (SPEC-04) sincronizado |
| **Fecha** | 15 de diciembre de 2026 |

---

## 1. Propósito y alcance

Este documento describe las **aplicaciones del monorepo**, qué **capacidades de producto** implementan, consumen o administran, y cómo se **relacionan** con los contextos candidatos del dominio (`DOMAIN-MAP.md`, `CONTEXT-MAP.md` v0.2).

**Sí incluye:**

- Responsabilidades por aplicación.
- Capacidades funcionales (producto) frente a lo **existente** o **validado** en repo.
- Contextos de dominio relacionados (BC-1…BC-7 según clasificación v0.2, **sin reabrir** el modelado).
- Modelos y operaciones **a nivel de intención** (lectura/escritura).
- Dependencias e integraciones conocidas.
- Decisiones **pendientes** explícitas.
- Trazabilidad a **SPEC-02** como fuente de evidencia de spikes (sin duplicar procedimientos ni criterios de aceptación).

**No incluye (todavía):**

- Decidir **propietario definitivo** de cada dato ni **fuente de verdad** por contexto.
- Elegir **PostgreSQL vs SQLite** (u otro) por entidad.
- Definir **módulos NestJS**, endpoints de producto, DTO ni ADR de implementación.
- Cerrar **sincronización**, conflictos offline ni arquitectura definitiva de **publicación editorial**.
- Convertir el catálogo en especificación técnica implementable.

La primera fase de modelado de dominio (mapas v0.2) está **cerrada conceptualmente**. Este catálogo **conecta** dominio y aplicaciones; no redefine Bounded Contexts.

### 1.1. Aplicaciones y Bounded Contexts son conceptos distintos

| Concepto | Qué representa |
|---|---|
| **Bounded Context (candidato)** | Límite **semántico** y responsabilidades del dominio (CONTEXT-MAP). |
| **Aplicación** | Entorno de **ejecución**, interacción o administración (`apps/mobile`, `apps/api`, `apps/admin`). |

**Principios (criterio de este catálogo):**

- Una aplicación puede **consumir o exponer** capacidades de **varios** contextos candidatos.
- Un contexto candidato puede **participar** en más de una aplicación.
- **No** existe correspondencia obligatoria **1:1** entre aplicaciones, Bounded Contexts y módulos técnicos (Nest, pantallas, tablas).
- La matriz §4 es de **relación conceptual** (presenta, registra, administra, consume); **no** asigna propiedad de datos ni implementación íntegra de un BC en una sola app.

---

## 2. Leyenda de certeza

Usar estas etiquetas de forma **consistente** en tablas y texto. No confundir dependencia **instalada** con comportamiento **validado** en el alcance del producto.

| Etiqueta | Significado |
|---|---|
| **Existente** | Comprobado en el repositorio (código, configuración, script, ruta). |
| **Validado técnicamente** | Demostrado en un spike SPEC-02 con evidencia verificable (p. ej. test e2e, evidencia documentada en `docs/evidence/SPEC-02/`). Alcance acotado al experimento. |
| **Planificado** | Previsto en GLOBAL-PLAN §1 u otro documento de planning aprobado; **no** implementado como capacidad de producto o **no** validado end-to-end. |
| **Escenario ilustrativo** | Propuesta coherente con dominio/planning; **no** aprobada como arquitectura cerrada. |
| **Hipótesis pendiente** | Requiere decisión, SPEC o validación. |
| **Fuera del alcance actual** | Excluido del MVP o de la etapa indicada (p. ej. BC-7, cuenta STAGE-07). |

**Nota sobre PostgreSQL:** que Prisma en `apps/api` use PostgreSQL hoy es **existente** para infra/spike; **no** implica que todo el dominio deba persistirse allí ni que sea fuente de verdad definitiva.

---

## 3. Aplicaciones del sistema

Las **tres aplicaciones existen** en el monorepo como **proyectos técnicos arrancables** (`apps/mobile`, `apps/api`, `apps/admin`). Eso **no** significa que existan tres **aplicaciones de producto terminadas**.

| Nivel | Qué indica |
|---|---|
| **Proyecto técnico existente** | Carpeta, `package.json`, scripts `dev`/`build` |
| **Interfaz o plantilla existente** | Pantallas mínimas o de spike sin capacidad MVP |
| **Capacidad de producto planificada** | Prevista en GLOBAL-PLAN / DOC-04; no implementada como producto |
| **Capacidad técnicamente validada** | Spike con evidencia SPEC-02 y veredicto de riesgo cuando aplique |

Las **capacidades de producto** del MVP (recorrido, contenido real, diario, admin editorial) están en su mayoría **planificadas**; SPEC-02 aporta **spikes** acotados, no el producto.

| App | Ruta | Stack (**existente** en `package.json`) | Rol en el producto |
|---|---|---|---|
| **Mobile** | `apps/mobile` | Expo ~58, RN 0.88, Expo Router, Reanimated (dependencia **existente**) | Aplicación **Android** de la experiencia **personal** de la persona usuaria |
| **API** | `apps/api` | NestJS ~10, Prisma, PostgreSQL en dev | Backend de aplicación; **exposición** de capacidades del dominio (**planificado**); spikes SPEC-02 **existentes** |
| **Admin** | `apps/admin` | Next.js 16 | Herramienta **interna** de gestión editorial (**planificado**); UI actual = **existente** (plantilla mínima) |

**Existente:** monorepo PNPM; puertos convencionados API **3000**, admin **3001** (INFORME-INICIALIZACION). Paquetes workspace `@camino/contracts`, `@camino/schemas`, `@camino/config`, `@camino/tooling` (**existentes**); **sin** dependencia workspace declarada aún en las tres apps (spike móvil no usa `@camino/contracts`).

**Criterio técnico provisional (SPEC-01 / INFORME):** concentrar **lógica de dominio de negocio** en `apps/api` frente a duplicar reglas en admin o móvil. Es decisión de **organización del monorepo**, **no** consecuencia obligatoria del modelo de dominio ni cierre de propiedad de datos.

---

## 4. Vista de dominio ↔ aplicaciones (sin propietarios de datos)

Matriz de **relación conceptual** según CONTEXT-MAP v0.2. Una celda indica qué hace cada app respecto al significado del contexto; **no** implica persistencia, fuente de verdad ni que el BC se implemente entero en una sola aplicación.

| Contexto / capacidad (v0.2) | Mobile | API | Admin |
|---|---|---|---|
| **BC-1** Recorrido y catálogo | **Demo SPEC-04:** Home producto Muladhara + navegación a actividad día 1. **Planificado:** recorrido completo 7×21. | **Demo SPEC-04:** `GET /content/programs/:slug` y jornada por ordinal. **Planificado:** catálogo editorial completo. | **Planificado:** editar programas/jornadas. **Existente:** sin UI editorial. |
| **BC-2** Contenido pedagógico | **Demo SPEC-04:** jornada día 1 desde API en Home/Actividad. **Planificado:** 4 modalidades × 21 días + selector profundidad. | **Demo SPEC-04:** seed Prisma `muladhara` día 1 ([`CLOSURE-REPORT.md`](../evidence/SPEC-04/CLOSURE-REPORT.md)). **Planificado:** publicación CMS. | **Planificado:** editar bloques pedagógicos. |
| **BC-3** Publicación (**hipótesis**, no BC consolidado) | — | **Hipótesis pendiente:** posible API de publicación; mecanismo no cerrado. | **Planificado:** posible flujo revisión/publicación como **capacidad editorial**. |
| **BC-4** Participación y progreso | **Demo SPEC-04:** `dayStarted` / `dayCompleted` local AsyncStorage (día 1 Muladhara). **Planificado:** estados completos MVP + modalidades. | **Fuera del alcance actual** sync centralizada. **Planificado** sync STAGE-07. | — |
| **BC-5** Diario y reflexión | **Planificado:** diario personal; no evaluativo. **Existente:** sin pantalla diario producto. | **Fuera del alcance actual** STAGE-05 para persistencia centralizada. | — |
| **BC-6** Multimedia (**transversal**, subordinada a BC-2) | **Demo SPEC-04:** reproducción audio/vídeo en actividad día 1 (dev `/media`). **Planificado:** caché/offline MVP. Ver §4.1. | **Demo SPEC-04:** URLs en payload jornada seed. **Planificado:** pipeline editorial. | **Planificado:** gestión de referencias en contenido. |
| **BC-7** Identidad (**fuera núcleo** dominio v0.2) | **Fuera del alcance actual** | **Fuera del alcance actual** (STAGE-07) | **Fuera del alcance actual** |

**Planificado (GLOBAL-PLAN) §1:** modelo híbrido orientativo — contenido y media vía **API**; progreso y diario **en dispositivo** en STAGE-05; **sin cuenta**. Etiqueta **planificado**, no implementado ni validado como arquitectura cerrada.

### 4.1. Multimedia (BC-6) y Visual Lab

**CONTEXT-MAP:** BC-6 es **capacidad transversal** subordinada a BC-2, no Bounded Context consolidado.

| Aspecto | Quién (típico) | Estado en catálogo |
|---|---|---|
| Definición editorial del recurso | Admin → contenido (BC-2) | Planificado |
| Referencia y metadatos en contenido | API / payload | Hipótesis pendiente |
| Reproducción en dispositivo | Mobile | Planificado; **no** validado (BATCH-08 SPEC-02 pendiente) |
| Caché / offline de medios | Mobile | Planificado (GLOBAL-PLAN: streaming AV); mecanismo **hipótesis pendiente** |
| Alojamiento y distribución de assets | Infra / API | **Hipótesis pendiente** — sin CDN, bucket ni proveedor decididos |

**Visual Lab** (repositorio hermano `../visual-lab/`): laboratorio de efectos; **no** sustituye la validación en `apps/mobile`. **SPEC-02 COMPLETED:** Skia **GO** en spikes (`skia-home.tsx`, `skia-activity.tsx`) — [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md). Eso **no** implica fondos DOC-07 implementados en producto.

---

## 5. `apps/mobile` — Android (experiencia personal)

Aplicación orientada a la **experiencia personal** de la persona usuaria en Android: recorrido, lección, participación, diario y multimedia, respetando los **invariantes de autonomía** (DOMAIN-MAP §11, CONTEXT-MAP §6.3.1).

### 5.1. Responsabilidades

| Ámbito | Descripción | Certeza |
|---|---|---|
| Navegación y presentación | Recorrido, Home, actividad (DOC-07) | **Demo SPEC-04:** Home + `/activity/muladhara/1`; spikes SPEC-02 **existentes** |
| Consumo de contenido pedagógico | **BC-2** aporta el contenido pedagógico; **BC-4** mantiene el nivel **seleccionado** por programa para elegir la variante mostrada | **Demo SPEC-04** (día 1 API); selector profundidad **planificado** |
| Participación y progreso | Registrar estados independientes; sin gating coercitivo | **Demo SPEC-04:** tri-state en Home (día demo); granularidad modalidad **planificado** (DF-04-02 Plan B) |
| Diario personal | Reflexión escrita; no implica completado de jornada | **Planificado** (tab bar completa DOC-07: STAGE-06); **fuera** spike SPEC-02 |
| Multimedia | Reproducción y experiencia offline prevista MVP | **Demo SPEC-04** en actividad; offline/caché **planificado** |
| Identidad / cuenta | — | **Fuera del alcance actual** |

### 5.2. Capacidades de producto previstas (DOC-04)

Referencia funcional; distinguir de lo **existente** / **validado** en §5.4.

- Navegar por el recorrido; consultar programas y jornadas.
- Consumir contenido pedagógico del nivel **seleccionado**.
- Registrar acciones y estados de participación (sin requisitos obligatorios para avanzar).
- Gestionar el diario personal (privacidad DOC-05).
- Reproducir contenido multimedia.
- Ofrecer la experiencia **offline** prevista para el MVP (GLOBAL-PLAN §1: texto en caché, AV por streaming — **planificado**).

### 5.3. Contextos de dominio relacionados

| Contexto | Relación en la app |
|---|---|
| BC-1 | Presentación del recorrido y jornadas |
| BC-2 | Cuerpo pedagógico mostrado |
| BC-4 | Registro local de participación (**planificado**) |
| BC-5 | Texto del diario (**planificado**) |
| BC-6 | Reproducción de medios referenciados por el contenido |

### 5.4. Estado en el repositorio (implementación y validación)

| Elemento | Estado | Notas |
|---|---|---|
| Proyecto Expo / Router | **Existente** | `apps/mobile/` |
| Pantalla Home producto | **Existente** (HOME-01) | `features/home/screens/HomeScreen.tsx` + `index.tsx` — hero chakra, journey 7, tab bar DOC-07 — [`HOME-01-implementation.md`](../evidence/STAGE-04/HOME-01-implementation.md) |
| Pantalla integración Fundamentos | **Existente** | `app/(tabs)/fundamentals.tsx` — contenido editorial API + persistencia demo ([`CLOSURE-REPORT.md`](../evidence/SPEC-03/CLOSURE-REPORT.md)) |
| Hub spikes SPEC-02 | **Existente** | `app/(tabs)/spikes/` (stack; pestaña **Spikes**) |
| Spike API (RISK-02-01) | **Existente** | `app/(tabs)/spikes/two.tsx`, `lib/spike-api.ts` |
| Spike Reanimated (RISK-02-02) | **Existente** | `app/(tabs)/spikes/reanimated.tsx` |
| Spike AV (RISK-02-04) | **Validado** | `spikes/spike-audio.tsx`, `spikes/spike-video.tsx` — **GO** batch-08 |
| Consumo API contenido editorial | **Existente** | `lib/content-api.ts`, Fundamentos + spike Content API — STAGE-03 |
| Persistencia local (fundamentos) | **Existente** | Async Storage + `local-store` / `preferences` (DF-03-02); demo Fundamentos |
| Pantalla actividad producto (día) | **Existente** (demo) | `app/activity/[programSlug]/[dayOrdinal].tsx` — [`batch-19`](../evidence/SPEC-04/batch-19/README.md) |
| Persistencia progreso producto (día demo) | **Existente** (demo) | `dayEngagementStore` + Home `PracticeTodayCard` — [`batch-21`](../evidence/SPEC-04/batch-21/README.md) |
| Persistencia diario producto (tab) | — | **Planificado** STAGE-06+ |
| Skia / fondos DOC-07 producto | **Existente** (demo) | Home/actividad — batches 18/20; spikes GO SPEC-02 |
| `@camino/contracts` en mobile | **Existente** | Dependencia mobile; tipos contenido sin Zod en cliente |
| Media editorial desde API `/media` | **Existente** (dev) | `lib/media-url.ts`; política [`MEDIA-ASSET-POLICY.md`](../03-engineering/MEDIA-ASSET-POLICY.md) |

**SPEC-02 COMPLETED:** veredictos **GO** consolidados en [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md). Spikes en repo (API, Reanimated, Skia, audio…) **no** son capacidades de producto.

### 5.5. Operaciones (intención de producto)

| Operación | Tipo | Estado |
|---|---|---|
| Obtener programa / jornada / contenido | Lectura | **Demo SPEC-04:** `content-api` + Home/Actividad/Fundamentos |
| Registrar progreso / estados | Escritura | **Demo SPEC-04:** local AsyncStorage día demo |
| Crear/editar reflexión diario | Escritura | **Planificado** (tab Diario STAGE-06) |
| Reproducir audio/vídeo | Lectura | **Demo SPEC-04** en actividad; stack **GO** spike BATCH-08 |

### 5.6. Dependencias

| Dependencia | Uso | Certeza |
|---|---|---|
| `apps/api` | Contenido publicado (**planificado**); spike **existente** | RISK-02-01 **GO** (§8) |
| `@camino/contracts` / `schemas` | Contratos compartidos | **Hipótesis pendiente** |
| `visual-lab` | Referencia de experimentos | **Escenario ilustrativo**; no integración **existente** |

### 5.7. Pendientes específicos mobile

- Esquema y tecnología de persistencia local (sin decidir SQLite u otras).
- Política de caché texto vs streaming AV.
- UI alineada con DOC-07 / mockups (fuera de SPEC-02 salvo spikes).

---

## 6. `apps/api` — Backend NestJS

Backend de **aplicación** y punto de **exposición** de capacidades del dominio (**planificado**). **No** se afirma que sea propietaria definitiva de todos los datos ni de todos los contextos.

### 6.1. Responsabilidades

| Ámbito | Descripción | Certeza |
|---|---|---|
| HTTP / API | Punto de acceso para clientes (mobile, admin) | **Existente** (bootstrap Nest) |
| Lectura de recorrido y contenido **publicado** | BC-1 + BC-2 consumidos por mobile | **Demo SPEC-04:** módulo `content` (`/content/programs/...`); seed `pnpm db:seed` |
| Edición / publicación editorial | Escritura desde admin | **Planificado**; mecanismo persistencia/publicación **hipótesis pendiente** |
| Persistencia personal (BC-4/BC-5) | Sync centralizado | **Fuera del alcance actual** STAGE-05 |
| Identidad | Cuentas, tokens | **Fuera del alcance actual** |
| Spikes SPEC-02 | Health, Prisma probe, módulo spike | **Existente** / **validado técnicamente** (parcial) |

### 6.2. Capacidades de producto previstas

- Servir catálogo y contenido **publicado** (BC-1, BC-2).
- Incluir referencias/metadatos multimedia en respuestas de contenido (BC-6 como parte del modelo de contenido).
- En etapas posteriores: identidad y sincronización BC-4/BC-5 (STAGE-07).

**Distinción:** **lectura** de contenido publicado (mobile) ≠ **edición y publicación** (admin); flujo editorial y persistencia **no** cerrados.

### 6.3. Contextos de dominio relacionados

| Contexto | Relación en la API |
|---|---|
| BC-1 | Lectura de estructura publicada (**planificado**) |
| BC-2 | Lectura pública; posible escritura vía canal editorial (**planificado**) |
| BC-3 | Capacidad de publicación **hipótesis**; posiblemente absorbida en BC-2 |
| BC-4 / BC-5 | No núcleo API en STAGE-05 según GLOBAL-PLAN |
| BC-7 | Futuro |

### 6.4. Estado en el repositorio

| Elemento | Estado | Notas |
|---|---|---|
| `GET /health` | **Existente** | Prisma database probe |
| Módulo `/spike/items` + OpenAPI | **Existente** | Sin dominio pedagógico |
| Tests e2e spike | **Existente**; ejecución registrada | `spike.e2e-spec.ts`; `docs/evidence/SPEC-02/batch-05/e2e-run-transcript.md` |
| Modelos Prisma editorial + seed Muladhara | **Existente** (demo) | Schema contenido + seed día 1 — [`batch-17`](../evidence/SPEC-04/batch-17/README.md) |
| `GET /content/programs/:slug` y `.../days/:ordinal` | **Existente** (demo) | `content.controller.ts`; OpenAPI tag `content` |
| `@camino/contracts` | **Existente** | Tipo `HealthResponse` placeholder; no contratos producto |

### 6.5. Operaciones

| Operación | Tipo | Estado |
|---|---|---|
| Health check | Lectura | **Existente** |
| Spike CRUD | Lectura/escritura demo | **Existente**; RISK-02-01 **GO** (spike + e2e) |
| Programas / jornadas / contenido | Lectura | **Demo SPEC-04** (`muladhara` día 1); ampliación 21×4 **planificada** (seed-wave) |
| Endpoints de publicación editorial | Escritura | **Hipótesis pendiente** |

### 6.6. Dependencias

| Dependencia | Uso | Certeza |
|---|---|---|
| PostgreSQL + Prisma | Persistencia **actual** infra/spike | **Existente**; alcance dominio **planificado** |
| `apps/admin` | Cliente futuro | **Planificado** |

### 6.7. Pendientes específicos API

- Modelo de persistencia editorial alineado con DOC-05 (sin confundir con BC definitivos).
- Contratos versionados y diseño de endpoints/DTO (**hipótesis pendiente**).
- Separación lectura publicada vs pipeline de publicación (BC-3).

---

## 7. `apps/admin` — Herramienta editorial interna

Herramienta **interna** para el equipo que crea, revisa y mantiene el contenido de Camino de Conciencia. **No** es un CMS genérico: sin gestión de usuarios finales, multi-tenancy ni alcance fuera del ciclo editorial.

**Existente (BATCH-26):** catálogo y detalle editorial en `apps/admin` (`/programs`, `/programs/[slug]/days/[ordinal]`), lectura vía `GET /content/*` y edición acotada vía PATCH admin en API. Operaciones dev: [evidence/SPEC-05/batch-26/editorial-ops-runbook.md](../evidence/SPEC-05/batch-26/editorial-ops-runbook.md). Import masivo sigue siendo `pnpm db:seed`.

### 7.1. Responsabilidades (alcance previsto)

| Ámbito | Descripción | Certeza |
|---|---|---|
| Edición de programas y jornadas | BC-1 | **Planificado** |
| Edición de bloques pedagógicos | BC-2 | **Planificado** |
| Referencias multimedia en contenido | BC-6 | **Planificado** |
| Importación / carga de contenido | Seeds, DOC-03.x | **Planificado** (GLOBAL-PLAN: admin mínimo) |
| Revisión y publicación | Capacidad BC-3 (**hipótesis**; no BC consolidado) | **Hipótesis pendiente** |
| Usuarios finales / cuentas | — | **Fuera del alcance actual** |

### 7.2. Capacidades funcionales previstas

- CRUD acotado sobre estructura del recorrido y contenido pedagógico.
- Importación o carga masiva.
- Posible disparo de publicación hacia la API (**hipótesis pendiente** — sin mecanismo cerrado).

### 7.3. Contextos de dominio relacionados

| Contexto | Relación |
|---|---|
| BC-1, BC-2 | Administración editorial |
| BC-3 | Flujo de publicación como **capacidad**, no contexto DDD consolidado |
| BC-4, BC-5, BC-7 | **Fuera del alcance** del admin previsto |

### 7.4. Modelos propios

Capa de presentación (formularios, vistas). Reglas de negocio de dominio **planificadas** en API (**criterio técnico provisional** monorepo); **no** duplicar dominio en admin sin decisión explícita.

### 7.5. Operaciones (intención)

| Operación | Tipo | Estado |
|---|---|---|
| Editar estructura y contenido vía API | Escritura | **Planificado** |
| Publicar versión | Escritura | **Hipótesis pendiente** |

### 7.6. Dependencias

| Dependencia | Uso |
|---|---|
| `apps/api` | Persistencia y exposición (**escenario ilustrativo**; contratos **pendientes**) |

### 7.7. Pendientes específicos admin

- UI frente a scripts de importación.
- Flujo de revisión/publicación (producto).
- Autenticación y autorización del backoffice (**hipótesis pendiente**).

---

## 8. SPEC-02 — Cierre y trazabilidad

| Campo | Valor |
|---|---|
| Documento | `docs/specs/SPEC-02-stack-validation-spike.md` |
| **Informe de cierre** | [`docs/evidence/SPEC-02/CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) |
| Estado | **COMPLETED** — veredicto global **GO** |
| Etapa | STAGE-02 **completed** |

**Reglas de lectura:**

- SPEC-02 valida **viabilidad técnica** (spikes), no implementación de producto.
- Capacidades **planificadas** en GLOBAL-PLAN siguen siendo planificadas hasta SPEC STAGE-03+.
- Decisiones ARCH: DOC-06 v0.2 + informe §3.

| Batch | Riesgo | Apps | Estado batch | Veredicto | Evidencia principal |
|---|---|---|---|---|---|
| BATCH-05 | RISK-02-01 | API + Spike API | Completado | **GO** | `batch-05/` |
| BATCH-06 | RISK-02-02 | Spike motion | Completado | **GO** | `batch-06/` |
| BATCH-07 | RISK-02-03 | Spike Skia Home + actividad | Completado | **GO** | `batch-07/`, `skia-*.tsx` |
| BATCH-08 | RISK-02-04 | Spike audio + vídeo | Completado | **GO** | `batch-08/`, `spikes/spike-audio.tsx`, `spikes/spike-video.tsx` |
| BATCH-09 | RISK-02-05 | Offline mínimo (spike) | Completado | **GO** | CLOSURE-REPORT (deuda carpeta) |
| BATCH-10 | RISK-02-06 | API Nest + Prisma | Completado | **GO** | CLOSURE-REPORT + `apps/api` |
| BATCH-11 | RISK-02-07 | Hosting opcional | Completado (opcional) | **GO** | CLOSURE-REPORT |
| — | RISK-02-08 | Monorepo smoke | Transversal | **GO** | e2e API; CLOSURE-REPORT |

---

## 9. Flujo ilustrativo STAGE-05 (escenario planificado)

> **Etiqueta obligatoria:** **escenario planificado (GLOBAL-PLAN §1)** — **no** arquitectura aprobada, **no** fuente de verdad editorial cerrada, **no** mecanismo técnico de persistencia local decidido.

```mermaid
flowchart LR
  subgraph editorial [Canal editorial - planificado]
    ADM[apps/admin]
    APIpub[apps/api lectura y escritura editorial]
    ADM -->|edicion y posible publicacion| APIpub
  end

  subgraph uso [Canal de uso - planificado]
    MOB[apps/mobile]
    LOCAL["Almacenamiento en dispositivo sin tecnologia cerrada"]
    MOB -->|consumo contenido publicado| APIpub
    MOB -->|participacion y diario BC-4 BC-5| LOCAL
  end
```

---

## 10. Decisiones pendientes (consolidado)

Preguntas de **aplicaciones, persistencia e integración**. Las de corte de dominio (BC-1/BC-2, BC-3…) permanecen en DOMAIN-MAP / CONTEXT-MAP — **no** repetidas aquí salvo impacto en apps.

| # | Tema | Notas |
|---|---|---|
| P-1 | Backend y modo offline en todos los escenarios | GLOBAL-PLAN §1 vs cautela DOC-06 §8 |
| P-2 | Tecnología y esquema de persistencia **local** en mobile | Sin SQLite/AsyncStorage/etc. decidido |
| P-3 | Contratos API, endpoints y DTO de **producto** | Paquete `contracts` placeholder |
| P-4 | Mecanismo técnico de **publicación editorial** (BC-3 capacidad) | Separado de decisión de dominio en CONTEXT-MAP |
| P-5 | Sync BC-4/BC-5 y cuenta | STAGE-07; **fuera del alcance actual** |
| P-6 | BC-7 en aplicaciones | CONTEXT-MAP fuera núcleo MVP |
| P-7 | Autenticación del backoffice | Seguridad |
| P-8 | Alojamiento y distribución de **assets** multimedia | Sin CDN/proveedor decidido |
| P-9 | Implementación **producto** Skia (DOC-07 completo) | Spike GO; pantallas MVP STAGE-03+ |

---

## 11. Relación con otros documentos

| Documento | Uso de este catálogo |
|---|---|
| `DOMAIN-MAP.md` v0.2 | Invariantes y conceptos |
| `CONTEXT-MAP.md` v0.2 | Clasificación BC; matriz §4 alineada |
| `DOC-04-modelo-funcional.md` | Capacidades observables |
| `DOC-05-modelo-de-informacion.md` | Vocabulario de datos |
| `DOC-06-arquitectura-tecnica-v0.1.md` v0.2 | Reglas §7.2; ARCH §18 post SPEC-02 |
| `CLOSURE-REPORT.md` | Veredictos GO y ARCH consolidados |
| `DOC-07-experiencia-e-interaccion.md` | UX y navegación prevista |
| `GLOBAL-PLAN.md` §1 | Entregable STAGE-05 (**planificado**) |
| `SPEC-02-stack-validation-spike.md` | Evidencia técnica spikes |
| `PROJECT-STATE.md` | Etapa y batch activos |
| `INFORME-INICIALIZACION-MONOREPO.md` | Estado repo post SPEC-01 |

---

## 12. Próximos pasos sugeridos (documentales)

1. STAGE-03: SPEC de vertical Muladhara; extender matriz **operación × contrato × app**.
2. Deuda documental SPEC-02 (carpetas batch-09…11) si se requiere auditoría fina — ver CLOSURE-REPORT §5.
3. Mantener distinción spike validado vs capacidad de producto al actualizar este catálogo.

---

## 13. Historial de cambios

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-12 | Creación inicial tras cierre conceptual DOMAIN-MAP / CONTEXT-MAP v0.2. |
| 0.2 | 2026-12-12 | Revisión de precisión: leyenda ampliada; principio BC ≠ apps §1.1; estado repo vs planificado; INFORME como criterio provisional; SPEC-02 §8; multimedia §4.1; admin interna; diagrama §9 acotado; pendientes P-8/P-9. |
| 0.2 (ed.) | 2026-12-12 | Ajustes finales: BC-2/BC-4 en §5.1; e2e solo **existente**; tabla §8 batch vs veredicto riesgo; §3 distinción proyecto vs producto; §4.1 Visual Lab / SPEC-02. |
| 0.3 | 2026-12-12 | Cierre SPEC-02: §8 COMPLETED, ocho GO, CLOSURE-REPORT; Skia/Reanimated/AV/offline; P-9 acotado a producto. |