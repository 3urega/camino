# APPLICATION-CATALOG — Catálogo de aplicaciones

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | APPLICATION-CATALOG |
| **Tipo** | Artefacto de arquitectura (aplicaciones ↔ dominio) |
| **Versión** | 0.2 |
| **Estado** | Revisado — catálogo provisional |
| **Fecha** | 12 de diciembre de 2026 |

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
| **BC-1** Recorrido y catálogo | **Planificado:** navegar y presentar estructura. **Existente:** solo plantilla Home (no recorrido). | **Planificado:** lectura de recorrido publicado. **Existente:** sin endpoints de dominio. | **Planificado:** editar programas/jornadas. **Existente:** sin UI editorial. |
| **BC-2** Contenido pedagógico | **Planificado:** consumir lección por nivel seleccionado. | **Planificado:** servir contenido publicado. **Existente:** sin contenido pedagógico. | **Planificado:** editar bloques pedagógicos. |
| **BC-3** Publicación (**hipótesis**, no BC consolidado) | — | **Hipótesis pendiente:** posible API de publicación; mecanismo no cerrado. | **Planificado:** posible flujo revisión/publicación como **capacidad editorial**. |
| **BC-4** Participación y progreso | **Planificado:** registrar acciones/estados (invariantes DOMAIN-MAP §11). **Existente:** sin persistencia de progreso. | **Fuera del alcance actual** STAGE-05 (GLOBAL-PLAN: local). **Planificado** sync STAGE-07. | — |
| **BC-5** Diario y reflexión | **Planificado:** diario personal; no evaluativo. **Existente:** sin pantalla diario producto. | **Fuera del alcance actual** STAGE-05 para persistencia centralizada. | — |
| **BC-6** Multimedia (**transversal**, subordinada a BC-2) | **Planificado:** reproducción; caché/offline según planning. Ver §4.1. | **Planificado:** referencias/metadatos en payload (**hipótesis**). | **Planificado:** gestión de referencias en contenido. |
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

**Visual Lab** (repositorio hermano `../visual-lab/`): laboratorio de efectos; **no** integrado en `apps/mobile` (**comprobado:** sin `@shopify/react-native-skia` en `apps/mobile/package.json`). La viabilidad de Skia en la app real es objeto de **BATCH-07** (SPEC-02 **aprobada, en ejecución**); hasta entonces **no** considerar integración ni rendimiento como **validados técnicamente**. Según SPEC-02, las pruebas Skia deben hacerse en **`apps/mobile`** (Android real); el lab es referencia y **no sustituye** esa validación.

---

## 5. `apps/mobile` — Android (experiencia personal)

Aplicación orientada a la **experiencia personal** de la persona usuaria en Android: recorrido, lección, participación, diario y multimedia, respetando los **invariantes de autonomía** (DOMAIN-MAP §11, CONTEXT-MAP §6.3.1).

### 5.1. Responsabilidades

| Ámbito | Descripción | Certeza |
|---|---|---|
| Navegación y presentación | Recorrido, Home, actividad (DOC-07) | **Planificado**; **existente:** tabs plantilla + spikes SPEC-02 |
| Consumo de contenido pedagógico | **BC-2** aporta el contenido pedagógico; **BC-4** mantiene el nivel **seleccionado** por programa para elegir la variante mostrada | **Planificado** |
| Participación y progreso | Registrar estados independientes; sin gating coercitivo | **Planificado** |
| Diario personal | Reflexión escrita; no implica completado de jornada | **Planificado** (tab bar completa DOC-07: STAGE-06); **fuera** spike SPEC-02 |
| Multimedia | Reproducción y experiencia offline prevista MVP | **Planificado** |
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
| Pantalla Home producto | **Existente** (placeholder) | `app/(tabs)/index.tsx` — no implementa recorrido |
| Spike API (RISK-02-01) | **Existente** | `app/(tabs)/two.tsx`, `lib/spike-api.ts` |
| Spike Reanimated (RISK-02-02) | **Existente** | `app/(tabs)/reanimated.tsx` |
| Consumo API dominio pedagógico | — | **Planificado** |
| Persistencia local progreso/diario | — | **Hipótesis pendiente** (tecnología no decidida; BATCH-09 SPEC-02 acotado) |
| Skia / fondos DOC-07 | — | **Hipótesis pendiente**; BATCH-07 |
| `@camino/contracts` en mobile | — | **Existente** paquete en monorepo; **no** enlazado en mobile aún |

**Spikes SPEC-02 (no producto):** BATCH-05 y BATCH-06 figuran **completados** como trabajo/código en documentación de batch; los **veredictos de riesgo** (RISK-02-01, RISK-02-02) siguen **pendientes de evidencia** completa en `docs/evidence/SPEC-02/` (véase §8). No afirmar validación técnica del riesgo sin Go/No-Go o acta equivalente.

### 5.5. Operaciones (intención de producto)

| Operación | Tipo | Estado |
|---|---|---|
| Obtener programa / jornada / contenido | Lectura | **Planificado** |
| Registrar progreso / estados | Escritura | **Planificado**; destino local **hipótesis pendiente** |
| Crear/editar reflexión diario | Escritura | **Planificado** |
| Reproducir audio/vídeo | Lectura | **Planificado** / validación BATCH-08 |

### 5.6. Dependencias

| Dependencia | Uso | Certeza |
|---|---|---|
| `apps/api` | Contenido publicado (**planificado**); spike **existente** | RISK-02-01: veredicto **pendiente** (§8) |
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
| Lectura de recorrido y contenido **publicado** | BC-1 + BC-2 consumidos por mobile | **Planificado** |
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
| Tests e2e spike | **Existente** | `apps/api/test/spike.e2e-spec.ts`; ejecución satisfactoria **pendiente de evidencia** en `docs/evidence/SPEC-02/` |
| Modelos Prisma de dominio | — | Solo `InfrastructureProbe` (**existente**) |
| `@camino/contracts` | **Existente** | Tipo `HealthResponse` placeholder; no contratos producto |

### 6.5. Operaciones

| Operación | Tipo | Estado |
|---|---|---|
| Health check | Lectura | **Existente** |
| Spike CRUD | Lectura/escritura demo | **Existente**; validación por e2e **pendiente de evidencia** documentada (véase fila anterior §6.4) |
| Programas / jornadas / contenido | Lectura | **Planificado** |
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

**Existente:** proyecto Next.js con página de bienvenida (`apps/admin/app/page.tsx`) que muestra URL de API; **sin** pantallas de edición ni importación.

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

## 8. SPEC-02 — Evidencia técnica y efecto en este catálogo

| Campo | Valor |
|---|---|
| Documento | `docs/specs/SPEC-02-stack-validation-spike.md` |
| Estado | **Aprobada — en ejecución** (PROJECT-STATE; no está pendiente de aprobación) |
| Propósito | Spikes de stack; **no** especificación funcional del producto |

**Reglas de lectura:**

- Una fila **planificada** en este catálogo **no** se considera **validada técnicamente** por existir SPEC-02.
- Los resultados de batches (Go/No-Go, evidencias en `docs/evidence/SPEC-02/`) pueden **cambiar** el estado de capacidades técnicas (p. ej. API↔móvil, Reanimated, Skia, offline, AV).
- Las decisiones ARCH derivadas deben reflejarse en DOC-06 y, cuando corresponda, actualizar este catálogo.

**Trazabilidad resumida (sin duplicar criterios de la SPEC):**

El **estado del batch** (trabajo entregado en repo/docs) y el **veredicto del riesgo** (Go/No-Go en evidencia) son **independientes**.

| Batch | Riesgo | Relación con apps | Estado batch (docs / PROJECT-STATE) | Veredicto riesgo (evidencia) | Carpeta evidencia |
|---|---|---|---|---|---|
| BATCH-05 | RISK-02-01 | API spike + tab Spike API | **Completado** (`BATCH-05.md`) | **Pendiente** — sin tabla Go/No-Go cerrada en evidencia; procedimientos curl/móvil sin capturas obligatorias completadas | `docs/evidence/SPEC-02/batch-05/` |
| BATCH-06 | RISK-02-02 | Tab Spike motion | **Completado** (`BATCH-06.md`, PROJECT-STATE) | **Pendiente** — `reanimated-android-spike.md` con Go/No-Go sin rellenar | `docs/evidence/SPEC-02/batch-06/` |
| BATCH-07 | RISK-02-03 | Mobile Skia | No completado | Pendiente | — |
| BATCH-08 | RISK-02-04 | Mobile AV | No completado | Pendiente | — |
| BATCH-09 | RISK-02-05 | Mobile offline | No completado | Pendiente | — |
| BATCH-10 | RISK-02-06 | API transaccional | No completado | Pendiente | — |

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
| P-9 | Skia y efectos visuales en `apps/mobile` | BATCH-07; Visual Lab no sustituye validación |

---

## 11. Relación con otros documentos

| Documento | Uso de este catálogo |
|---|---|
| `DOMAIN-MAP.md` v0.2 | Invariantes y conceptos |
| `CONTEXT-MAP.md` v0.2 | Clasificación BC; matriz §4 alineada |
| `DOC-04-modelo-funcional.md` | Capacidades observables |
| `DOC-05-modelo-de-informacion.md` | Vocabulario de datos |
| `DOC-06-arquitectura-tecnica-v0.1.md` | Reglas §7.2; persistencia §9 por validar |
| `DOC-07-experiencia-e-interaccion.md` | UX y navegación prevista |
| `GLOBAL-PLAN.md` §1 | Entregable STAGE-05 (**planificado**) |
| `SPEC-02-stack-validation-spike.md` | Evidencia técnica spikes |
| `PROJECT-STATE.md` | Etapa y batch activos |
| `INFORME-INICIALIZACION-MONOREPO.md` | Estado repo post SPEC-01 |

---

## 12. Próximos pasos sugeridos (documentales)

1. Completar evidencias Go/No-Go SPEC-02 donde falten (p. ej. BATCH-06) y reflejar veredictos aquí si cambian estados.
2. Revisión humana de este catálogo 0.2 tras avance BATCH-07…10.
3. Cuando exista SPEC de datos/editorial: extender matriz **operación × contrato × app** sin contradecir invariantes BC-4.

---

## 13. Historial de cambios

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-12 | Creación inicial tras cierre conceptual DOMAIN-MAP / CONTEXT-MAP v0.2. |
| 0.2 | 2026-12-12 | Revisión de precisión: leyenda ampliada; principio BC ≠ apps §1.1; estado repo vs planificado; INFORME como criterio provisional; SPEC-02 §8; multimedia §4.1; admin interna; diagrama §9 acotado; pendientes P-8/P-9. |
| 0.2 (ed.) | 2026-12-12 | Ajustes finales: BC-2/BC-4 en §5.1; e2e solo **existente**; tabla §8 batch vs veredicto riesgo; §3 distinción proyecto vs producto; §4.1 Visual Lab / SPEC-02. |