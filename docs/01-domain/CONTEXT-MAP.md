# CONTEXT-MAP — Mapa de Bounded Contexts

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | CONTEXT-MAP |
| **Tipo** | Artefacto de modelado de dominio (contextos delimitados) |
| **Versión** | 0.2 |
| **Estado** | Revisado — modelo de dominio provisional |
| **Fecha** | 12 de diciembre de 2026 |

---

## 1. Propósito y alcance

Este documento describe **Bounded Contexts candidatos** y **capacidades de dominio** para Camino de Conciencia: límites **semánticos**, no aplicaciones ni despliegues.

**v0.2** clasifica qué candidatos son **prioritarios para el modelado del MVP**, cuáles son **hipótesis de separación** o **capacidades transversales**, y cuáles quedan **fuera del alcance inicial**. Ningún BC del núcleo MVP debe interpretarse como **consolidado definitivamente** hasta validar invariantes, lenguaje ubicuo y responsabilidades.

**No** define módulos NestJS, API, persistencia ni `APPLICATION-CATALOG.md`.

## 2. Relación con DOMAIN-MAP y DOC-05

| Artefacto | Rol |
|---|---|
| `DOMAIN-MAP.md` | Conceptos del dominio, invariantes de participación, núcleo MVP. |
| DOC-05 | Vocabulario de información; **no** fija BC (DOC-05 §14). |
| CONTEXT-MAP | Límites candidatos, clasificación de madurez y relaciones. |

## 3. Criterios para identificar límites

**Criterio adoptado (MVP).** Los contextos son **límites semánticos**, no Android, backend ni backoffice.

**Señales de corte válidas:** lenguaje ubicuo distinto; ciclo de vida distinto; invariantes propias; privacidad; origen del cambio (editorial vs persona usuaria).

**Señales que no bastan:** existencia de una app; un módulo DOC-06 §7.3; un tipo de recurso técnico (audio, vídeo); cuenta o preferencia sin reglas de dominio diferenciadas.

## 4. Leyenda de certeza

| Etiqueta | Significado |
|---|---|
| **Confirmado** | Regla o hecho anclado en documentación de producto/arquitectura existente. |
| **Criterio adoptado (MVP)** | Decisión de esta revisión v0.2 para el modelado del MVP. |
| **Hipótesis pendiente de validación** | Corte o relación candidata; **no** BC consolidado. |
| **Fuera del alcance inicial (MVP)** | Análisis conservado; no forma parte del núcleo de contextos del MVP. |

No etiquetar como **Confirmado** una **separación de contexto** que siga siendo hipótesis.

---

## 5. Clasificación de contextos (v0.2)

### 5.1. Tabla maestra

| ID | Nombre | Clasificación v0.2 | Rol |
|---|---|---|---|
| **BC-1** | Recorrido y catálogo | **Núcleo MVP** — contexto candidato prioritario | Estructura: programas, chakras, jornadas, orden, etapas, niveles **disponibles** |
| **BC-2** | Contenido pedagógico | **Núcleo MVP** — contexto candidato prioritario | Cuerpo pedagógico: enseñanzas, prácticas, retos propuestos, afirmaciones, reflexiones guiadas, medios **como parte del contenido** |
| **BC-4** | Participación y progreso | **Núcleo MVP** — contexto candidato prioritario | Acciones y estados; nivel **seleccionado**; invariantes §6.3 |
| **BC-5** | Diario y reflexión | **Núcleo MVP** — contexto candidato prioritario | Texto personal; privacidad |
| **BC-3** | Publicación editorial | **Hipótesis de separación** — no BC consolidado ni prioritario MVP | Edición, revisión, publicación; **puede** ser ciclo de vida dentro de BC-2 |
| **BC-6** | Multimedia | **Capacidad transversal** — subordinada a BC-2 | No BC independiente por existir audio/vídeo/imagen |
| **BC-7** | Identidad y preferencias | **Fuera del alcance inicial (MVP)** | No BC consolidado; futura incorporación según producto/planificación |

Los cuatro del núcleo son **límites de trabajo preferentes**, no contextos **definitivamente** validados.

### 5.2. BC-1 y BC-2 — Recorrido y contenido

**Criterio adoptado (MVP).** Mantener **separados** como hipótesis de modelado:

| | BC-1 Recorrido | BC-2 Contenido pedagógico |
|---|---|---|
| **Define** | Estructura del recorrido: programas, chakras, **jornadas**, orden, etapas, **disponibilidad de niveles** | Qué se enseña y qué experiencias se **proponen** en una jornada |
| **Jornada** | Unidad del recorrido; identidad y posición | Referencia el contenido asociado a esa jornada |
| **No confundir** | Identidad/estructura de la jornada | Cuerpo editorial mostrado al usuario |

**Hipótesis pendiente de validación.** Fusión BC-1 + BC-2 en un solo contexto «itinerario y contenido editorial» — **no adoptada** en v0.2.

### 5.3. BC-3 — Publicación editorial (hipótesis)

Se **mantiene** el análisis de responsabilidades (§6), pero **no** como Bounded Context confirmado ni prioritario del MVP.

- El backoffice necesita crear, editar, revisar y publicar; eso **no implica** automáticamente un BC independiente.
- Un contexto separado solo se justificará si emergen **reglas, invariantes, lenguaje o ciclo de vida** claramente diferenciados del contenido pedagógico.
- **Criterio adoptado (MVP):** el ciclo de edición/publicación **puede** formar parte del contexto de contenido pedagógico (BC-2) hasta demostrar lo contrario.

### 5.4. BC-6 — Multimedia (capacidad transversal)

**Criterio adoptado (MVP).** Reclasificar como **capacidad transversal** inicialmente **subordinada a BC-2**.

- Los medios se asocian a enseñanzas, prácticas y demás bloques.
- **No** crear BC por el mero hecho de existir imágenes, audio o vídeo.
- **Hipótesis pendiente de validación:** separación futura si aparecen reglas de negocio y ciclo de vida propios (reutilización global, derechos, distribución editorial compleja).

### 5.5. BC-7 — Identidad y preferencias (fuera del núcleo MVP)

Se conserva el análisis (§6). **Fuera del alcance inicial** del dominio que esta revisión fija para el MVP: **no** tratarlo como BC consolidado.

Esto **no** afirma que identidad nunca requiera un contexto propio; depende de decisiones de producto y planificación posteriores. **No** introducir relaciones obligatorias con BC-7 en el mapa del MVP inicial (§7).

---

## 6. Responsabilidades por elemento

### BC-1 — Recorrido y catálogo pedagógico

| | |
|---|---|
| **Clasificación** | Núcleo MVP — candidato prioritario |
| **Responsabilidad** | Catálogo de siete programas, orden lineal, **jornadas** (21/programa), chakra, etapas si se confirman, **niveles disponibles** en el programa |
| **Confirmado** | Siete programas, 21 días/jornadas, orden (DOC-03, DOC-05) |
| **Hipótesis pendiente** | Etapas globales; reglas de acceso (PEND-DATA-001) alineadas con no coerción |

**Lenguaje ubicuo:** programa, catálogo, jornada, día, orden, etapa, chakra, nivel disponible.

**No incluye:** cuerpo de enseñanzas; estados personales de completado; texto del diario.

---

### BC-2 — Contenido pedagógico

| | |
|---|---|
| **Clasificación** | Núcleo MVP — candidato prioritario |
| **Responsabilidad** | Contenido asociado a cada jornada: enseñanzas, prácticas, **retos como propuesta editorial**, afirmaciones, reflexiones **guiadas** en el flujo, variantes por nivel, **referencias a medios** (capacidad BC-6 absorbida aquí en el MVP) |
| **Confirmado** | Cuatro niveles; contenido según nivel elegido (DOC-02, DOC-04) |
| **Hipótesis pendiente** | Tipos de bloque; posible absorción del ciclo de publicación (BC-3) |

**Lenguaje ubicuo:** contenido pedagógico, bloque, enseñanza, práctica, lección, reto propuesto.

**No incluye:** «reto completado» (BC-4); texto libre del diario (BC-5).

---

### BC-3 — Publicación editorial (hipótesis de separación)

| | |
|---|---|
| **Clasificación** | Hipótesis de separación — **no** BC consolidado |
| **Responsabilidad (si se separara)** | Borrador, revisión, publicación, versionado, importación |
| **Criterio adoptado (MVP)** | Mientras no se demuestre límite propio, tratar como **capacidad/proceso** posiblemente dentro de BC-2 |
| **Hipótesis pendiente** | PEND-DATA-010 (versionado vs progreso) |

**Nota:** La existencia de backoffice **no** define este BC.

---

### BC-4 — Participación y progreso personal

| | |
|---|---|
| **Clasificación** | Núcleo MVP — candidato prioritario |
| **Responsabilidad** | Registrar y consultar participación: referencias a programa/jornada, **nivel seleccionado** por programa, estados de reto, reproducción de práctica/meditación, finalización de jornada, etc. |
| **Confirmado** | Progreso ≠ evolución espiritual; estados paralelos (DOC-04 §9) |

#### 6.3.1. Invariantes de dominio (criterios adoptados MVP)

1. La persona usuaria es responsable de su **propio recorrido y ritmo**.
2. **Completar una jornada no desbloquea obligatoriamente** la jornada siguiente.
3. **Retos, meditaciones, prácticas y reflexiones (en flujo) no son requisitos** para avanzar ni para considerar una jornada completada.
4. El sistema **registra acciones y estados**; **no evalúa ni certifica** evolución espiritual ni nivel de conciencia.
5. Estados de **audio, reto, reflexión de lección, finalización de jornada** son **independientes**; no colapsar en un único indicador.
6. **Selección de nivel** por programa; vigente hasta cambio voluntario.
7. **Cambiar de nivel no elimina** historial ni reinicia progreso.
8. La persona puede **empezar, completar, repetir y revisar** jornadas libremente.

**Distinción con BC-1:** nivel **disponible** (estructura) vs nivel **seleccionado** (participación).

**No incluye:** cuerpo editorial; contenido del diario (BC-5). **No** introducir desbloqueos coercitivos, certificaciones ni puntuaciones.

---

### BC-5 — Diario y reflexión personal

| | |
|---|---|
| **Clasificación** | Núcleo MVP — candidato prioritario |
| **Responsabilidad** | Reflexiones **escritas** del Diario de Conciencia; privacidad y ciclo de vida del texto |
| **Confirmado** | Separación conceptual de progreso y retos (DOC-04, DOC-05, DOC-06 §4.6) |

**Criterio adoptado (MVP):**

- Contenido **personal** de la persona usuaria.
- Puede **vincularse** a una jornada; el vínculo no transfiere ownership al progreso.
- **Reflexión existente ≠ jornada completada**; **jornada completada ≠ reflexión existente**.
- El diario **no** es mecanismo de evaluación ni de certificación.

**Hipótesis pendiente:** edición, borrado, múltiples entradas (PEND-DATA-008).

**Relación con BC-4:** contextos **separados**; referencias por identificadores de jornada permitidas; **Separate Ways** en responsabilidades (no fusionar).

---

### BC-6 — Multimedia (capacidad transversal)

| | |
|---|---|
| **Clasificación** | Capacidad transversal — subordinada a BC-2 en el MVP |
| **Responsabilidad** | Referencias y metadatos de medios en el contenido |
| **Confirmado** | Tipos audio/vídeo/imagen (DOC-05 §7) |
| **Hipótesis pendiente** | BC independiente solo si emerge ciclo de vida/reglas propias |

---

### BC-7 — Identidad y preferencias

| | |
|---|---|
| **Clasificación** | Fuera del alcance inicial (MVP) |
| **Responsabilidad (futura)** | Cuenta, titular, preferencias |
| **Nota** | No consolidado; no relaciones obligatorias en diagrama MVP §7 |

---

## 7. Relaciones entre contextos

### 7.1. Diagrama MVP (v0.2)

```mermaid
flowchart TB
  subgraph nucleo [Núcleo MVP - contextos candidatos]
    BC1[BC-1 Recorrido]
    subgraph bc2scope [BC-2 Contenido pedagógico]
      BC2[Contenido y bloques]
      MED[BC-6 Multimedia - capacidad interna]
    end
    BC4[BC-4 Participación]
    BC5[BC-5 Diario]
  end

  BC1 <-->|colaboración estructura-contenido| bc2scope
  BC1 -.->|IDs de jornada| BC4
  BC1 -.->|vínculo opcional a jornada| BC5

  BC3[BC-3 Publicación - hipótesis]
  BC3 -.->|posible; no consolidado| bc2scope

  subgraph fueraMvp [Fuera del núcleo MVP inicial]
    BC7[BC-7 Identidad y preferencias]
  end
```

**Lectura del diagrama.**

- Línea punteada: relación **pendiente** o **no obligatoria** en el MVP.
- **BC-6** aparece **dentro** del ámbito de BC-2 como capacidad transversal, no como arista de un contexto consigo mismo.
- **BC-4 y BC-5** no están unidos entre sí: responsabilidades **independientes** (§6). Cualquier correlación pasa por **referencias** a jornada (BC-1), no por integración ni evaluación cruzada — véase §7.2.
- **BC-7** en subgrafo aparte: sin relación obligatoria con el núcleo.

### 7.2. Tabla de relaciones

| De | A | Naturaleza v0.2 | Notas |
|---|---|---|---|
| BC-1 | BC-2 | **Colaboración** (estructura ↔ contenido) | Jornada referencia contenido; **no** fusionados en esta revisión |
| BC-1 | BC-4 | **Referencia** (IDs de recorrido) | Participación apunta a programa/jornada; patrón DDD **pendiente** de detalle |
| BC-5 | BC-4 | **Separación** | Responsabilidades distintas; correlación opcional; no evaluación |
| BC-5 | BC-1 | **Referencia contextual** opcional | Vínculo a jornada sin implicar completado |
| BC-3 | BC-2 | **Hipótesis** | Publicación podría ser fase de BC-2 |
| BC-6 | BC-2 | **Subordinación** | Capacidad transversal; no arista a contexto BC-6 separado en MVP |
| BC-7 | Núcleo | **Sin relación obligatoria** en MVP | Fuera del alcance inicial |

**No** afirmar patrones Customer/Supplier, ACL u OHS donde la integración **no** esté suficientemente definida.

### 7.3. Adaptadores (no contextos)

Android, API y backoffice **implementan o exponen** capacidades de uno o más elementos del núcleo; backoffice puede operar capacidad de publicación **sin** crear BC-3 por defecto.

---

## 8. Traducciones entre modelos (ilustrativo)

### 8.1. Jornada 12 — Muladhara

| Vista | Énfasis |
|---|---|
| BC-1 | `programId`, índice de jornada, orden, etapa, niveles disponibles |
| BC-2 | Bloques pedagógicos por nivel, retos **propuestos**, medios embebidos |
| BC-4 | Nivel seleccionado, estados de audio/reto/cierre |
| BC-5 | Texto de reflexión opcional vinculado |
| Backoffice | Interfaz de edición (capacidad; no implica BC-3) |

### 8.2. Nivel

| Elemento | Ubicación conceptual |
|---|---|
| Niveles **disponibles** en el programa | BC-1 |
| Matriz contenido × nivel | BC-2 |
| Nivel **seleccionado** | BC-4 |

---

## 9. Correspondencia DOC-06 §7.3 (referencia, no 1:1)

| Módulo lógico DOC-06 | v0.2 |
|---|---|
| Programas y recorrido | BC-1 candidato |
| Contenido pedagógico | BC-2 candidato (+ medios transversales) |
| Niveles | Disponibles BC-1; definición en contenido BC-2; selección BC-4 |
| Progreso | BC-4 |
| Diario | BC-5 |
| Multimedia | Capacidad en BC-2 (BC-6 no separado) |
| Preferencias / identidad | Fuera del núcleo MVP (BC-7) |

**Confirmado (DOC-06).** Los módulos lógicos **no** son BC ni módulos NestJS obligatorios.

---

## 10. Decisiones adoptadas en la revisión v0.2

| # | Decisión |
|---|---|
| D-1 | Núcleo MVP candidato: BC-1, BC-2, BC-4, BC-5 (no consolidados definitivamente) |
| D-2 | BC-1 y BC-2 separados; fusión BC-1/BC-2 pendiente |
| D-3 | BC-3: hipótesis de separación; posible absorción en BC-2 |
| D-4 | BC-6: capacidad transversal subordinada a BC-2 |
| D-5 | BC-7: fuera del núcleo del dominio MVP inicial |
| D-6 | Invariantes de autonomía en BC-4 (§6.3.1) |
| D-7 | BC-5 independiente de BC-4; diario no evaluativo |
| D-8 | Sin relaciones obligatorias con BC-7 en el MVP |

---

## 11. Cuestiones abiertas

1. Validación final de límites **BC-1 / BC-2**.
2. Justificación o **absorción definitiva** de publicación (BC-3) en BC-2.
3. Evolución futura de **multimedia** (BC-6).
4. Incorporación futura de **identidad y preferencias** (BC-7).
5. Validación de lenguaje y reglas con **contenido pedagógico completo** (7 programas).
6. Detalle de patrones de integración entre BC (cuando existan contratos).
7. Reto/audio: definición en BC-2 vs estado solo en BC-4 — **pendiente**.
8. Backend/sync (GLOBAL-PLAN vs DOC-06) — fuera del cierre de este mapa.

---

## 12. Contradicciones entre fuentes (registro)

| # | Descripción |
|---|---|
| C-1 | GLOBAL-PLAN (API contenido) vs DOC-06 (escenario sin backend) |
| C-2 | Cuenta: GLOBAL-PLAN vs DOC-05 — BC-7 fuera del núcleo MVP |
| C-3 | «Sin desbloqueos» (DOC-06) vs PEND-DATA-001 — resolver en producto sin coerción en dominio |

---

## 13. Información faltante para APPLICATION-CATALOG

Documento iniciado: [`APPLICATION-CATALOG.md`](../02-architecture/APPLICATION-CATALOG.md). Sigue pendiente de cierre:

- Fuente de verdad por BC/capacidad en el MVP (servidor vs local).
- Contratos versionados.
- BC-7 y sincronización cuando correspondan etapas posteriores.

---

## 14. Fuentes y referencias

- `docs/01-domain/DOMAIN-MAP.md`
- `docs/01-domain/DOC-05-modelo-de-informacion.md`
- `docs/00-product-definition/DOC-04-modelo-funcional.md`
- `docs/02-architecture/DOC-06-arquitectura-tecnica-v0.1.md`
- `docs/planning/GLOBAL-PLAN.md` §1
- `docs/00-product-definition/DOC-07-experiencia-e-interaccion.md`

---

## 15. Historial de cambios

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-12 | Primera propuesta de siete BC candidatos con igual etiqueta de madurez. |
| 0.2 | 2026-12-12 | Primera revisión arquitectónica: clasificación MVP (núcleo BC-1/2/4/5), BC-3 hipótesis, BC-6 transversal, BC-7 fuera de alcance inicial; invariantes BC-4; diagrama y relaciones alineados; decisiones D-1…D-8. |
| 0.2 (ed.) | 2026-12-12 | Post-validación: diagrama §7.1 (BC-6 interno a BC-2; BC-4/BC-5 sin arista directa; BC-7 en subgrafo aparte). Sin cambio de clasificación. |