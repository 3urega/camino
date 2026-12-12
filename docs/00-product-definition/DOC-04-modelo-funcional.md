# DOC-04 — Modelo funcional de la aplicación

**Proyecto:** Camino de Conciencia  
**Tipo:** Documento estructural — definición funcional  
**Estado:** Borrador para revisión  
**Versión:** 0.3  
**Fecha:** 11 de diciembre de 2026

---

## 1. Propósito

Este documento describe el comportamiento funcional de Camino de Conciencia: qué puede hacer una persona usuaria, qué capacidades ofrece la aplicación y cómo responde el sistema ante las acciones principales.

Su objetivo es traducir la definición del producto y el modelo pedagógico a un modelo funcional que sirva de base para el diseño de datos, la arquitectura y la experiencia de usuario.

No define la arquitectura técnica, la estructura visual de pantallas ni la implementación. Tampoco resuelve decisiones de producto o pedagógicas que siguen pendientes.

Esta versión adopta la nueva organización documental del catálogo de programas: DOC-03 será el documento índice del conjunto de siete programas y cada programa tendrá un documento hijo propio (DOC-03.1 a DOC-03.7). El primer programa, Muladhara, corresponde a DOC-03.1. Muladhara sirve como primer caso de referencia, pero no se presupone que todos sus detalles específicos deban aplicarse automáticamente a los otros seis programas.

## 2. Relación con el resto de la documentación

| Documento | Responsabilidad |
|---|---|
| DOC-01 — Visión y alcance | Define el producto, sus objetivos, principios y límites. |
| DOC-02 — Modelo pedagógico y editorial | Define el modelo editorial, las modalidades, la estructura de las lecciones y los criterios pedagógicos. |
| DOC-03 — Catálogo y definición de programas | Presenta el conjunto de siete programas, su orden, correspondencia y estructura general. |
| DOC-03.1 — Programa Muladhara | Contiene el material y los criterios específicos del primer programa. |
| **DOC-04 — Modelo funcional** | **Describe las capacidades y el comportamiento de la aplicación.** |
| DOC-05 — Modelo de información | Definirá los datos y sus relaciones. |
| DOC-06 — Arquitectura técnica | Definirá la solución técnica y sus componentes. |
| DOC-07 — Experiencia e interacción | Define navegación, pantallas, patrones UX y criterios de experiencia (`DOC-07-experiencia-e-interaccion.md`). |

DOC-04 debe ser coherente con DOC-01, DOC-02, DOC-03.1 y los documentos específicos de programa (DOC-03.1 a DOC-03.7). Si estos documentos no permiten determinar un comportamiento, se registrará como pendiente en lugar de inventar una regla.

Cuando una regla se haya deducido del material de Muladhara (DOC-03.1) y todavía no esté confirmada para los siete programas, se indicará expresamente.

## 3. Criterios de lectura

Los estados utilizados son:

- **Confirmado:** respaldado por una decisión o definición existente.
- **Confirmado para Muladhara:** respaldado por el contenido del primer programa; su generalización a los otros programas requiere validación.
- **Propuesto:** planteamiento funcional pendiente de validación.
- **Pendiente:** falta información o una decisión.
- **Fuera de alcance:** no forma parte del alcance considerado actualmente.

La presencia de una capacidad en este documento no implica que esté incluida en el MVP. El alcance de la primera versión deberá concretarse en la planificación del producto.

Se distingue entre:
- **Contenido pedagógico:** lo que el programa propone enseñar o practicar.
- **Acción de la persona usuaria:** lo que la persona hace dentro de la aplicación.
- **Estado funcional:** lo que la aplicación registra como resultado de esa acción.

No deben confundirse estos tres planos. Por ejemplo, escuchar una meditación es una acción; guardar una reflexión es otra; marcar un reto como realizado es otra. Ninguna de ellas debe marcar automáticamente las demás como completadas.

## 4. Visión funcional

Camino de Conciencia permite recorrer una propuesta estructurada de desarrollo personal y autoconocimiento organizada en siete programas asociados simbólicamente a los siete chakras.

Cada programa se estructura en **21 días**. El recorrido entre programas sigue el orden establecido y es lineal en su organización. La existencia de este orden no determina por sí sola las condiciones técnicas o pedagógicas para desbloquear el programa siguiente.

Cada día ofrece una lección o experiencia pedagógica que puede incluir una introducción, enseñanzas, una práctica adaptada al nivel seleccionado, una afirmación, una reflexión personal y un reto de integración cotidiana. La composición concreta puede variar cuando el contenido del día incorpora elementos especiales, como un cierre de programa o un reto extra.

La aplicación presenta el contenido correspondiente al nivel elegido por la persona usuaria, permite realizar las actividades, registrar reflexiones, gestionar la reproducción de las meditaciones y conservar el progreso.

El progreso representa exclusivamente el recorrido y las acciones realizadas dentro de la aplicación. No constituye una medición objetiva de la evolución espiritual, emocional o personal de la persona.

## 5. Actores

### 5.1. Persona usuaria

Es la persona que utiliza la aplicación para recorrer los programas, seleccionar su nivel, consultar los contenidos, realizar las prácticas, registrar reflexiones y retos y revisar su progreso.

### 5.2. Administración de contenidos

La gestión editorial deberá permitir mantener los programas y sus materiales. El alcance y las capacidades concretas de esta función están pendientes de definición.

No se presupone un sistema de roles, permisos o perfiles administrativos concreto, ni se define aquí si la edición de contenidos se realizará desde la propia aplicación o mediante herramientas externas.

## 6. Capacidades funcionales

### 6.1. Programas

**Objetivo:** permitir consultar los programas que componen el recorrido.

Capacidades:

- Mostrar los siete programas en el orden establecido.
- Identificar el programa actual de la persona usuaria.
- Mostrar la identidad y la información general de cada programa.
- Consultar la organización de cada programa en 21 días.
- Acceder al contenido de un programa de acuerdo con las reglas de disponibilidad y progresión que se definan.
- Identificar el estado general del programa: no iniciado, en curso o completado, si se valida este catálogo de estados.

**Estado:** la estructura de siete programas, su orden lineal y la organización prevista de 21 días por programa están confirmados en la documentación de producto y pedagógica. Las condiciones de acceso, desbloqueo y repetición siguen pendientes.

### 6.2. Itinerario y progresión

**Objetivo:** representar el recorrido de la persona usuaria y controlar su avance.

La unidad ordinaria de organización interna de cada programa es el **día**, con 21 días por programa.

Capacidades:

- Mostrar el programa y el día en curso.
- Mostrar los 21 días que componen el programa.
- Identificar los días no iniciados, en curso o completados, cuando se validen los estados definitivos.
- Reflejar el avance dentro de un programa y entre los siete programas.
- Permitir consultar el contenido de un día de acuerdo con las reglas de acceso que se definan.
- Conservar el progreso de los días y programas.

**Estado:** la unidad de 21 días está confirmada. La representación concreta de estados, el acceso a días anteriores o posteriores, las condiciones para completar un día y las reglas de desbloqueo entre programas están pendientes.

No se debe interpretar que una jornada equivale a una única acción. Un día puede contener varias partes pedagógicas y acciones independientes.

Tampoco se establece una obligación de realizar exactamente un día por día natural, ni se define una fecha límite, una racha o una penalización por interrumpir el recorrido.

### 6.3. Niveles de profundidad

**Objetivo:** adaptar la profundidad de las prácticas al nivel elegido por la persona usuaria.

El modelo contempla cuatro niveles:

1. Principiante.
2. Medio.
3. Avanzado.
4. Experto.

Comportamiento confirmado:

- La persona usuaria selecciona un nivel al comenzar un programa.
- La aplicación presenta únicamente las prácticas e instrucciones correspondientes al nivel seleccionado.
- El nivel seleccionado se mantiene durante todo el programa.
- La persona puede cambiar voluntariamente el nivel.
- La selección no debe cambiarse automáticamente por el progreso, la finalización de días o el paso del tiempo.

La estructura pedagógica común de los niveles es progresiva: aumenta la profundidad de la reflexión y la práctica. Las duraciones de referencia son:

| Nivel | Duración de referencia por día | Meditación formal |
|---|---:|---|
| Principiante | 5 minutos | No se incluye como práctica formal en el modelo general. |
| Medio | 10 minutos | Habitualmente 2 minutos. |
| Avanzado | 20 minutos | Habitualmente 5 minutos. |
| Experto | 25–30 minutos | Habitualmente 15–20 minutos. |

Estas duraciones constituyen el patrón general documentado. Si un día concreto define una distribución diferente, debe respetarse su contenido específico y registrarse la excepción en la documentación del programa.

**Estado:** existencia de los cuatro niveles, selección por programa y persistencia de la elección durante ese programa confirmadas. La selección inicial, el cambio voluntario y la presentación de contenido filtrado por nivel están respaldados por el material recibido. Queda pendiente decidir si el nivel se conserva al pasar de un programa al siguiente o si se selecciona de nuevo en cada programa.

También queda pendiente definir qué ocurre con el progreso y con las actividades ya realizadas cuando la persona cambia de nivel. No se debe reiniciar ni recalcular el progreso por inferencia.

### 6.4. Lecciones y contenidos diarios

**Objetivo:** presentar el contenido pedagógico de los 21 días de cada programa.

La estructura habitual de una lección diaria puede incluir:

1. Identificación del programa, día y etapa, cuando esta esté definida.
2. Título, tema y objetivo del día.
3. Introducción.
4. Dos enseñanzas filosóficas o espirituales.
5. Práctica adaptada al nivel seleccionado.
6. Afirmación del día.
7. Reflexión personal o entrada de Diario de Conciencia.
8. Reto de Conciencia o integración cotidiana.

La estructura es una referencia editorial común, no una obligación de que todos los días tengan exactamente el mismo número de bloques o idéntica composición. Pueden existir elementos adicionales, por ejemplo:
- Una enseñanza central de integración.
- Un mensaje de cierre del programa.
- Un reto extra condicionado al nivel, como el reto final del Día 21 de Muladhara, exclusivo del nivel Experto.

Capacidades:

- Mostrar el contenido del día.
- Presentar las enseñanzas y sus referencias según el material editorial.
- Mostrar únicamente la práctica correspondiente al nivel seleccionado.
- Presentar afirmaciones, reflexiones y retos.
- Diferenciar los elementos comunes a todos los niveles de aquellos específicos de un nivel.
- Presentar elementos especiales y sus condiciones de disponibilidad cuando estén definidos.

**Estado:** estructura general confirmada por DOC-02 y respaldada por el contenido de DOC-03.1. La composición exacta de cada día depende del material de su programa. Muladhara constituye el primer caso de referencia; no se presupone que todos los programas futuros estén ya definidos con el mismo grado de detalle.

### 6.5. Prácticas y meditaciones guiadas

**Objetivo:** permitir realizar las prácticas contemplativas y reproducir las meditaciones guiadas incluidas en los contenidos.

Capacidades:

- Presentar las instrucciones de la práctica del nivel seleccionado.
- Acceder a una meditación cuando el nivel y el día la incluyan.
- Iniciar la reproducción del audio disponible.
- Pausar y reanudar la reproducción.
- Finalizar la reproducción.

Reglas respaldadas por el modelo pedagógico:

- El nivel Principiante no incorpora meditación formal en el patrón general.
- Los niveles Medio, Avanzado y Experto pueden incluir meditaciones guiadas.
- La duración y el texto de cada meditación dependen del contenido del día y del nivel.
- Los textos deben estar preparados para una futura grabación de audio o generación de voz sintética.

La disponibilidad de una meditación no debe darse por supuesta: depende de que el recurso de audio exista y esté publicado. El texto de una meditación y su archivo de audio son recursos distintos.

**Estado:** presentación de instrucciones y controles de reproducción, pausa y reanudación contemplados expresamente en los materiales. Quedan pendientes los formatos soportados, el comportamiento en segundo plano, la reproducción sin conexión, la persistencia de la posición al salir y la gestión de interrupciones del sistema.

La reproducción o finalización del audio no equivale por sí misma a completar el día ni el reto.

### 6.6. Diario de Conciencia y reflexiones personales

**Objetivo:** permitir que la persona usuaria registre y consulte sus reflexiones vinculadas al recorrido.

Capacidades confirmadas:

- Presentar la pregunta o consigna de reflexión del día.
- Permitir introducir una respuesta personal.
- Guardar la respuesta.
- Permitir consultar posteriormente las respuestas guardadas.
- Asociar la reflexión al programa y al día en el que se ha creado.

El diario forma parte de la experiencia pedagógica, pero la respuesta personal no debe considerarse automáticamente un requisito de finalización del día.

**Estado:** registro y consulta posterior están respaldados por los materiales de los programas. Quedan pendientes el guardado automático o explícito, edición, eliminación, múltiples entradas por día, exportación, sincronización entre dispositivos, almacenamiento local o remoto y las reglas concretas de privacidad y retención.

No se presupone que las reflexiones se compartan con terceros ni que exista una función social asociada al diario.

### 6.7. Retos de Conciencia e integración

**Objetivo:** permitir que la persona usuaria lleve a la vida cotidiana una acción propuesta por el contenido del día y registre su realización.

Capacidades:

- Mostrar el reto correspondiente al día y al nivel, cuando el contenido lo diferencie.
- Permitir que la persona indique que ha realizado el reto.
- Conservar el estado de realización del reto.
- Permitir consultar si el reto está pendiente o marcado como completado.

En algunos días puede existir un reto adicional, específico de un nivel. En ese caso debe mantenerse diferenciado del reto ordinario. En Muladhara, el Día 21 incluye un reto final extra —plantar un árbol— exclusivo del nivel Experto y separado del reto de integración diario.

**Estado:** la existencia de retos diarios y la posibilidad de marcarlos como completados están respaldadas por DOC-03. La existencia de retos extra condicionados al nivel está confirmada para el Día 21 de Muladhara. La generalización de este tipo de reto a otros programas está pendiente.

Marcar un reto como completado no debe completar automáticamente el día. Del mismo modo, completar el día no debe marcar automáticamente el reto como realizado.

### 6.8. Progreso

**Objetivo:** ofrecer una representación fiel del recorrido y de las acciones registradas.

Información que puede representarse:

- Programa actual.
- Día actual o último día consultado, si se define este concepto.
- Días completados dentro del programa.
- Retos completados.
- Reflexiones guardadas, como actividad registrada y no como indicador de calidad.
- Programas completados o disponibles.

Principios funcionales:

- El progreso debe derivarse de estados y acciones realmente registrados.
- La aplicación debe distinguir el estado del día, el reto y la reflexión.
- La reproducción de una meditación no debe utilizarse como sustituto del estado de finalización del día.
- La aplicación no debe presentar el progreso como una medición objetiva de la evolución espiritual o personal.
- No se deben inventar porcentajes, puntuaciones o indicadores de transformación personal sin una definición explícita.

**Estado:** conservación y representación del progreso están respaldadas por la documentación de producto y por las instrucciones técnicas de los contenidos. Los criterios exactos de cómputo, el catálogo definitivo de estados y las condiciones de finalización siguen pendientes.

### 6.9. Contenido multimedia

**Objetivo:** permitir consultar los recursos audiovisuales y gráficos asociados a los programas.

Tipos contemplados:
- Audio, incluidas meditaciones guiadas cuando exista el recurso.
- Vídeo.
- Imágenes y recursos visuales.

Capacidades:

- Presentar los recursos asociados a cada contenido y disponibles para la persona usuaria.
- Reproducir el audio o vídeo cuando corresponda.
- Mostrar imágenes asociadas al programa, día o experiencia.

**Estado:** capacidad contemplada en la definición del producto y en los materiales de contenido. Quedan pendientes los formatos, el alojamiento, la distribución, la descarga, el uso sin conexión y el alcance multimedia del MVP.

La disponibilidad de un recurso no debe darse por supuesta: dependerá de que el material exista y esté publicado.

### 6.10. Perfil y preferencias

**Objetivo:** permitir gestionar las preferencias personales necesarias para utilizar la aplicación.

La selección del nivel dentro de un programa constituye una preferencia funcional confirmada y debe conservarse durante ese programa, salvo cambio voluntario de la persona usuaria.

El resto del alcance está pendiente. No se presupone todavía:
- Registro obligatorio o acceso anónimo.
- Gestión de cuenta y recuperación de acceso.
- Preferencias de notificaciones.
- Preferencias generales de reproducción.
- Preferencias de accesibilidad.
- Sincronización entre dispositivos.
- Conservación del nivel seleccionado entre programas.

## 7. Flujos funcionales principales

Los siguientes flujos describen recorridos de alto nivel. No son especificaciones detalladas de interacción ni determinan todas las validaciones.

### 7.1. Comenzar el recorrido

1. La persona usuaria accede a la aplicación.
2. La aplicación presenta el itinerario de los siete programas.
3. La persona usuaria accede al primer programa, de acuerdo con el orden establecido.
4. La aplicación presenta la información del programa y permite seleccionar uno de los cuatro niveles.
5. La persona usuaria confirma su nivel.
6. La aplicación conserva la selección para ese programa y presenta el contenido correspondiente al primer día.

**Pendiente:** definir si existe un proceso de bienvenida adicional, si se requiere una cuenta y qué condiciones de acceso se aplican a programas posteriores.

### 7.2. Consultar un programa y sus días

1. La persona usuaria accede a un programa disponible.
2. La aplicación presenta su organización en 21 días.
3. La aplicación identifica el estado de cada día de acuerdo con el progreso registrado.
4. La persona usuaria selecciona un día al que tenga acceso según las reglas vigentes.
5. La aplicación presenta el contenido de ese día para el nivel seleccionado.

**Pendiente:** determinar si todos los días están accesibles desde el inicio, si el acceso es secuencial y si se permite volver a días anteriores.

### 7.3. Realizar un día

1. La persona usuaria accede a un día.
2. La aplicación presenta la introducción y las enseñanzas comunes.
3. La aplicación presenta la práctica correspondiente al nivel seleccionado.
4. La persona usuaria realiza la práctica y consulta la afirmación.
5. La aplicación presenta la reflexión personal y permite guardar la respuesta.
6. La aplicación presenta el reto del día y permite marcarlo como completado cuando la persona indique que lo ha realizado.
7. La persona usuaria puede marcar el día como completado mediante la acción que se defina.
8. La aplicación actualiza los estados correspondientes de forma independiente.

**Regla:** guardar una reflexión, reproducir una meditación o completar un reto no debe cambiar por sí solo el estado del día. Tampoco debe marcarse el reto como realizado por el mero hecho de completar el día.

**Pendiente:** definir si el día puede marcarse como completado en cualquier momento o si requiere determinadas acciones previas.

### 7.4. Cambiar el nivel de un programa

1. La persona usuaria solicita cambiar voluntariamente el nivel del programa.
2. La aplicación presenta los niveles disponibles.
3. La persona usuaria selecciona el nuevo nivel.
4. La aplicación conserva la nueva selección para el programa.
5. La aplicación presenta en adelante el contenido correspondiente al nuevo nivel.

**Confirmado:** el cambio es voluntario; no se produce automáticamente.

**Pendiente:** definir cómo se informa del cambio y qué ocurre con los estados de días, retos y actividades ya registrados. No se debe borrar ni recalcular el progreso sin una regla aprobada.

### 7.5. Guardar una reflexión

1. La persona usuaria accede a la reflexión del día.
2. Introduce su respuesta.
3. Utiliza el mecanismo de guardado que se defina.
4. La aplicación confirma el resultado del guardado.
5. La respuesta queda disponible para su consulta posterior y asociada al día correspondiente.

**Pendiente:** definir guardado automático o explícito, edición, eliminación y gestión de conflictos si existiera sincronización.

### 7.6. Reproducir una meditación

1. La persona usuaria accede a una meditación disponible para su nivel.
2. Inicia la reproducción del audio.
3. Puede pausar y reanudar la reproducción.
4. Puede finalizar la reproducción o abandonar la actividad.

**Regla:** la reproducción es independiente del estado del reto y del día.

**Pendiente:** definir persistencia de posición, reproducción en segundo plano y comportamiento ante interrupciones.

### 7.7. Completar un reto

1. La persona usuaria consulta el reto del día.
2. Realiza la acción propuesta fuera o dentro de la aplicación, según corresponda.
3. Indica que ha completado el reto.
4. La aplicación registra el reto como completado de forma independiente del día.
5. Si existe un reto extra específico de nivel, se registra por separado.

**Pendiente:** definir si un reto puede desmarcarse, editarse o repetirse, y si existen evidencias o registros adicionales. No se presupone que la aplicación pueda verificar que la acción se ha realizado.

### 7.8. Completar un día y avanzar

1. La persona usuaria indica que ha completado el día mediante la acción definida.
2. La aplicación registra el estado de finalización.
3. La aplicación actualiza el progreso del programa.
4. La aplicación presenta el siguiente paso permitido según las reglas de acceso.

**Pendiente:** determinar las condiciones de finalización, si el avance es automático, si existe una secuencia obligatoria y si se puede continuar sin haber marcado el reto como completado.

### 7.9. Completar un programa

1. La persona usuaria llega al día 21.
2. La aplicación presenta el contenido de integración y cierre del programa.
3. La persona usuaria realiza las acciones que se definan para ese día.
4. La aplicación registra la finalización del día 21.
5. La aplicación actualiza el estado del programa.
6. La aplicación presenta la transición al programa siguiente cuando las reglas de desbloqueo lo permitan.

**Confirmado para Muladhara:** el Día 21 contiene una integración final, un reto diario y un reto extra exclusivo del nivel Experto. El reto extra es independiente y no debe confundirse con la finalización ordinaria del día o del programa.

**Pendiente:** determinar si completar el Día 21 basta para completar el programa, si el reto extra es opcional (no se debe asumir que sea requisito) y qué condiciones habilitan el programa siguiente.

## 8. Reglas funcionales conocidas

| ID | Regla | Estado |
|---|---|---|
| FUN-001 | El recorrido está compuesto por siete programas asociados simbólicamente a los siete chakras. | Confirmado |
| FUN-002 | El orden de recorrido entre los siete programas es lineal. | Confirmado |
| FUN-003 | Cada programa se organiza en 21 días. | Confirmado |
| FUN-004 | La aplicación presenta el contenido de acuerdo con el modelo pedagógico y editorial. | Confirmado como principio |
| FUN-005 | Existen cuatro niveles: Principiante, Medio, Avanzado y Experto. | Confirmado |
| FUN-006 | La persona selecciona un nivel para el programa y este se mantiene durante el programa, salvo cambio voluntario. | Confirmado |
| FUN-007 | La aplicación presenta únicamente las prácticas correspondientes al nivel seleccionado. | Confirmado |
| FUN-008 | Las lecciones siguen una estructura pedagógica común, con variaciones específicas por día. | Confirmado |
| FUN-009 | El diario permite guardar y consultar reflexiones personales. | Confirmado como capacidad; detalles operativos pendientes |
| FUN-010 | Los retos diarios pueden marcarse como completados. | Confirmado |
| FUN-011 | El estado del reto, la reflexión, la reproducción de la meditación y la finalización del día son independientes. | Confirmado por separación de acciones indicada en los contenidos; reglas de estados por formalizar |
| FUN-012 | Las meditaciones disponibles deben poder pausarse y reanudarse. | Confirmado como requisito de contenido |
| FUN-013 | La aplicación conserva el progreso de la persona usuaria. | Confirmado como requisito |
| FUN-014 | La aplicación puede incluir retos extra condicionados al nivel, separados del reto diario. | Confirmado para Muladhara; generalización pendiente |
| FUN-015 | El progreso no representa una medición objetiva de la evolución personal o espiritual. | Confirmado como principio funcional |

## 9. Estados y transiciones

A nivel funcional se identifican los siguientes elementos cuyo estado deberá modelarse posteriormente:

- **Programa:** disponibilidad y estado general de realización.
- **Día:** disponibilidad y estado de realización dentro de un programa.
- **Nivel del programa:** nivel seleccionado por la persona usuaria.
- **Reto diario:** pendiente o marcado como completado, como mínimo.
- **Reto extra:** estado independiente del reto diario, cuando exista.
- **Reflexión:** existencia de una respuesta guardada y, si se decide, estado de edición.
- **Recurso multimedia:** disponibilidad y estado de reproducción.
- **Progreso de la persona usuaria:** posición y avance dentro del recorrido.

La identificación de estos elementos no establece todavía catálogos definitivos de estados ni todas sus transiciones.

Como mínimo, el diseño posterior debe preservar estas separaciones:

- Un día puede tener una reflexión guardada sin que esté completado.
- Un reto puede estar completado aunque el día todavía no esté marcado como completado.
- Un día puede estar marcado como completado sin que la aplicación afirme que se ha reproducido íntegramente el audio.
- Un reto extra no sustituye al reto diario.
- Cambiar el nivel no debe alterar silenciosamente los estados anteriores.

Los catálogos, transiciones, reglas de persistencia y tratamiento de cambios se concretarán en DOC-05 y en las especificaciones funcionales correspondientes.

## 10. Consideraciones para el MVP

DOC-04 no determina por sí solo el alcance del MVP.

La información disponible permite establecer como núcleo funcional del producto:

- Presentar el itinerario de programas y sus días.
- Seleccionar y conservar el nivel del programa.
- Mostrar las lecciones y prácticas correspondientes.
- Permitir realizar y registrar los retos.
- Permitir guardar y consultar reflexiones.
- Reproducir, pausar y reanudar meditaciones cuando el recurso esté disponible.
- Registrar y mostrar el progreso sin convertirlo en una puntuación de evolución personal.

Antes de cerrar el alcance del MVP todavía es necesario decidir:

1. Si el MVP incluye solo Muladhara o más de un programa.
2. Qué reglas de acceso se aplican a los 21 días.
3. Qué condiciones permiten marcar un día como completado.
4. Qué condiciones permiten completar y desbloquear el programa siguiente.
5. Si la selección de nivel se repite al comenzar cada programa.
6. Qué operaciones permite el diario (editar, eliminar, exportar, etc.).
7. Si se requiere cuenta de usuario o se admite el uso sin registro.
8. Qué capacidades deben funcionar sin conexión.
9. Qué recursos multimedia son imprescindibles inicialmente.
10. Qué capacidades de administración editorial se necesitan.

La restricción de costes de infraestructura y servicios previa a la validación del producto deberá tenerse en cuenta al concretar el alcance, especialmente para almacenamiento y distribución multimedia. Este documento no selecciona proveedores ni tecnologías.

## 11. Decisiones pendientes

| ID | Cuestión | Impacto |
|---|---|---|
| PEND-FUN-001 | ¿Qué condiciones permiten acceder a cada día? ¿Todos están disponibles desde el inicio o el acceso es secuencial? | Itinerario y progresión |
| PEND-FUN-002 | ¿Qué condiciones exactas permiten marcar un día como completado? | Progreso y experiencia |
| PEND-FUN-003 | ¿Qué condiciones permiten completar y desbloquear cada programa? | Itinerario |
| PEND-FUN-004 | ¿El nivel se selecciona de nuevo en cada programa o se conserva entre programas? | Preferencias y contenido |
| PEND-FUN-005 | ¿Qué ocurre con el progreso y los estados ya registrados cuando la persona cambia de nivel? | Progreso y modalidades |
| PEND-FUN-006 | ¿El reto diario es requisito para completar un día? | Progresión |
| PEND-FUN-007 | ¿Qué operaciones concretas incluye el diario: edición, eliminación, exportación, múltiples entradas? | Diario y privacidad |
| PEND-FUN-008 | ¿Se requiere cuenta de usuario o se admite el uso sin registro? | Perfil y persistencia |
| PEND-FUN-009 | ¿Qué capacidades deben estar disponibles sin conexión? | Contenido y persistencia |
| PEND-FUN-010 | ¿Qué información de progreso se muestra y cómo se calcula? | Progreso |
| PEND-FUN-011 | ¿Qué capacidades de administración editorial se necesitan? | Gestión de contenidos |
| PEND-FUN-012 | ¿Qué formatos multimedia, reproducción en segundo plano y persistencia de posición se soportan? | Multimedia |
| PEND-FUN-013 | ¿Cómo se gestionan los días o programas repetidos, revisados o retomados? | Itinerario y progreso |
| PEND-FUN-014 | ¿Los retos extra de nivel existirán en otros programas y qué reglas tendrán? | Contenido y progresión |

Las cuestiones sobre si la unidad interna son 21 días o 25 pruebas y sobre si existen cuatro niveles quedan resueltas en esta versión y, por tanto, dejan de figurar como pendientes.

## 12. Criterios de aceptación del documento

DOC-04 podrá considerarse revisado cuando:

- Las capacidades funcionales estén identificadas y diferenciadas de las decisiones técnicas.
- Cada capacidad tenga un estado explícito.
- Los flujos principales describan el comportamiento esperado sin inventar reglas.
- Las decisiones pendientes estén registradas y sean trazables.
- No existan contradicciones conocidas con DOC-01, DOC-02, DOC-03 y los documentos específicos de programa.
- La estructura de siete programas de 21 días y los cuatro niveles esté reflejada correctamente.
- Las acciones de reflexión, reto, meditación y finalización del día estén diferenciadas.
- El alcance funcional del MVP pueda derivarse de las decisiones de producto correspondientes.

## 13. Fuera del alcance de DOC-04

No corresponde a este documento definir:

- Tecnologías, frameworks, proveedores o infraestructura.
- Entidades, tablas, campos o relaciones de base de datos.
- Diseño visual, navegación detallada o composición de pantallas.
- Contratos API o especificaciones técnicas.
- Sistema de autenticación concreto.
- Estrategia de alojamiento o distribución multimedia.
- Planificación de etapas, SPEC, batches o issues.

Estos aspectos se tratarán en los documentos correspondientes, una vez que exista suficiente definición funcional.

## 14. Trazabilidad de las principales definiciones

| Definición funcional | Fuente documental |
|---|---|
| Siete programas y orden lineal | DOC-01 y DOC-02 |
| 21 días por programa | DOC-02 y DOC-03.1 |
| Cuatro niveles y progresión de profundidad | DOC-02 |
| Selección del nivel durante el programa y cambio voluntario | DOC-02 y DOC-03.1 |
| Estructura común de las lecciones | DOC-02 y contenidos de DOC-03.1 como primer caso documentado |
| Duraciones generales por nivel | DOC-02; verificar excepciones en cada día del documento específico correspondiente (DOC-03.x) |
| Diario con guardado de respuestas | DOC-02 y DOC-03.1 |
| Retos diarios y registro de realización | DOC-03.1 |
| Pausa y reanudación de meditaciones | DOC-03.1 |
| Cierre del programa y reto extra de Experto | DOC-03.1, Día 21 |

La trazabilidad indica de dónde procede cada definición. DOC-03 funciona como catálogo e índice; DOC-03.1 contiene el detalle de Muladhara. No implica que sus particularidades estén aprobadas automáticamente para los otros seis programas.

## 15. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-10 | Creación del modelo funcional inicial. Identificación de capacidades, flujos y decisiones pendientes. |
| 0.2 | 2026-12-11 | Revisión a partir de DOC-02 v0.7 y DOC-03.1 (Muladhara) v0.7. Se incorpora la estructura de siete programas de 21 días; los cuatro niveles seleccionables y persistentes durante cada programa; la estructura común de las lecciones; las reglas funcionales de diario, retos, meditaciones y progreso; la separación entre estados de actividad; y la trazabilidad de las definiciones. Se actualizan las decisiones pendientes sin inventar reglas de desbloqueo ni criterios de finalización. |

| 0.3 | 2026-12-11 | Se adapta la trazabilidad y las referencias documentales a la nueva jerarquía: DOC-03 como catálogo general y DOC-03.1 como documento específico de Muladhara. No se modifican las reglas funcionales ya establecidas. |

---

**Fin de DOC-04 — Modelo funcional de la aplicación**
