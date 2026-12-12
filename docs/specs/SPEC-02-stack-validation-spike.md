# SPEC-02 — Spike de validación del stack

| Campo | Valor |
|-------|--------|
| **Identificador** | SPEC-02 |
| **Estado** | **COMPLETED** — veredicto global **GO** |
| **Informe de cierre** | [`docs/evidence/SPEC-02/CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) |
| **Aprobación** | 2025-12-12 (producto / responsable proyecto) |
| **Etapa** | STAGE-02 |
| **Referencias** | [GLOBAL-PLAN](../planning/GLOBAL-PLAN.md), [PROJECT-STATE](../governance/continuity/PROJECT-STATE.md), [STACK](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) §12, [DOC-06](../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md), [SPEC-01](SPEC-01-monorepo-foundation.md) |

## Propósito

Reducir la **incertidumbre técnica del MVP** antes de STAGE-03 respondiendo:

> ¿Podemos construir los elementos técnicamente más arriesgados del MVP con el stack elegido, sin sorpresas relevantes?

Es un contrato para **spikes y prototipos desechables**, no especificación funcional del producto.

## Resultado observable

Al cerrar SPEC-02:

1. Existe un **informe técnico** con evidencias reales en `docs/evidence/SPEC-02/` (o ruta acordada al iniciar ejecución).
2. Tabla **Go / No-Go** completada por cada riesgo RISK-02-NN (sin inventar mediciones).
3. Lista de **decisiones ARCH** informadas para STAGE-03, con estado *propuesta* o *pendiente de aprobación* — no cerradas sin evidencia.
4. STAGE-02 cumple los [criterios de salida](#criterios-de-salida-de-stage-02) definidos abajo.

## Contexto documental

| Fuente | Uso en esta SPEC |
|--------|------------------|
| GLOBAL-PLAN §1 | Offline mixto (texto en caché, AV streaming); API para contenido; progreso local; Skia Home+actividad; sin cuenta en MVP |
| GLOBAL-PLAN §3 STAGE-02 | Alcance y cierre de etapa |
| STACK §12 | Lista de validaciones; ítems 1–3 cubiertos por SPEC-01 |
| DOC-06 §18 | Decisiones ARCH-001…012 que el spike debe **informar**, no todas deben cerrarse aquí |
| SPEC-01 | Monorepo, Docker/Prisma base, health check — **no repetir** salvo regresión |

### Trazabilidad STACK §12 → SPEC-02

| STACK §12 ítem | Estado previo | Cobertura SPEC-02 |
|----------------|---------------|-------------------|
| 1. Monorepo pnpm | Validado (SPEC-01) | Regresión opcional en smoke |
| 2. PostgreSQL Docker | Validado (SPEC-01) | Reutilizado en spikes backend |
| 3. Prisma migración / Studio | Validado (SPEC-01) | Reutilizado |
| 4. Nest transaccional | Parcial | **BATCH-10** |
| 5. REST + OpenAPI | No | **BATCH-05** |
| 6. Consumo desde RN | No | **BATCH-05** |
| 7. Reanimated en pantalla | No | **BATCH-06** |
| 8. Skia rendimiento | No | **BATCH-07** |
| 9. Audio y vídeo prueba | No | **BATCH-08** |
| 10. SQLite / offline recuperación | No | **BATCH-09** (alcance acotado, ver tensiones) |
| 11. Despliegue remoto gratuito | No | **BATCH-11** (opcional) |

## Tensiones entre fuentes (no resueltas aquí)

Documentar en el informe si afectan al experimento:

| Tema | Fuente A | Fuente B | Tratamiento en SPEC-02 |
|------|----------|----------|------------------------|
| Offline local | STACK §12.10: SQLite y recuperación offline | GLOBAL-PLAN §1: caché texto + streaming AV; sin sync completa | BATCH-09 valida **caché de texto** y **persistencia local mínima** (candidato SQLite según STACK); **no** implementar sincronización ni diario producto |
| Backend MVP | DOC-06 ARCH-001 aún “pendiente” en DOC | GLOBAL-PLAN §1: contenido vía **API** en entregable | Spike **asume** backend en STAGE-03; valida viabilidad técnica API↔móvil (no spike “solo local”) |
| Cuenta | DOC-06 ARCH-002 pendiente | GLOBAL-PLAN §1: **sin cuenta** en MVP interno | Fuera de SPEC-02; no spike de auth |
| Skia | DOC-06: experimental | GLOBAL-PLAN §1: Skia Home+actividad | BATCH-07 obligatorio; plan B obligatorio si NO-GO |
| Lab vs mobile | `visual-lab/` | `apps/mobile` | Pruebas Skia en **`apps/mobile`** (Android real); lab solo como referencia, no sustituye validación en app |

## Alcance confirmado

### Incluye (spikes)

- **API ↔ móvil:** REST NestJS, contrato documentado OpenAPI, consumo desde React Native con flujo representativo (no dominio pedagógico).
- **Android UX:** Reanimated en **dispositivo Android físico** (no solo emulador como única evidencia).
- **Skia:** Visualización representativa tipo Home y tipo actividad (composición + animación ligera); medición rendimiento/memoria cuando sea relevante; plan B documentado.
- **Multimedia:** `expo-audio` y `expo-video` (o sustitutos documentados si incompatibilidad) con assets de prueba.
- **Offline MVP (GLOBAL-PLAN §1):** Texto cacheado tras fetch; AV por streaming con red; comportamiento con red intermitente y sin red para texto cacheado y fallo/gracia en AV.
- **Backend:** Operación **transaccional** NestJS + Prisma (más allá del health check).
- **Despliegue (opcional):** Un candidato gratuito; límites medidos; **no bloqueante** para cierre de STAGE-02 si se marca NOT TESTED con justificación.

### Excluye (explícito)

- Contenido real Muladhara 21×4 ni los siete programas.
- Home o actividad **definitivas** (DOC-07 completo).
- Cuentas, diario como producto, backoffice editorial.
- APK interno de entrega (STAGE-05).
- Cualquier funcionalidad de negocio de STAGE-03+.

Los artefactos de spike viven en ramas, carpetas `experiments/` o código claramente marcado como **desechable**, sin confundir con producto.

## Registro de riesgos

Cada riesgo se cierra con Go/No-Go al final del spike.

| ID | Riesgo | BATCH principal | Decisión ARCH relacionada |
|----|--------|-----------------|---------------------------|
| RISK-02-01 | RN no consume API REST/OpenAPI de forma fiable | BATCH-05 | Contrato API inicial |
| RISK-02-02 | Reanimated inaceptable en Android objetivo | BATCH-06 | Animación UI |
| RISK-02-03 | Skia no cumple rendimiento/calidad en Home+actividad | BATCH-07 | ARCH-010, renderizado |
| RISK-02-04 | Audio/vídeo inestables o incompatibles con Expo actual | BATCH-08 | ARCH-009, ARCH-006 |
| RISK-02-05 | Modelo offline MVP (texto caché + streaming) inviable | BATCH-09 | ARCH-003, ARCH-007 (parcial) |
| RISK-02-06 | Transacciones Prisma/Nest problemáticas | BATCH-10 | Persistencia backend |
| RISK-02-07 | Hosting gratuito inviable o límite crítico | BATCH-11 | ARCH-011 |
| RISK-02-08 | Regresión toolchain monorepo | Smoke | ARCH-008 (parcial) |

### Escala Go / No-Go

| Veredicto | Significado |
|-----------|-------------|
| **GO** | Validado en el alcance probado |
| **GO WITH CONDITIONS** | Viable con restricciones documentadas |
| **NO-GO** | No adecuado; requiere alternativa o aplazamiento explícito |
| **NOT TESTED** | No ejecutado; justificación obligatoria |

**Cierre:** tabla consolidada en [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) — los ocho riesgos **GO** (12 de diciembre de 2026).

## Checklist de batches

Los documentos `docs/batches/BATCH-NN.md` y `docs/issues/BATCH-NN.md` se crearán **al iniciar ejecución**. Aquí solo la estructura de trabajo.

| Batch | Objetivo | Estado |
|-------|----------|--------|
| [BATCH-05](../batches/BATCH-05.md) | Contrato API y consumo móvil | completed |
| [BATCH-06](../batches/BATCH-06.md) | Reanimated en Android real | completed |
| [BATCH-07](../batches/BATCH-07.md) | Skia representativo Home + actividad | completed |
| [BATCH-08](../batches/BATCH-08.md) | Audio y vídeo de prueba | completed |
| [BATCH-09](#batch-09--offline-mvp) | Caché texto + streaming AV | completed |
| [BATCH-10](#batch-10--backend-transaccional) | Nest + Prisma transaccional | completed |
| [BATCH-11](#batch-11--despliegue-opcional) | Deploy gratuito candidato | completed (opcional SPEC; veredicto GO en informe) |

---

## BATCH-05 — Contrato API y consumo móvil

**Objetivo:** Flujo representativo API → móvil con OpenAPI.

### Issues previstas

#### BATCH-05-ISSUE-01 — OpenAPI y endpoint spike

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Nest puede exponer un contrato OpenAPI consumible por herramientas y móvil |
| **Riesgo** | RISK-02-01 |
| **Experimento mínimo** | Módulo spike con 1–2 operaciones (lectura + escritura trivial sin dominio pedagógico), Swagger/OpenAPI generado |
| **Entorno** | Local: `apps/api`, Docker PostgreSQL |
| **Evidencia** | URL OpenAPI, captura o export JSON en `docs/evidence/SPEC-02/batch-05/` |
| **Aceptación** | Contrato generado; operaciones ejecutables con curl o e2e API |
| **Resultado negativo** | Contrato incompleto o inestable entre builds |
| **Plan B** | Documentar herramienta alternativa de contrato o generación manual temporal |
| **Decisión posible** | Formato y ubicación del contrato compartido (`packages/contracts`) |

#### BATCH-05-ISSUE-02 — Cliente RN consume API spike

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Expo/RN en Android puede consumir el endpoint con manejo básico de errores y tipos |
| **Riesgo** | RISK-02-01 |
| **Experimento mínimo** | Pantalla spike en `apps/mobile` que llama al API local (o túnel) y muestra resultado |
| **Entorno** | Android físico recomendado; red local documentada |
| **Evidencia** | Captura/video, log de petición, commit o ruta del código spike |
| **Aceptación** | Éxito y al menos un caso de error de red visible |
| **Resultado negativo** | CORS, TLS, o fetch fallan de forma no resoluble en MVP |
| **Plan B** | Proxy dev, certificados, o librería HTTP alternativa documentada |
| **Decisión posible** | Patrón de cliente API en mobile |

---

## BATCH-06 — Android UX (Reanimated)

**Objetivo:** Validar Reanimated en hardware Android real.

### Issues previstas

#### BATCH-06-ISSUE-01 — Pantalla spike con animación representativa

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Reanimated 3.x (versión del monorepo) es fluida en dispositivo objetivo |
| **Riesgo** | RISK-02-02 |
| **Experimento mínimo** | Animación continua + interacción (p. ej. pulso en CTA o transición de opacidad), no Home real |
| **Entorno** | **Dispositivo Android físico** (marca/modelo/OS en informe) |
| **Evidencia** | Video corto o FPS aproximado + notas de jank |
| **Aceptación** | Sin bloqueos visibles en uso de 1–2 min; sin crash |
| **Resultado negativo** | Jank severo o incompatibilidad Expo |
| **Plan B** | Reducir animaciones (DOC-07 reduced motion), Lottie estático, o animaciones nativas mínimas |
| **Decisión posible** | Nivel de animación permitido en STAGE-03 |

---

## BATCH-07 — Renderizado Skia

**Objetivo:** Skia representativo de **Home** y **actividad** (DOC-07 / mockups), sin pantallas producto.

### Issues previstas

#### BATCH-07-ISSUE-01 — Spike visual Home (fondo + overlay UI mock)

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Skia en `apps/mobile` sostiene escena tipo hero (imagen/gradiente + capas) con UI legible encima |
| **Riesgo** | RISK-02-03 |
| **Experimento mínimo** | Canvas Skia con fondo representativo + bloques simulados (texto RN encima o Skia text) |
| **Entorno** | Android físico; referencia visual `docs/design/proposals/v1.2/home_mockup.png` |
| **Evidencia** | Capturas, tiempo de carga percibido, memoria si se mide |
| **Aceptación** | Legibilidad aceptable; FPS estable en interacción ligera |
| **Resultado negativo** | GPU/memoria inaceptables |
| **Plan B** | Imagen estática WebP + overlays RN; efectos solo en `visual-lab` hasta fase posterior |
| **Decisión posible** | GO Skia full / Skia parcial / solo bitmap |

#### BATCH-07-ISSUE-02 — Spike visual actividad (atmósfera + núcleo)

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Misma stack aguanta escena más reducida en fase práctica (fondo atenuado) |
| **Riesgo** | RISK-02-03 |
| **Experimento mínimo** | Segunda composición alineada con `pantalla_actividad_mockup.png` |
| **Entorno** | Android físico |
| **Evidencia** | Igual que ISSUE-01 |
| **Aceptación** | Transición o atenuación de fondo sin degradar lectura del núcleo |
| **Plan B** | Igual que ISSUE-01 |
| **Decisión posible** | Política de fondo por fase (preparación vs práctica) |

---

## BATCH-08 — Multimedia

**Objetivo:** Reproducción audio y vídeo con stack candidato.

### Issues previstas

#### BATCH-08-ISSUE-01 — Audio de prueba

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | `expo-audio` reproduce clip corto en Android con controles básicos |
| **Riesgo** | RISK-02-04 |
| **Experimento mínimo** | Asset local o URL de prueba; play/pause |
| **Entorno** | Android físico |
| **Evidencia** | Log, captura, duración del test |
| **Aceptación** | Reproducción sin crash; comportamiento al interrumpir (llamada simulada opcional) |
| **Plan B** | Otra API Expo o react-native-track-player documentada |
| **Decisión posible** | Librería audio MVP |

#### BATCH-08-ISSUE-02 — Vídeo de prueba

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | `expo-video` reproduce clip corto (streaming URL) |
| **Riesgo** | RISK-02-04 |
| **Experimento mínimo** | Stream HTTPS de prueba; controles visibles |
| **Entorno** | Android físico + red Wi‑Fi |
| **Evidencia** | Igual que ISSUE-01 |
| **Aceptación** | Inicio en tiempo razonable; error manejado si URL cae |
| **Plan B** | Solo audio en MVP para algunos tipos; vídeo aplazado con GO WITH CONDITIONS |
| **Decisión posible** | Alcance vídeo STAGE-03/04 |

---

## BATCH-09 — Offline MVP

**Objetivo:** Comportamiento acordado GLOBAL-PLAN §1 sin sistema de sync.

### Issues previstas

#### BATCH-09-ISSUE-01 — Caché de contenido textual

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Tras fetch API, el texto spike persiste y se lee sin red |
| **Riesgo** | RISK-02-05 |
| **Experimento mínimo** | Guardar payload JSON/texto (SQLite u otro mecanismo candidato STACK); segunda lectura en modo avión |
| **Entorno** | Android físico |
| **Evidencia** | Secuencia online → offline documentada |
| **Aceptación** | Contenido visible offline; invalidación simple documentada |
| **Plan B** | AsyncStorage solo si volumen spike es trivial; escalar a SQLite en STAGE-03 |
| **Decisión posible** | Mecanismo caché texto STAGE-03 |

#### BATCH-09-ISSUE-02 — Streaming AV sin red

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Sin red, AV no reproduce; la app no crashea y comunica estado |
| **Riesgo** | RISK-02-05 |
| **Experimento mínimo** | Intentar play vídeo/audio offline tras no cachear AV |
| **Entorno** | Android físico modo avión |
| **Evidencia** | Captura del estado de error o mensaje |
| **Aceptación** | Degradación controlada alineada con GLOBAL-PLAN |
| **Plan B** | Descarga selectiva futura (fuera SPEC-02) |
| **Decisión posible** | Copy/UX de error red |

#### BATCH-09-ISSUE-03 — Persistencia local mínima (progreso spike)

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Un valor de progreso spike sobrevive reinicio de app (candidato SQLite STACK §12.10) |
| **Riesgo** | RISK-02-05, ARCH-007 (informar) |
| **Experimento mínimo** | Escribir/leer un registro local; no modelo diario |
| **Entorno** | Android físico |
| **Evidencia** | Antes/después reinicio |
| **Aceptación** | Dato persiste |
| **Plan B** | Alternativa de almacenamiento documentada |
| **Decisión posible** | Motor persistencia local STAGE-03 |

---

## BATCH-10 — Backend transaccional

**Objetivo:** Operación transaccional NestJS + Prisma representativa.

### Issues previstas

#### BATCH-10-ISSUE-01 — Transacción multi-paso spike

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Prisma `$transaction` con rollback en error funciona en entorno del proyecto |
| **Riesgo** | RISK-02-06 |
| **Experimento mínimo** | Dos escrituras ligadas; forzar fallo en segunda; verificar consistencia |
| **Entorno** | API local + PostgreSQL Docker |
| **Evidencia** | Log, estado BD (Studio o query) |
| **Aceptación** | Rollback completo en fallo; commit en éxito |
| **Plan B** | Patrones de compensación documentados si limitación Prisma |
| **Decisión posible** | Uso de transacciones en dominio STAGE-03 |

---

## BATCH-11 — Despliegue opcional

**Objetivo:** Medir viabilidad de un hosting gratuito candidato (API + BD o equivalente).

### Issues previstas

#### BATCH-11-ISSUE-01 — Deploy spike y límites

| Campo | Contenido |
|-------|-----------|
| **Hipótesis** | Existe tier gratuito usable para demos internas |
| **Riesgo** | RISK-02-07 |
| **Experimento mínimo** | Desplegar API spike + BD; una llamada desde móvil fuera de LAN |
| **Entorno** | Proveedor candidato (documentar cuál) |
| **Evidencia** | URL, latencia aproximada, límites del plan |
| **Aceptación** | Llamada exitosa o informe de bloqueo |
| **Resultado negativo** | Cold start o cuota inviable |
| **Plan B** | Solo LAN hasta STAGE-04; NOT TESTED aceptable si no bloquea STAGE-03 local |
| **Decisión posible** | ARCH-011 postergada |

**Nota:** BATCH-11 **no es bloqueante** para cerrar STAGE-02 si RISK-02-07 queda NOT TESTED con justificación y STAGE-03 puede desarrollarse en local.

---

## Entregable A — Informe técnico

Ubicación recomendada: `docs/evidence/SPEC-02/INFORME.md`

Secciones mínimas:

1. Resumen ejecutivo (≤ 1 página).
2. Por BATCH: qué se probó, cómo, resultados, límites.
3. Dispositivos Android usados (modelo, OS).
4. Versiones relevantes (Expo, RN, Skia, etc. del monorepo).
5. Enlaces a commits, carpetas spike, capturas, logs.
6. Sección **Tensiones** (tabla de este SPEC) con resolución o carry-over a STAGE-03.

No declarar éxito sin evidencia enlazada.

## Entregable B — Go / No-Go

Completar plantilla del [registro de riesgos](#registro-de-riesgos). Cada **NO-GO** exige **Plan B** o aplazamiento explícito aprobado.

## Entregable C — Decisiones arquitectónicas para STAGE-03

Tabla a completar al cierre (estado inicial *pendiente*):

| ID | Tema | Estado tras SPEC-02 | Notas |
|----|------|---------------------|-------|
| ARCH-001 | Backend remoto en MVP | **Confirmada (dirección)** | RISK-02-01 GO; implementación dominio STAGE-03 |
| ARCH-002 | Cuenta en MVP | **Confirmada** | GLOBAL-PLAN: sin cuenta en MVP interno |
| ARCH-003 | Datos offline | **Propuesta** | RISK-02-05 GO; caché texto + streaming AV |
| ARCH-004 | Sync dispositivos | Fuera MVP | STAGE-07 |
| ARCH-005 | Publicación contenido | Pendiente producto | STAGE-04 admin mínimo |
| ARCH-006 | Multimedia MVP | **Propuesta** | RISK-02-04 GO |
| ARCH-007 | Persistencia local progreso/diario | **Propuesta** | RISK-02-05 GO; tecnología local STAGE-03 |
| ARCH-008 | Config RN/Expo | **Confirmada** | RISK-02-08 GO; Expo 58 / RN 0.88 |
| ARCH-009 | Audio/vídeo | **Propuesta** | RISK-02-04 GO |
| ARCH-010 | Renderizado avanzado (Skia) | **Confirmada (spike)** | RISK-02-03 GO; no Home producto |
| ARCH-011 | Hosting | **Propuesta** | RISK-02-07 GO; proveedor sin cerrar |
| ARCH-012 | Observabilidad | Pendiente | STAGE-03+ |

Detalle: [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) §3.

## Criterios de aceptación de SPEC-02

1. Batches 05–10 ejecutados o marcados NOT TESTED con justificación aceptada (solo BATCH-11 opcional).
2. Informe A publicado con evidencias.
3. Tabla Go/No-Go completa para RISK-02-01 … RISK-02-06 como mínimo.
4. Ningún **NO-GO** sin Plan B o aplazamiento documentado.
5. Decisiones ARCH tabla C rellenada con estado *propuesta* o *confirmado* según evidencia.
6. Sin funcionalidad de producto Muladhara ni APK de entrega.
7. Smoke: `pnpm lint`, `pnpm typecheck`, `pnpm test` del monorepo no degradados respecto al inicio del spike (evidencia CI o local en informe).

## Criterios de salida de STAGE-02

STAGE-02 se considera **completed** cuando:

- SPEC-02 está en estado **Completed** según criterios anteriores.
- GLOBAL-PLAN §3 criterio STAGE-02 satisfecho: informe + go/no-go + decisiones ARCH acotadas para arrancar STAGE-03.
- PROJECT-STATE y planning de etapa se actualizarán en un commit posterior de gobierno (fuera de esta SPEC).

**No basta** con que los spikes compilen.

## Supuestos y dependencias

- Monorepo SPEC-01 operativo en máquina de desarrollo.
- Dispositivo Android físico disponible para batches 06–09.
- PostgreSQL vía Docker para API.
- Contenido de prueba inventado; sin datos personales reales en spikes.

## Hipótesis globales (no confirmadas hasta el informe)

- Expo 58 / RN del monorepo es la línea base para todos los spikes móvil.
- OpenAPI desde Nest es viable para contrato compartido.
- Skia es necesario para acercarse a mockups; si NO-GO, MVP acepta degradación visual documentada.

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | 2025-12-11 | Borrador inicial |
| 0.1 | 2025-12-12 | Regenerado tras borrado accidental |
| 0.1 | 2025-12-12 | Aprobada para ejecución (STAGE-02) |
| 0.2 | 2026-12-12 | **COMPLETED** — veredicto global GO; informe [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md); tablas ARCH y batches sincronizadas. |