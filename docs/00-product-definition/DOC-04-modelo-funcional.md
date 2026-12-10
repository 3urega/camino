# DOC-04 --- Modelo funcional de la aplicación

**Proyecto:** Camino de Conciencia\
**Tipo:** Documento estructural --- definición funcional\
**Estado:** Borrador para revisión\
**Versión:** 0.1\
**Fecha:** 10 de diciembre de 2026

------------------------------------------------------------------------

## 1. Propósito

Este documento describe el comportamiento funcional de Camino de
Conciencia: qué puede hacer una persona usuaria, qué capacidades ofrece
la aplicación y cómo responde el sistema ante las acciones principales.

Su objetivo es traducir la definición del producto y el modelo
pedagógico a un modelo funcional que sirva de base para el diseño de
datos, la arquitectura y la experiencia de usuario.

No define la arquitectura técnica, la estructura de pantallas ni la
implementación. Tampoco resuelve decisiones de producto o pedagógicas
que siguen pendientes.

## 2. Relación con el resto de la documentación

  -----------------------------------------------------------------------
  Documento                           Responsabilidad
  ----------------------------------- -----------------------------------
  DOC-01 --- Visión y alcance         Define el producto, sus objetivos,
                                      principios y límites.

  DOC-02 --- Modelo pedagógico        Define el modelo editorial y la
                                      estructura del contenido.

  DOC-03 --- Muladhara                Contiene el material y los
                                      criterios específicos del primer
                                      programa.

  **DOC-04 --- Modelo funcional**     **Describe las capacidades y el
                                      comportamiento de la aplicación.**

  DOC-05 --- Modelo de información    Definirá los datos y sus
                                      relaciones.

  DOC-06 --- Arquitectura técnica     Definirá la solución técnica y sus
                                      componentes.

  DOC-07 --- Experiencia e            Desarrollará la experiencia de uso
  interacción                         y la interacción.
  -----------------------------------------------------------------------

DOC-04 debe ser coherente con DOC-01, DOC-02 y DOC-03. Si estos
documentos no permiten determinar un comportamiento, se registrará como
pendiente en lugar de inventar una regla.

## 3. Criterios de lectura

Los estados utilizados son:

-   **Confirmado:** respaldado por una decisión o definición existente.
-   **Propuesto:** planteamiento funcional pendiente de validación.
-   **Pendiente:** falta información o una decisión.
-   **Fuera de alcance:** no forma parte del alcance considerado
    actualmente.

La presencia de una capacidad en este documento no implica que esté
incluida en el MVP. El alcance de la primera versión deberá concretarse
en la planificación del producto.

## 4. Visión funcional

La aplicación permite recorrer una propuesta estructurada de desarrollo
personal y autoconocimiento organizada en siete programas asociados
simbólicamente a los siete chakras.

El recorrido entre programas es **lineal y sigue el orden establecido**.
La aplicación presenta el contenido de cada programa y permite realizar
sus actividades, consultar el progreso y utilizar las capacidades
complementarias que se incorporen al producto.

El detalle de la progresión interna ---por ejemplo, qué constituye una
unidad completada y qué condiciones permiten avanzar--- todavía debe
definirse.

## 5. Actores

### 5.1. Persona usuaria

Es la persona que utiliza la aplicación para recorrer los programas,
consultar sus contenidos, realizar las actividades y registrar su
progreso o sus reflexiones.

### 5.2. Administración de contenidos

La gestión editorial deberá permitir mantener los programas y sus
materiales. El alcance y las capacidades concretas de esta función están
pendientes de definición.

No se presupone un sistema de roles, permisos o perfiles administrativos
concreto.

## 6. Capacidades funcionales

### 6.1. Programas

**Objetivo:** permitir consultar los programas que componen el
recorrido.

Capacidades previstas:

-   Mostrar los siete programas en el orden establecido.
-   Identificar el programa en el que se encuentra la persona usuaria.
-   Acceder al contenido de un programa cuando las reglas de progresión
    lo permitan.
-   Consultar la organización interna del programa.

**Estado:** estructura de siete programas y orden lineal confirmados.
Las condiciones concretas de acceso y desbloqueo están pendientes.

### 6.2. Itinerario y progresión

**Objetivo:** representar el recorrido de la persona usuaria y controlar
su avance.

Capacidades previstas:

-   Mostrar el programa y la unidad de contenido en curso.
-   Identificar el contenido realizado y el que queda por realizar.
-   Reflejar el avance dentro de un programa y entre los siete
    programas.
-   Aplicar las reglas de acceso y desbloqueo que se definan.

**Estado:** recorrido lineal entre los siete programas confirmado. El
modelo de progresión interna y las reglas de desbloqueo están
pendientes.

No se establece todavía si el avance se organiza mediante jornadas,
pruebas, hitos u otra unidad. Tampoco se presupone que completar una
actividad equivalga a completar una unidad.

### 6.3. Modalidades

**Objetivo:** ofrecer las modalidades de profundidad contempladas en el
modelo de contenido.

El modelo documental contempla cuatro modalidades: principiante, media,
avanzada y experta.

La aplicación deberá poder presentar el contenido correspondiente a la
modalidad aplicable.

**Estado:** existencia de las cuatro modalidades reflejada en la
documentación de producto y pedagógica. Está pendiente determinar si son
alternativas seleccionables, niveles acumulativos o itinerarios con
reglas propias.

Queda por definir cuándo y cómo se selecciona una modalidad, si puede
cambiarse durante un programa, si la selección se mantiene entre
programas y si un cambio afecta al progreso realizado.

### 6.4. Lecciones y contenidos

**Objetivo:** presentar el contenido pedagógico de los programas.

La aplicación deberá poder:

-   Mostrar el contenido asociado a una unidad del programa.
-   Presentar sus diferentes elementos y actividades.
-   Distinguir los materiales según la modalidad que corresponda.
-   Permitir recorrer el contenido de acuerdo con las reglas de
    progresión.

La estructura editorial concreta deberá respetar DOC-02 y el material
específico de cada programa.

**Estado:** capacidad necesaria para el producto. La estructura
definitiva de las unidades y sus reglas de finalización dependen del
modelo pedagógico pendiente de consolidación.

Muladhara (DOC-03) servirá como caso de referencia para contrastar el
modelo funcional. Su contenido disponible no debe interpretarse como si
representara ya la totalidad de los siete programas.

### 6.5. Meditaciones y prácticas guiadas

**Objetivo:** permitir acceder a las meditaciones y prácticas guiadas
incluidas en los contenidos.

Comportamientos contemplados:

-   Acceder a una meditación o práctica desde el contenido
    correspondiente.
-   Iniciar su reproducción.
-   Pausar y reanudar la reproducción.
-   Finalizar la reproducción.

**Estado:** capacidad propuesta. Queda pendiente concretar los formatos
soportados, el comportamiento en segundo plano, la reproducción sin
conexión y si el estado de reproducción debe persistir al salir de la
actividad.

### 6.6. Diario personal y reflexiones

**Objetivo:** permitir que la persona usuaria registre reflexiones
vinculadas a su recorrido.

Comportamientos contemplados:

-   Introducir una reflexión o respuesta personal.
-   Guardar el contenido introducido.
-   Recuperar posteriormente las reflexiones guardadas.
-   Asociar, cuando corresponda, una reflexión al programa o unidad en
    la que se creó.

**Estado:** capacidad contemplada en la definición del producto. Están
pendientes el alcance del diario, su relación con las actividades, las
opciones de edición y eliminación, y las condiciones de almacenamiento y
privacidad.

No se presupone sincronización entre dispositivos ni funcionamiento sin
conexión.

### 6.7. Progreso

**Objetivo:** ofrecer una representación del recorrido realizado.

Información que podría mostrarse:

-   Programa actual.
-   Unidades o actividades realizadas.
-   Avance dentro del programa.
-   Programas completados o desbloqueados.

**Estado:** seguimiento del progreso como capacidad funcional propuesta.
Los indicadores, criterios de cómputo y condiciones de finalización
están pendientes de definición.

La aplicación no debe presentar el progreso como una medición objetiva
de la evolución espiritual o personal. Esta representación debe
limitarse al recorrido y a las actividades realizadas dentro de la
aplicación.

### 6.8. Contenido multimedia

**Objetivo:** permitir consultar los recursos audiovisuales y gráficos
asociados al contenido.

Tipos de recursos contemplados: audio, vídeo e imágenes.

La aplicación deberá presentar o reproducir los recursos asociados a
cada contenido y disponibles para la persona usuaria.

**Estado:** capacidad contemplada en la definición del producto. Quedan
pendientes los formatos, el alojamiento, la distribución, la descarga,
el uso sin conexión y el alcance multimedia del MVP.

La disponibilidad de un recurso no debe darse por supuesta: dependerá de
que el material exista y esté publicado.

### 6.9. Perfil y preferencias

**Objetivo:** permitir gestionar las preferencias personales necesarias
para utilizar la aplicación.

La existencia y el alcance de esta capacidad están pendientes de
concretar. No se presupone todavía registro obligatorio o acceso
anónimo, gestión de cuenta, recuperación de acceso, preferencias de
notificaciones, preferencias de reproducción o accesibilidad, ni
sincronización entre dispositivos.

## 7. Flujos funcionales principales

Los siguientes flujos describen recorridos de alto nivel. No son
especificaciones detalladas de interacción ni determinan todas las
validaciones.

### 7.1. Comenzar el recorrido

1.  La persona usuaria accede a la aplicación.
2.  La aplicación presenta el itinerario de los siete programas.
3.  La persona usuaria accede al primer programa, de acuerdo con el
    orden lineal establecido.
4.  La aplicación presenta el contenido disponible para comenzar.

**Pendiente:** definir si existe un proceso de bienvenida, selección de
modalidad o configuración inicial, y si se requiere una cuenta.

### 7.2. Realizar una unidad de contenido

1.  La persona usuaria accede a una unidad del programa.
2.  La aplicación presenta el contenido correspondiente.
3.  La persona usuaria consulta los materiales y realiza las actividades
    disponibles.
4.  La aplicación permite registrar las respuestas o reflexiones que
    correspondan.
5.  La aplicación refleja el estado de realización según las reglas que
    se definan.

**Pendiente:** determinar qué acciones son obligatorias, qué significa
completar una unidad y si se puede abandonarla y retomarla.

### 7.3. Cambiar de modalidad

1.  La persona usuaria accede al selector de modalidad, si esta
    capacidad se confirma.
2.  La aplicación presenta las modalidades disponibles.
3.  La persona usuaria selecciona una modalidad.
4.  La aplicación aplica el contenido y las reglas correspondientes.

**Pendiente:** el flujo depende de la decisión sobre la naturaleza de
las cuatro modalidades y sus efectos sobre el progreso.

### 7.4. Guardar una reflexión

1.  La persona usuaria introduce una reflexión o respuesta.
2.  Solicita guardarla o utiliza el mecanismo de guardado que se defina.
3.  La aplicación confirma el resultado.
4.  La reflexión queda disponible para su consulta posterior.

**Pendiente:** definir guardado automático o explícito, edición,
eliminación y asociación con el contenido.

### 7.5. Reproducir una meditación

1.  La persona usuaria accede a una meditación.
2.  Inicia la reproducción.
3.  Puede pausar y reanudar.
4.  Finaliza la reproducción o abandona la actividad.

**Pendiente:** definir persistencia de posición, reproducción en segundo
plano y comportamiento ante interrupciones.

### 7.6. Completar una unidad y avanzar

1.  La persona usuaria realiza las acciones requeridas por la unidad.
2.  La aplicación evalúa si se cumplen las condiciones de finalización.
3.  Si se cumplen, actualiza el progreso.
4.  La aplicación presenta el siguiente paso permitido en el itinerario.

**Pendiente:** las condiciones de finalización y avance no están
definidas. Este flujo no implica que el avance sea automático ni que
exista una obligación temporal.

## 8. Reglas funcionales conocidas

  -----------------------------------------------------------------------
  ID                      Regla                   Estado
  ----------------------- ----------------------- -----------------------
  FUN-001                 El recorrido está       Confirmado
                          compuesto por siete     
                          programas asociados     
                          simbólicamente a los    
                          siete chakras.          

  FUN-002                 El orden de recorrido   Confirmado
                          entre los siete         
                          programas es lineal.    

  FUN-003                 La aplicación debe      Confirmado como
                          presentar el contenido  principio
                          de acuerdo con el       
                          modelo pedagógico y     
                          editorial.              

  FUN-004                 El modelo contempla     Reflejado en
                          cuatro modalidades:     documentación;
                          principiante, media,    funcionamiento
                          avanzada y experta.     pendiente

  FUN-005                 La aplicación debe      Propuesto
                          representar el progreso 
                          del recorrido.          

  FUN-006                 La aplicación debe      Contemplado; alcance
                          permitir registrar      pendiente
                          reflexiones personales. 

  FUN-007                 La aplicación debe      Contemplado; alcance
                          permitir acceder a      pendiente
                          recursos multimedia     
                          asociados al contenido. 
  -----------------------------------------------------------------------

No se añaden reglas sobre desbloqueos, obligatoriedad de actividades,
duración de jornadas o requisitos de finalización mientras no estén
decididas.

## 9. Estados y transiciones

A nivel funcional se identifican entidades cuyo estado deberá modelarse
posteriormente:

-   **Programa:** situación de disponibilidad o acceso dentro del
    itinerario.
-   **Unidad de contenido:** situación de disponibilidad y realización.
-   **Progreso de la persona usuaria:** posición y avance dentro del
    recorrido.
-   **Reflexión:** situación de almacenamiento y, si se decide, edición.
-   **Recurso multimedia:** disponibilidad y estado de reproducción.

Este apartado identifica necesidades de modelado, pero no establece
catálogos definitivos de estados ni transiciones. Se concretarán en
DOC-05 y en las especificaciones funcionales que lo requieran.

## 10. Consideraciones para el MVP

DOC-04 no determina por sí solo el alcance del MVP.

Antes de cerrar ese alcance es necesario decidir:

1.  Qué parte del recorrido estará disponible en la primera versión.
2.  Qué unidad organiza la progresión interna: jornadas, pruebas u otra.
3.  Cómo funcionan las cuatro modalidades.
4.  Qué actividades son necesarias para considerar una unidad
    completada.
5.  Qué capacidades multimedia son imprescindibles inicialmente.
6.  Si el diario personal forma parte del MVP y qué operaciones permite.
7.  Si se requiere cuenta de usuario o se admite el uso sin registro.
8.  Qué capacidades deben funcionar sin conexión.

La restricción de costes de infraestructura y servicios previa a la
validación del producto deberá tenerse en cuenta al concretar el
alcance, especialmente para almacenamiento y distribución multimedia.

## 11. Decisiones pendientes

  -----------------------------------------------------------------------
  ID                      Cuestión                Impacto
  ----------------------- ----------------------- -----------------------
  PEND-FUN-001            ¿La progresión interna  Itinerario, contenido y
                          se organiza en 21       progreso
                          jornadas, 25 pruebas u  
                          otra estructura?        

  PEND-FUN-002            ¿Qué condiciones        Progresión
                          permiten completar una  
                          unidad y avanzar?       

  PEND-FUN-003            ¿Qué condiciones        Itinerario
                          permiten desbloquear    
                          cada programa?          

  PEND-FUN-004            ¿Las cuatro modalidades Contenido y progreso
                          son alternativas,       
                          niveles acumulativos o  
                          itinerarios?            

  PEND-FUN-005            ¿Se puede cambiar de    Modalidades
                          modalidad durante un    
                          programa?               

  PEND-FUN-006            ¿Qué funciones          Diario y privacidad
                          concretas incluye el    
                          diario personal?        

  PEND-FUN-007            ¿Qué recursos           Contenido y costes
                          multimedia son          
                          imprescindibles para el 
                          MVP?                    

  PEND-FUN-008            ¿Se requiere cuenta de  Perfil y persistencia
                          usuario?                

  PEND-FUN-009            ¿Qué capacidades deben  Contenido y
                          estar disponibles sin   persistencia
                          conexión?               

  PEND-FUN-010            ¿Qué información de     Progreso
                          progreso se muestra y   
                          cómo se calcula?        

  PEND-FUN-011            ¿Qué capacidades de     Gestión de contenidos
                          administración          
                          editorial se necesitan? 
  -----------------------------------------------------------------------

## 12. Criterios de aceptación del documento

DOC-04 podrá considerarse revisado cuando:

-   Las capacidades funcionales estén identificadas y diferenciadas de
    las decisiones técnicas.
-   Cada capacidad tenga un estado explícito.
-   Los flujos principales describan el comportamiento esperado sin
    inventar reglas.
-   Las decisiones pendientes estén registradas y sean trazables.
-   No existan contradicciones conocidas con DOC-01, DOC-02 y DOC-03.
-   El alcance funcional del MVP pueda derivarse de las decisiones de
    producto correspondientes.

## 13. Fuera del alcance de DOC-04

No corresponde a este documento definir:

-   Tecnologías, frameworks, proveedores o infraestructura.
-   Entidades, tablas, campos o relaciones de base de datos.
-   Diseño visual, navegación detallada o composición de pantallas.
-   Contratos API o especificaciones técnicas.
-   Sistema de autenticación concreto.
-   Estrategia de alojamiento o distribución multimedia.
-   Planificación de etapas, SPEC, batches o issues.

Estos aspectos se tratarán en los documentos correspondientes, una vez
que exista suficiente definición funcional.

------------------------------------------------------------------------

**Fin de DOC-04 --- Modelo funcional de la aplicación**
