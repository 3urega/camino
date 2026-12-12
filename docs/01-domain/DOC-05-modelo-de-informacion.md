# DOC-05 — Modelo de información

**Proyecto:** Camino de Conciencia\
**Tipo:** Documento estructural --- modelo conceptual de información\
**Estado:** Borrador para revisión\
**Versión:** 0.2\
**Fecha:** 11 de diciembre de 2026

------------------------------------------------------------------------

## 1. Propósito

Este documento identifica la información que Camino de Conciencia
necesita organizar, conservar y relacionar para ofrecer sus capacidades
funcionales.

Define un **modelo conceptual de información**: los principales
conceptos del dominio, sus responsabilidades, sus relaciones y las
cuestiones que todavía deben decidirse.

No define tablas de base de datos, entidades ORM, esquemas Prisma, tipos
de API ni mecanismos de persistencia. Esas decisiones pertenecen al
diseño técnico posterior.

## 2. Relación con otros documentos

| Documento | Responsabilidad |
|---|---|
| DOC-01 — Visión y alcance | Define el producto, sus objetivos, principios y límites. |
| DOC-02 — Modelo pedagógico y editorial | Define la estructura editorial y pedagógica común. |
| DOC-03 — Catálogo y definición de programas | Presenta los siete programas, su orden, correspondencia y estructura general. |
| DOC-03.1 a DOC-03.7 — Programas | Contienen el detalle pedagógico y editorial específico de cada programa. |
| DOC-04 — Modelo funcional | Describe las capacidades y el comportamiento de la aplicación. |
| **DOC-05 — Modelo de información** | **Identifica la información que esas capacidades necesitan gestionar y sus relaciones.** |
| DOC-06 — Arquitectura técnica | Definirá cómo se implementará técnicamente la solución. |
| DOC-07 — Experiencia e interacción | Experiencia de uso e interacción (`../00-product-definition/DOC-07-experiencia-e-interaccion.md`). |

DOC-05 debe derivarse de las necesidades descritas en DOC-01 y DOC-04,
respetar el modelo editorial de DOC-02, utilizar DOC-03 como catálogo
general y consultar los documentos específicos DOC-03.1 a DOC-03.7 para
los detalles de cada programa. DOC-03.1 (Muladhara) es el primer caso
documentado, pero no representa por completo a los otros seis.

## 3. Criterios y límites del modelo

### 3.1. Nivel conceptual

Los conceptos descritos aquí representan información relevante para el
producto. No implican que cada concepto deba convertirse en una tabla,
clase o servicio independiente.

Las relaciones se expresan de forma conceptual. Su cardinalidad y
obligatoriedad se consideran definitivas únicamente cuando están
respaldadas por decisiones conocidas.

### 3.2. Estados de definición

-   **Confirmado:** respaldado por la definición actual del producto.
-   **Provisional:** útil para organizar el modelo, pero sujeto a una
    decisión pendiente.
-   **Pendiente:** no hay información suficiente para fijar su
    estructura o comportamiento.
-   **Opcional:** solo será necesario si se confirma la capacidad
    funcional correspondiente.

### 3.3. Separación de información

El modelo distingue tres grandes grupos:

1.  **Contenido editorial:** materiales creados y mantenidos para los
    programas.
2.  **Estructura del recorrido:** organización y orden en que se
    presenta ese contenido.
3.  **Información de uso:** progreso, preferencias y aportaciones
    personales de cada usuario.

Esta separación permite que el contenido editorial no se confunda con el
progreso individual de quien utiliza la aplicación.

## 4. Vista general del modelo

El modelo conceptual se organiza en torno a estos grupos:

-   **Recorrido:** Catálogo de programas, Programa y Día (unidad de recorrido).
-   **Contenido:** Contenido pedagógico, Nivel, Bloque de contenido
    y Actividad.
-   **Recursos:** Recurso multimedia.
-   **Uso personal:** Usuario, Progreso y Reflexión.
-   **Configuración:** Preferencias, si se confirma su alcance.

La siguiente representación es orientativa. No establece todavía un
esquema físico ni todas las relaciones definitivas.

``` mermaid
flowchart TD
    Programa --> Unidad[Unidad de recorrido]
    Unidad --> Contenido[Contenido pedagógico]
    Contenido --> Nivel
    Contenido --> Bloque[Bloques de contenido]
    Bloque --> Actividad
    Bloque --> Recurso[Recursos multimedia]

    Usuario --> Progreso
    Progreso --> Programa
    Progreso --> Unidad

    Usuario --> Reflexion[Reflexiones personales]
    Reflexion -. asociación por definir .-> Unidad
    Usuario --> Preferencias
```

## 5. Conceptos del recorrido

### 5.1. Programa

Representa cada uno de los siete programas que componen el recorrido de
Camino de Conciencia. El catálogo común que los enumera y ordena se
documenta en DOC-03; la definición detallada de cada programa reside
en su documento específico DOC-03.1 a DOC-03.7.

Información conceptual:

-   Identificador estable.
-   Nombre.
-   Orden dentro del recorrido.
-   Descripción o presentación.
-   Referencia simbólica al chakra correspondiente.
-   Estado de publicación o disponibilidad, si se necesita gestionar
    editorialmente.

**Estado:** confirmado que existen siete programas y que el recorrido
entre ellos es lineal.

**Pendiente:** definir los metadatos editoriales definitivos, los
estados de publicación y las reglas exactas de acceso y desbloqueo.

El orden del programa forma parte de la estructura del recorrido. No
debe confundirse con el progreso individual de un usuario.

### 5.2. Unidad de recorrido

Representa una unidad organizativa dentro de un programa que la persona
usuaria puede consultar y realizar.

En el modelo actual, la unidad ordinaria de recorrido dentro de cada
programa es el **día**. Cada programa se organiza en 21 días. El término
«Unidad de recorrido» puede mantenerse como abstracción conceptual, pero
no deja abierta la cantidad ni la naturaleza de las unidades ordinarias.

Información conceptual:

-   Identificador estable.
-   Programa al que pertenece.
-   Orden dentro del programa.
-   Título.
-   Descripción u objetivo, si corresponde.
-   Estado editorial o disponibilidad.
-   Referencia a la etapa pedagógica, si se confirma que existen etapas.

**Estado:** confirmada como unidad diaria: cada programa contiene 21 días.

Información conceptual: identificador estable, programa al que pertenece,
orden (1–21), título, contenido pedagógico asociado y referencia a la
etapa cuando esté definida.

Quedan pendientes las reglas de acceso, los criterios de finalización y
si se permitirá repetir o revisar días. No se establece que deba
completarse exactamente un día por día natural, ni se define una racha o
penalización por interrupción. La denominación «prueba» no sustituye a
«día» en el modelo confirmado.

### 5.3. Etapa pedagógica

Representaría una agrupación de unidades dentro de un programa con una
finalidad o fase pedagógica común.

**Estado:** provisional. En el material disponible aparece, por ejemplo,
la denominación «Etapa 2 --- Comprender y transformar» en el contenido
de Muladhara, pero la distribución general de etapas no está cerrada.

No debe asumirse que todos los programas tienen el mismo número de
etapas ni que las etapas son necesarias para el funcionamiento del MVP.

## 6. Conceptos del contenido editorial

### 6.1. Contenido pedagógico

Representa el material que desarrolla una unidad del recorrido.

Puede incluir explicaciones, enseñanzas, ejercicios, reflexiones,
afirmaciones, instrucciones para prácticas y otros elementos definidos
por el modelo pedagógico.

Información conceptual:

-   Identificador estable.
-   Unidad de recorrido a la que corresponde.
-   Título o encabezado.
-   Introducción o contexto, si existe.
-   Elementos de contenido que lo componen.
-   Nivel o criterio de adaptación, cuando corresponda.
-   Estado editorial y versión, si se confirma la necesidad de gestionar
    publicaciones.

**Estado:** capacidad de presentar contenido pedagógico confirmada a
nivel de producto. La estructura editorial detallada se rige por DOC-02
y continúa pendiente de validación en los aspectos que allí figuran como
propuesta.

### 6.2. Nivel de profundidad

Representa uno de los cuatro niveles de profundidad contemplados en
la documentación. En la interfaz y en DOC-02 se denominan niveles:

-   Principiante.
-   Medio.
-   Avanzado.
-   Experto.

Información conceptual:

-   Identificador o código.
-   Nombre: Principiante, Medio, Avanzado o Experto.
-   Descripción de su propósito y profundidad.
-   Orden dentro de la escala de niveles.

**Estado:** confirmados los cuatro niveles y su función de adaptar la
profundidad de las prácticas. La persona selecciona un nivel al comenzar
un programa; la selección se mantiene durante ese programa y solo cambia
si la persona lo modifica voluntariamente. La aplicación presenta
únicamente el contenido correspondiente al nivel elegido.

El nivel seleccionado debe quedar asociado al progreso de la persona
en ese programa. No se ha decidido todavía si se conserva al pasar al
programa siguiente ni qué ocurre con actividades y progreso ya
registrados cuando se cambia de nivel.

No es necesario asumir cuatro copias completas e independientes de
toda la lección: el contenido común puede coexistir conceptualmente con
prácticas o instrucciones específicas por nivel. La estructura editorial
exacta se rige por DOC-02 y los documentos de cada programa.

### 6.3. Bloque de contenido

Representa una parte diferenciable del contenido pedagógico.

Podría utilizarse para organizar elementos como:

-   Enseñanza o explicación.
-   Cita o referencia.
-   Ejercicio.
-   Reflexión.
-   Afirmación.
-   Instrucciones de una práctica.
-   Recurso multimedia asociado.

La lista es orientativa y no constituye un catálogo cerrado.

Información conceptual:

-   Identificador.
-   Contenido pedagógico al que pertenece.
-   Tipo de bloque, cuando se defina.
-   Orden de presentación.
-   Texto o datos propios del bloque.
-   Referencias a recursos asociados.

**Estado:** concepto propuesto para representar la composición de una
unidad sin imponer todavía una estructura editorial rígida.

La estructura concreta deberá validarse con DOC-02 y con el contenido
real de Muladhara. No se debe convertir automáticamente cada elemento
editorial en una entidad independiente.

### 6.4. Actividad

Representa una acción que se propone realizar a la persona usuaria como
parte del contenido.

Ejemplos posibles: ejercicio de observación, práctica contemplativa,
escritura reflexiva o actividad cotidiana.

Información conceptual:

-   Identificador.
-   Contenido o bloque al que pertenece.
-   Tipo de actividad, si se establece una clasificación.
-   Instrucciones.
-   Orden.
-   Criterios de realización, si existen.

**Estado:** concepto provisional. El contenido de Muladhara contiene
ejercicios y prácticas, pero queda pendiente decidir qué actividades
tienen seguimiento individual y cuáles son simplemente instrucciones
editoriales.

No se presupone que todas las actividades deban completarse para
avanzar.

## 7. Recursos multimedia

### 7.1. Recurso multimedia

Representa un archivo o recurso audiovisual asociado al contenido.

Tipos contemplados:

-   Audio.
-   Vídeo.
-   Imagen.

Información conceptual:

-   Identificador estable.
-   Tipo de recurso.
-   Título o descripción.
-   Referencia al archivo o ubicación del recurso.
-   Metadatos necesarios para su presentación o reproducción.
-   Contenido o bloque al que está asociado.
-   Estado de disponibilidad o publicación.

**Estado:** necesidad de gestionar recursos multimedia contemplada en el
producto. El catálogo definitivo de metadatos y los formatos están
pendientes.

### 7.2. Relación con el contenido

Un contenido o bloque puede hacer referencia a uno o varios recursos
multimedia. Un recurso podría reutilizarse en más de un lugar si el
modelo editorial lo permite.

La cardinalidad y las reglas de reutilización quedan pendientes.

No se define aquí alojamiento, CDN, descarga, streaming, compresión ni
almacenamiento físico. Son decisiones técnicas posteriores y deben
respetar la restricción de costes del proyecto.

## 8. Información asociada a la persona usuaria

### 8.1. Usuario

Representa a la persona que utiliza la aplicación y a quien se asocian
los datos personales de uso.

Información conceptual potencial:

-   Identificador.
-   Datos mínimos de perfil, si se requieren.
-   Preferencias.
-   Referencias a su progreso.
-   Referencias a sus reflexiones.

**Estado:** el concepto es necesario para organizar la información
personal, pero está pendiente decidir si la aplicación exige cuenta,
permite uso anónimo o comienza con almacenamiento local.

No se define información identificativa concreta ni un sistema de
autenticación.

### 8.2. Progreso

Representa el estado del recorrido de una persona usuaria.

Información conceptual potencial:

-   Usuario al que corresponde.
-   Programa y unidad a los que hace referencia.
-   Estado de realización.
-   Fecha de inicio, si se necesita.
-   Fecha de finalización, si se necesita.
-   Información adicional necesaria para reanudar el recorrido.

**Estado:** el seguimiento del progreso está confirmado en DOC-01 y
DOC-04. Se reconoce, como mínimo, progreso asociado a programa y día,
además del nivel seleccionado para cada programa. La estructura exacta,
los estados definitivos y las reglas de cálculo siguen pendientes.

DOC-04 establece que el estado de una reflexión, un reto, la reproducción
de una meditación y la finalización de un día son independientes. El
modelo de información debe poder conservar esas diferencias; no debe
reducirlas a un único indicador de progreso.

El progreso debe representar acciones realizadas dentro de la
aplicación. No debe interpretarse como una medición objetiva de la
evolución espiritual o personal.

### 8.3. Reflexión

Representa una aportación personal escrita por la persona usuaria
durante su recorrido.

Información conceptual potencial:

-   Identificador.
-   Usuario al que pertenece.
-   Texto o contenido de la reflexión.
-   Fecha de creación y, si procede, de modificación.
-   Referencia al programa, unidad o actividad que la originó.

**Estado:** el Diario de Conciencia y el guardado y consulta de
reflexiones están contemplados en DOC-02 y DOC-04. La reflexión constituye
información personal diferenciada del progreso y de la realización de
retos. Su asociación exacta con programa, día o actividad y las operaciones
permitidas siguen pendientes.

Queda por decidir si las reflexiones pueden ser independientes de una
unidad, si se permite editar o eliminar, y si existe una vista de diario
global.

### 8.4. Preferencias

Representa las opciones de configuración elegidas por la persona
usuaria.

Podría incluir preferencias de reproducción, notificaciones,
accesibilidad u otras opciones que se definan.

**Estado:** pendiente de alcance. No se propone un catálogo de
preferencias hasta que se decida qué opciones tendrá realmente la
aplicación.

## 9. Relaciones conceptuales

La tabla resume las relaciones que se desprenden del modelo. Las
relaciones marcadas como provisionales deben validarse antes de
convertirlas en restricciones de implementación.

| Concepto A | Relación | Concepto B | Estado |
|---|---|---|---|
| Catálogo de programas | Enumera y ordena | Programa | Confirmado conceptualmente |
| Programa | Se organiza en | 21 días | Confirmado |
| Programa | Puede agrupar unidades mediante | Etapa pedagógica | Provisional |
| Día | Contiene o referencia | Contenido pedagógico | Necesaria a nivel conceptual |
| Contenido pedagógico | Presenta adaptación para | Nivel | Confirmado; detalle editorial según DOC-02 y DOC-03.x |
| Contenido pedagógico | Puede componerse de | Bloques de contenido | Propuesta |
| Bloque de contenido | Puede representar | Actividad | Propuesta |
| Bloque de contenido | Puede referenciar | Recurso multimedia | Contemplada |
| Usuario | Tiene asociado | Progreso | Necesaria si se persiste progreso individual |
| Progreso | Hace referencia a | Programa y Día | Necesaria a nivel conceptual |
| Progreso de programa | Conserva la selección de | Nivel | Confirmado |
| Usuario | Puede crear | Reflexión | Contemplada |
| Reflexión | Puede vincularse a | Programa, Día o Actividad | Asociación pendiente |
| Usuario | Puede configurar | Preferencias | Pendiente de alcance |

## 10. Separación entre contenido y datos de uso

El modelo debe mantener separadas dos categorías:

### 10.1. Información editorial

Describe qué ofrece la aplicación:

-   Programas y su orden.
-   Unidades y etapas.
-   Contenidos pedagógicos.
-   Niveles y adaptaciones.
-   Actividades.
-   Recursos multimedia.

Esta información se mantiene como parte del contenido del producto y no
pertenece al progreso individual de una persona usuaria.

### 10.2. Información personal de uso

Describe cómo utiliza la aplicación una persona:

-   Progreso y estado del recorrido.
-   Reflexiones personales.
-   Preferencias.
-   Datos mínimos de perfil, si se requieren.

Esta información pertenece a la persona usuaria y debe tratarse de
acuerdo con los principios de privacidad establecidos en DOC-01.

La separación debe permitir actualizar el contenido editorial sin
confundir esos cambios con el historial personal de uso. Las reglas de
compatibilidad entre versiones de contenido y progreso quedan
pendientes.

## 11. Identificación y versionado conceptual

Los conceptos que deban referenciarse de forma estable necesitarán
identificadores que no dependan del título visible ni del orden de
presentación.

La documentación de Muladhara ya utiliza identificadores propios para
sus unidades, como `MUL-Dnn`. Este patrón puede servir como referencia,
pero no se establece aquí una convención global definitiva.

Queda pendiente decidir:

-   Convención de identificadores para los siete programas.
-   Identificación estable de unidades, bloques y recursos.
-   Necesidad de versionar contenidos editoriales.
-   Qué ocurre con el progreso si se modifica una unidad ya iniciada o
    completada.
-   Si se conserva acceso a versiones anteriores del contenido.

Este apartado no prescribe UUID, claves numéricas ni ningún mecanismo de
base de datos.

## 12. Cuestiones pendientes

| ID | Cuestión | Impacto |
|---|---|---|
| PEND-DATA-001 | ¿Qué reglas de acceso, revisión y finalización se aplican a cada uno de los 21 días? | Programa y progreso |
| PEND-DATA-002 | ¿Las etapas pedagógicas existen en todos los programas y cómo se estructuran? | Organización del contenido |
| PEND-DATA-003 | ¿Qué elementos editoriales forman una unidad y cuáles requieren seguimiento individual? | Bloques y actividades |
| PEND-DATA-004 | ¿Qué ocurre con el progreso y las actividades registradas cuando la persona cambia voluntariamente el nivel? | Progreso y selección de nivel |
| PEND-DATA-005 | ¿Qué datos mínimos necesita cada recurso multimedia? | Recursos |
| PEND-DATA-006 | ¿Se requiere cuenta desde la primera versión o se admite uso anónimo/local? | Usuario y persistencia |
| PEND-DATA-007 | ¿Qué estados y reglas representan el progreso de programas, días, retos y reproducción? | Progreso |
| PEND-DATA-008 | ¿Cómo se asocian las reflexiones al recorrido y qué operaciones permite el diario? | Reflexiones |
| PEND-DATA-009 | ¿Qué preferencias ofrece realmente la aplicación? | Preferencias |
| PEND-DATA-010 | ¿Se necesita versionado editorial y cómo afecta a los progresos existentes? | Contenido y progreso |
| PEND-DATA-011 | ¿Qué reglas de privacidad, conservación y eliminación se aplican a reflexiones y datos personales? | Información personal |
| PEND-DATA-012 | ¿El nivel elegido se conserva entre programas o se selecciona de nuevo al comenzar cada uno? | Preferencias y recorrido |

## 13. Criterios para considerar DOC-05 revisado

El documento podrá considerarse revisado cuando:

-   Los conceptos principales de información estén identificados.
-   Se distinga claramente contenido editorial de información personal
    de uso.
-   Las relaciones conceptuales estén descritas sin anticipar decisiones
    técnicas.
-   Las cuestiones pendientes estén identificadas y sean trazables.
-   El modelo no contradiga DOC-01, DOC-02, DOC-03, DOC-03.1 a DOC-03.7 ni DOC-04.
-   Se hayan resuelto las decisiones que impidan definir el modelo
    conceptual mínimo necesario para el siguiente paso.

## 14. Fuera del alcance de DOC-05

No corresponde a este documento definir:

-   Tablas, columnas, índices o restricciones SQL.
-   Modelos Prisma, entidades ORM o agregados de implementación.
-   Bounded contexts o módulos de arquitectura definitivos.
-   Endpoints, DTO, contratos API o eventos.
-   Estrategia de almacenamiento de archivos.
-   Autenticación, autorización o proveedor de identidad.
-   Migraciones, sincronización o mecanismos offline.

Estos aspectos se definirán en los documentos de dominio y arquitectura
que correspondan, cuando las decisiones funcionales y de información
sean suficientes.

## 15. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-10 | Creación del modelo conceptual inicial. |
| 0.2 | 2026-12-11 | Se adopta DOC-03 como catálogo general y DOC-03.1–DOC-03.7 como documentos específicos de programa. Se confirma Día como unidad ordinaria (21 días por programa), se actualiza el modelo de niveles según DOC-02 y DOC-04, y se separan conceptualmente progreso, reflexión, retos y reproducción. Se eliminan como pendientes las antiguas dudas sobre 21 días frente a 25 pruebas y sobre la existencia de cuatro niveles. |


**Fin de DOC-05 — Modelo de información**
