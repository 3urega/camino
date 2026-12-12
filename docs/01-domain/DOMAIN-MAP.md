# DOMAIN-MAP — Mapa general del dominio

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | DOMAIN-MAP |
| **Tipo** | Artefacto de modelado de dominio (mapa conceptual) |
| **Versión** | 0.2 |
| **Estado** | Revisado — modelo de dominio provisional |
| **Fecha** | 12 de diciembre de 2026 |

---

## 1. Propósito

Este documento ofrece una **vista general del dominio** de Camino de Conciencia: qué problema aborda el producto a nivel conceptual, qué áreas de significado coexisten, qué conceptos principales las articulan y dónde aparecen límites de responsabilidad **semánticos** (no técnicos).

Complementa a DOC-05: DOC-05 enumera conceptos de información y relaciones; DOMAIN-MAP organiza el **territorio del dominio**, el lenguaje ubicuo preliminar y las tensiones que condicionan los Bounded Contexts descritos en `CONTEXT-MAP.md`.

**v0.2** cierra la primera ronda de análisis: clasificación provisional de contextos para el MVP y criterios de autonomía del usuario en participación y progreso.

## 2. Alcance y exclusiones

**Incluye:**

- Visión del dominio y áreas conceptuales.
- Conceptos clave del recorrido, el contenido, el uso personal y capacidades transversales.
- Relaciones de significado entre conceptos.
- Límites conceptuales, núcleo de modelado MVP e invariantes de dominio adoptados en esta revisión.
- Preguntas abiertas.

**Excluye (explícitamente):**

- Tablas, agregados de implementación, módulos NestJS, carpetas del monorepo o aplicaciones (Android, backend, backoffice).
- Contratos API, DTO, eventos y ADR.
- Reglas de negocio inventadas no respaldadas por la documentación de producto ni por los **criterios adoptados** documentados aquí y en CONTEXT-MAP.

## 3. Relación con otros documentos

| Documento | Relación con DOMAIN-MAP |
|---|---|
| DOC-04 — Modelo funcional | Describe **capacidades y comportamiento** observables; DOMAIN-MAP explica **de qué está hecho el dominio** que esas capacidades expresan. |
| DOC-05 — Modelo de información | Inventario **conceptual de información** y relaciones; DOMAIN-MAP aporta **agrupación por significado** y límites que DOC-05 declara fuera de su alcance (§14). |
| DOC-06 — Arquitectura técnica | Bloques técnicos y modularidad **propuesta** (§7.3); DOMAIN-MAP **no** debe confundirse con esos módulos lógicos. |
| DOC-07 — Experiencia e interacción | Vocabulario de interfaz (p. ej. «jornada»); DOMAIN-MAP señala equivalencias y divergencias con el modelo conceptual. |
| `CONTEXT-MAP.md` | Límites, clasificación de contextos candidatos y relaciones entre contextos. |

## 4. Leyenda de certeza

| Etiqueta | Significado |
|---|---|
| **Confirmado** | Respaldado de forma explícita por DOC-01…DOC-07, GLOBAL-PLAN o DOC-05 en el estado actual del repositorio. |
| **Criterio adoptado (MVP)** | Decisión de modelado de esta revisión v0.2 para guiar el trabajo del MVP; **no** es aprobación definitiva del producto ni cierre de todos los BC. |
| **Inferencia razonable** | Conclusión coherente entre varios documentos; no formulada como decisión cerrada. |
| **Hipótesis pendiente de validación** | Corte, capacidad o regla que requiere más análisis o validación con producto/contenido. |
| **Fuera del alcance inicial (MVP)** | Analizado pero no forma parte del núcleo de dominio que esta revisión fija para el MVP inicial. |

**No** usar «Confirmado» para una **separación de Bounded Context** que siga siendo hipótesis (véase CONTEXT-MAP §5).

---

## 5. Visión general del dominio

**Confirmado.** Camino de Conciencia es un producto de **desarrollo personal y autoconocimiento** estructurado como un **recorrido pedagógico**: siete programas en secuencia, cada uno con veintiún unidades diarias, con contenido adaptado a **cuatro niveles de profundidad** (Principiante, Medio, Avanzado, Experto en DOC-02/DOC-05; en DOC-04 a veces «modalidades» en sentido de profundidad).

**Confirmado.** El dominio combina dos grandes familias de información (DOC-05 §10):

1. **Información editorial** — qué ofrece el producto (programas, jornadas, contenidos, niveles disponibles, recursos asociados al contenido).
2. **Información personal de uso** — cómo cada persona utiliza la aplicación (progreso, reflexiones; preferencias e identidad **fuera del núcleo MVP** de esta revisión).

**Confirmado.** El progreso registra **acciones dentro de la aplicación**, no una medición de evolución espiritual o personal (DOC-04, DOC-05, DOC-06).

**Criterio adoptado (MVP).** La persona usuaria es **responsable de su ritmo y de sus decisiones** en el recorrido. El sistema **no** certifica conciencia, **no** impone desbloqueos coercitivos por completar jornadas ni trata retos, meditaciones o reflexiones como requisitos obligatorios para avanzar (véase §8.1).

---

## 6. Núcleo de modelado del MVP (vista de dominio)

Esta revisión **no** trata siete límites de contexto con la misma madurez. A nivel conceptual:

| Área de dominio | Rol en el MVP | Clasificación (detalle en CONTEXT-MAP) |
|---|---|---|
| **Estructura del recorrido** | Programas, chakras, jornadas, orden, etapas, **niveles disponibles** en el programa | BC-1 — contexto candidato prioritario |
| **Contenido pedagógico** | Enseñanzas, prácticas, retos (como propuesta editorial), afirmaciones, reflexiones guiadas, medios asociados | BC-2 — contexto candidato prioritario |
| **Participación y progreso** | Registro de acciones y estados; nivel **seleccionado** por programa | BC-4 — contexto candidato prioritario |
| **Diario y reflexión** | Texto personal escrito | BC-5 — contexto candidato prioritario |
| **Publicación editorial** | Edición, revisión, publicación | Capacidad / hipótesis de separación (BC-3); **no** BC consolidado |
| **Multimedia** | Audio, vídeo, imagen en contenido | Capacidad transversal subordinada al contenido (BC-6); **no** BC consolidado |
| **Identidad y preferencias** | Cuenta, perfil, preferencias | **Fuera del alcance inicial** del núcleo MVP (BC-7) |

**Hipótesis pendiente de validación.** Mantener **BC-1 y BC-2 separados** (estructura del recorrido vs cuerpo pedagógico). Alternativa documentada: **fusión BC-1/BC-2** — no adoptada en v0.2.

---

## 7. Áreas funcionales y conceptuales

| Área | Intención principal | Conceptos ancla |
|---|---|---|
| **Catálogo y recorrido** | Andamiaje del viaje | Programa, chakra, jornada/día, etapa, niveles **disponibles** |
| **Contenido pedagógico** | Qué se enseña y qué experiencias se proponen en cada jornada | Contenido, bloques, enseñanza, práctica, reto (editorial), afirmación, reflexión guiada |
| **Experiencia de la lección** | Secuencia vivida en la app (DOC-04, DOC-07) | Vista compuesta: contenido + participación + UI |
| **Participación personal** | Lo registrado como acción/estado | Progreso, reto, audio, cierre de jornada, nivel **seleccionado** |
| **Diario y reflexión** | Texto privado de la persona | Diario de Conciencia, reflexión |
| **Multimedia (capacidad)** | Medios referenciados por el contenido | Incorporados conceptualmente al contenido pedagógico en el MVP |
| **Publicación (capacidad)** | Ciclo borrador → publicado | Puede vivir dentro de BC-2 hasta demostrar reglas propias |

**Inferencia razonable.** «Experiencia de la lección» no es un subdominio con reglas propias: combina áreas anteriores en la presentación.

---

## 8. Estructura del recorrido vs contenido pedagógico

**Criterio adoptado (MVP).** Diferenciar:

| Dimensión | Pertenece conceptualmente a | Qué define |
|---|---|---|
| **Jornada (día)** | Estructura del recorrido (BC-1) | Identidad en el programa, orden 1…21, título/metadata de posición, etapa si aplica, qué niveles están **disponibles** |
| **Contenido pedagógico** | Contenido (BC-2) | Enseñanzas, prácticas, retos propuestos, afirmaciones, elementos de la experiencia **mostrada** en esa jornada |

La **jornada** existe como unidad del recorrido y **referencia** el contenido pedagógico que le corresponde. La identidad y el lugar de la jornada **no** deben confundirse con el cuerpo editorial ni con los estados personales de participación.

**Hipótesis pendiente de validación.** Ciclos de vida distintos (p. ej. reordenar catálogo vs versionar lección) refuerzan la separación BC-1/BC-2; si el equipo concluye que no aportan, valorar fusión.

---

## 9. Conceptos principales y relaciones

### 9.1. Tabla de conceptos (extracto)

| Concepto | Rol | Estado | Notas |
|---|---|---|---|
| **Programa** | Recorrido ordenado; chakra asociado | Confirmado | DOC-03 / DOC-03.x |
| **Jornada / Día** | Unidad del recorrido (21/programa) | Confirmado | Jornada = lenguaje UX; día = DOC-05 |
| **Nivel disponible** | Escala ofrecida en el programa | Confirmado | Cuatro niveles (DOC-02) |
| **Nivel seleccionado** | Elección de la persona para ese programa | Confirmado + BC-4 | Persistencia; cambio voluntario; entre programas **pendiente** (PEND-DATA-012) |
| **Contenido pedagógico** | Cuerpo de la jornada | Confirmado | Incluye propuestas de reto, no el «reto completado» |
| **Progreso** | Registro de acciones/estados | Confirmado | Ver §8.1 invariantes |
| **Reflexión (diario)** | Texto personal | Confirmado | No implica jornada completada (§10) |
| **Recurso multimedia** | Medio asociado a contenido | Confirmado | **Capacidad transversal** en MVP, no contexto propio |
| **Usuario / cuenta** | Titular de datos | Fuera del núcleo MVP | BC-7; planificación futura |

### 9.2. Diagrama conceptual (orientativo)

```mermaid
flowchart TB
  subgraph recorrido [Estructura del recorrido - BC-1 candidato]
    CAT[Catálogo]
    PROG[Programa]
    JOR[Jornada]
    NIVdisp[Niveles disponibles]
    CAT --> PROG --> JOR
    PROG --> NIVdisp
  end

  subgraph contenido [Contenido pedagógico - BC-2 candidato]
    CP[Contenido de jornada]
    BLQ[Bloques: enseñanza práctica reto…]
    MED[Medios asociados]
    JOR -.->|referencia| CP
    CP --> BLQ
    BLQ --> MED
  end

  subgraph participacion [Participación - BC-4 candidato]
    PRG[Progreso y estados]
    NIVsel[Nivel seleccionado]
    PRG --> JOR
    NIVsel --> PROG
  end

  subgraph diario [Diario - BC-5 candidato]
    REF[Reflexión escrita]
    REF -.-> JOR
  end
```

---

## 10. Diario y reflexión (dominio)

**Criterio adoptado (MVP).** Mantener el diario como espacio **personal** distinto del progreso:

- El diario contiene información **escrita por la persona usuaria**.
- La reflexión puede **vincularse** a una jornada, pero su contenido pertenece al espacio personal.
- **Tener reflexión no implica** jornada completada; **jornada completada no implica** reflexión.
- El diario **no** es mecanismo de evaluación ni de certificación (coherente con §8.1).

**Confirmado.** Privacidad y ciclo de vida detallados siguen pendientes en DOC-04/DOC-05 (edición, borrado, múltiples entradas).

---

## 11. Invariantes de participación y progreso

Estas reglas definen el **significado** del dominio en la zona de participación (CONTEXT-MAP BC-4). Son **criterios adoptados (MVP)** alineados con DOC-04/DOC-06 donde aplica; no sustituyen una SPEC de implementación.

1. La persona usuaria es responsable de su **propio recorrido y ritmo**.
2. **Completar una jornada no desbloquea obligatoriamente** la jornada siguiente.
3. **Retos, meditaciones, prácticas y reflexiones no son requisitos** para avanzar ni para considerar una jornada completada.
4. El sistema **registra acciones y estados**; **no evalúa ni certifica** evolución espiritual ni nivel de conciencia.
5. Estados de **audio, reto, reflexión (en flujo de lección), finalización de jornada** son **independientes**; no deben colapsarse en un único indicador de progreso.
6. La **selección de nivel** se realiza **por programa** y permanece vigente en ese programa mientras la persona no la cambie voluntariamente.
7. **Cambiar de nivel no elimina** el historial ni reinicia el progreso registrado.
8. La persona puede **empezar, completar, repetir y revisar** jornadas según su decisión.

**No introducir** en el modelo desbloqueos coercitivos, certificaciones, puntuaciones ni «pasar de nivel» espiritual que contradigan lo anterior.

**Distinción obligatoria:**

| Concepto | Responsabilidad conceptual |
|---|---|
| Nivel **disponible** en el programa | Recorrido / estructura (BC-1 candidato) |
| Nivel **seleccionado** y persistido en la participación | Participación y progreso (BC-4 candidato) |

---

## 12. Responsabilidades y límites conceptuales

| Límite | Dentro | Fuera |
|---|---|---|
| Editorial vs uso | Contenido publicado y estructura | Progreso, diario |
| Recorrido vs contenido | Jornada como unidad vs cuerpo pedagógico | Estados personales en la jornada |
| Progreso vs diario | Estados y acciones registradas | Texto reflexivo; evaluación |
| Contexto vs capacidad | BC-1, 2, 4, 5 candidatos MVP | Publicación y multimedia como BC obligatorios |
| Medición espiritual | — | Prohibido en el significado del dominio |

---

## 13. Dominio y aplicaciones (trazabilidad futura)

Las aplicaciones **consumen** el dominio; un backoffice **no** define por sí solo un Bounded Context de «publicación».

> **Etiqueta:** la tabla siguiente es un **escenario ilustrativo de distribución** de capacidades entre aplicaciones. **No** es decisión arquitectónica cerrada, **no** fija propietario de cada dato ni dónde se persiste (PostgreSQL, almacenamiento local en dispositivo, sincronización). Esas decisiones siguen **pendientes** (GLOBAL-PLAN §1, DOC-06 §8 y §16, tensiones §16 de este documento). El detalle por app: [`APPLICATION-CATALOG.md`](../02-architecture/APPLICATION-CATALOG.md).

| Aplicación | Rol en el escenario ilustrativo |
|---|---|
| Android (`apps/mobile`) | Presenta jornada; podría registrar participación y diario **en el dispositivo** en un alcance solo-local |
| API (`apps/api`) | Podría **servir** recorrido y contenido publicado |
| Backoffice (`apps/admin`) | Interfaz de edición/publicación; puede exponer capacidades aún absorbidas en BC-2 |

Detalle de BC y relaciones: `CONTEXT-MAP.md`.

---

## 14. Decisiones de la revisión v0.2 (resumen)

| Tema | Decisión provisional |
|---|---|
| Núcleo MVP (contextos candidatos prioritarios) | BC-1, BC-2, BC-4, BC-5 |
| BC-3 Publicación | Hipótesis de separación; posible parte de BC-2 |
| BC-6 Multimedia | Capacidad transversal; subordinada a contenido |
| BC-7 Identidad | Fuera del núcleo del dominio MVP inicial |
| BC-1 / BC-2 | Separados en esta revisión; fusión como alternativa pendiente |
| Autonomía del usuario | Invariantes §11 |

---

## 15. Cuestiones abiertas

1. Validación final de límites **BC-1 / BC-2** (y ciclos de vida editorial).
2. **Absorción o separación** definitiva de capacidad de publicación (BC-3).
3. Evolución futura de **multimedia** si aparecen reglas o ciclo de vida propios.
4. Incorporación futura de **identidad y preferencias** (BC-7).
5. Validación de lenguaje y reglas con el **contenido pedagógico completo** (siete programas).
6. Alineación DOC-05 PEND-DATA-001 (acceso a días) con criterio de no desbloqueo coercitivo.
7. Tensión GLOBAL-PLAN (API + local) vs escenarios DOC-06 — **no** resolver en este mapa.

---

## 16. Contradicciones entre fuentes (sin resolver)

| Tema | Fuentes | Registro |
|---|---|---|
| Backend obligatorio en primera entrega | GLOBAL-PLAN §1 vs DOC-06 §8, §16 | Hipótesis pendiente |
| Cuenta de usuario | GLOBAL-PLAN vs DOC-05 PEND-DATA-006 | BC-7 fuera del núcleo MVP |
| Desbloqueos vs reglas de acceso | DOC-06 vs PEND-DATA-001 | Aclarar en producto; dominio adopta no coerción |

---

## 17. Fuentes y referencias

- `docs/01-domain/CONTEXT-MAP.md`
- `docs/01-domain/DOC-05-modelo-de-informacion.md`
- `docs/00-product-definition/DOC-04-modelo-funcional.md`
- `docs/02-architecture/DOC-06-arquitectura-tecnica-v0.1.md`
- `docs/00-product-definition/DOC-07-experiencia-e-interaccion.md`
- `docs/00-product-definition/modelo-pedagogico.md`
- `docs/planning/GLOBAL-PLAN.md` §1

---

## 18. Historial de cambios

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-12 | Creación inicial del mapa de dominio. |
| 0.2 | 2026-12-12 | Primera revisión arquitectónica: clasificación MVP de contextos candidatos, invariantes de autonomía (§11), distinción recorrido/contenido y nivel disponible/seleccionado; capacidades transversales; leyenda ampliada. |
| 0.2 (ed.) | 2026-12-12 | Post-validación: §13 como escenario ilustrativo de distribución (no decisión de persistencia ni propietarios de datos). Sin cambio de clasificación. |