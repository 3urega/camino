# DOC-07 — Experiencia e interacción

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | DOC-07 |
| **Versión** | 0.1 |
| **Estado** | Primera versión — borrador para revisión |
| **Tipo** | Documento de experiencia de usuario, interacción y dirección UX/UI |
| **Fecha** | 11 de diciembre de 2026 |
| **Dependencias** | DOC-01 — Visión y alcance; DOC-02 — Modelo pedagógico y editorial; DOC-03 — Catálogo y definición de programas; DOC-03.1 a DOC-03.7 — Programas; DOC-04 — Modelo funcional; DOC-05 — Modelo de información |

---

## 1. Propósito

Este documento define los principios de experiencia, la estructura de navegación y los patrones de interacción de **Camino de Conciencia**. Su objetivo es traducir la visión del producto y el modelo funcional a una experiencia coherente, reconocible y viable en una aplicación Android.

DOC-07 establece cómo se presenta y se recorre el producto desde la perspectiva de la persona usuaria. Describe las pantallas principales, sus responsabilidades, los estados que deben representar y los criterios que deben guiar su diseño.

No define la arquitectura técnica, el modelo físico de datos ni la implementación de componentes. Esas responsabilidades corresponden principalmente a DOC-05 y DOC-06.

Esta primera versión toma como referencias centrales las dos propuestas de pantalla elaboradas previamente —**Home** y **Pantalla de actividad**—, que han recibido una valoración muy positiva por parte del cliente. Se conservan como pilares de la experiencia y no se sustituyen por una interfaz genérica de seguimiento de hábitos.

## 2. Relación con el resto de la documentación

| Documento | Responsabilidad |
|---|---|
| DOC-01 — Visión y alcance | Define la visión, los objetivos, los principios y los límites del producto. |
| DOC-02 — Modelo pedagógico y editorial | Define la estructura pedagógica, los niveles y los elementos de contenido. |
| DOC-03 — Catálogo y definición de programas | Presenta los siete programas y su orden. |
| DOC-03.1 a DOC-03.7 — Programas | Definen los contenidos y particularidades de cada programa. |
| DOC-04 — Modelo funcional | Define las capacidades y el comportamiento funcional de la aplicación. |
| DOC-05 — Modelo de información | Identifica los conceptos de información y sus relaciones. |
| DOC-06 — Arquitectura técnica | Definirá la solución técnica y sus componentes. |
| **DOC-07 — Experiencia e interacción** | **Define cómo se presenta, navega y utiliza la aplicación.** |

DOC-07 debe respetar especialmente dos principios establecidos en DOC-04:

- La persona usuaria es responsable de su propio recorrido. La aplicación no impone bloqueos ni condiciones para avanzar.
- El progreso representa acciones registradas en la aplicación; no mide ni certifica la evolución espiritual, emocional o personal.

## 3. Criterios de lectura y madurez

Para distinguir decisiones existentes de propuestas de diseño, se utilizan estos estados:

- **Confirmado:** respaldado por una decisión o definición existente.
- **Referencia de diseño aceptada como base:** propuesta visual o de interacción que ha recibido una valoración muy positiva del cliente y debe conservarse como referencia principal.
- **Propuesto:** solución planteada en este documento que todavía puede ajustarse.
- **Pendiente:** cuestión que requiere definición antes de cerrar el diseño o la implementación.

La valoración positiva de las dos propuestas de pantalla no significa que cada detalle de sus documentos originales sea una especificación funcional cerrada. Se preserva su concepto y estructura, mientras que los detalles que contradigan decisiones posteriores —por ejemplo, desbloqueos automáticos— se actualizan conforme a la documentación vigente.

## 4. Principios generales de experiencia

### 4.1. Una experiencia contemplativa, no un dashboard

Camino de Conciencia debe sentirse como un recorrido personal de exploración y conciencia. La interfaz no debe parecer una aplicación de productividad que exige completar tareas, mantener rachas o alcanzar objetivos cuantificados.

La experiencia debe priorizar:

- Presencia y calma.
- Claridad sobre el contenido y el momento del recorrido.
- Libertad para elegir el ritmo.
- Profundidad visual sin sacrificar legibilidad.
- Continuidad entre los siete universos de los programas.
- Respeto por los tiempos, pausas y decisiones de cada persona.

### 4.2. Autonomía de la persona usuaria

La aplicación acompaña el recorrido, pero no lo gobierna.

En consecuencia:

- El orden de los siete programas expresa la secuencia pedagógica propuesta, pero no constituye un sistema de desbloqueo.
- La persona puede consultar y realizar cualquier día disponible del programa sin que la aplicación le exija completar los anteriores.
- La persona decide cuándo continuar, detenerse, volver a un contenido o cambiar de programa.
- No se impondrán rachas, fechas límite, penalizaciones por interrupción ni mensajes de presión.
- Los indicadores de progreso informan; no califican ni juzgan.
- La aplicación no debe afirmar que una persona ha alcanzado un nivel de conciencia o transformación por completar contenidos.

### 4.3. Identidad visual coherente

La identidad de cada programa debe ser reconocible y particular, pero formar parte de un mismo lenguaje visual. La Home introduce el universo activo; la pantalla de actividad lo adapta a las necesidades de concentración, lectura, escucha o escritura.

### 4.4. Una acción principal clara

Cada pantalla o fase debe ofrecer una acción principal fácilmente reconocible. Las acciones secundarias deben estar disponibles sin competir visualmente con ella.

### 4.5. La interfaz se adapta a la experiencia

No todas las actividades requieren el mismo tratamiento. Leer una enseñanza, realizar una meditación, completar un ejercicio cotidiano y escribir en el diario son experiencias distintas y deben representarse de forma adecuada.

## 5. Arquitectura de navegación

### 5.1. Navegación principal

La propuesta de Home establece una navegación inferior con cuatro destinos:

1. **Inicio:** entrada principal y visión resumida del recorrido.
2. **Mi camino:** exploración de los siete programas y sus días.
3. **Diario:** acceso a las reflexiones personales guardadas.
4. **Biblioteca:** acceso a contenidos y recursos complementarios que formen parte del producto.

Esta estructura se considera la base de navegación de la primera versión. El contenido exacto de Biblioteca y el alcance de sus filtros o categorías deberán concretarse cuando se defina su funcionalidad.

### 5.2. Jerarquía conceptual

La navegación se organiza en los siguientes niveles:

- **Aplicación:** Inicio, Mi camino, Diario y Biblioteca.
- **Recorrido:** catálogo de siete programas.
- **Programa:** universo visual e información del chakra correspondiente.
- **Programa / días:** índice de las 21 jornadas.
- **Día:** experiencia pedagógica compuesta por los bloques editoriales que correspondan.
- **Bloque o actividad:** enseñanza, práctica, afirmación, reflexión, reto o recurso audiovisual.

No se debe confundir un bloque de contenido con un día. Cada programa tiene 21 días; sus elementos internos forman parte de esas jornadas.

## 6. Pantalla 1 — Home

<small>Referencia principal: [Propuesta Home v1.2](../design/proposals/v1.2/Propuesta_Home_Camino_de_Conciencia.pdf) (`proposals/v1.2/`).</small>

### 6.1. Concepto

La Home es **la entrada al viaje interior**. No es un dashboard de hábitos ni una pantalla de estadísticas. Debe responder con rapidez a tres preguntas:

- ¿Dónde estoy?
- ¿Qué puedo hacer hoy?
- ¿Qué me espera más adelante?

La Home combina una bienvenida, el universo visual del programa activo, una vista resumida del recorrido, una propuesta de continuación y accesos a las dimensiones transversales.

### 6.2. Estructura propuesta

#### A. Cabecera y bienvenida

- Identidad de Camino de Conciencia.
- Mensaje de bienvenida contextual, sin exceso de texto.
- Accesos discretos a notificaciones y ajustes, si estas capacidades se incluyen.

La cabecera no debe competir con la escena principal.

#### B. Universo visual activo

- Imagen o escena cinematográfica asociada al programa que la persona está explorando.
- En la primera entrada, presentación del universo de Muladhara.
- En visitas posteriores, el universo puede reflejar el programa que la persona haya elegido como referencia o esté consultando.
- Integración de un mensaje breve y de la acción principal.

El universo visual funciona como ancla emocional y espacio de identidad, no como fondo decorativo permanente que dificulte la lectura.

**Acción principal propuesta:** «Continuar mi camino». Debe llevar directamente al día o experiencia que la persona decida retomar o que la aplicación le presente como continuación sugerida. No debe interpretarse como una obligación ni impedir que el usuario elija otro destino.

#### C. Mapa de los siete programas

Mostrar los siete programas en su orden pedagógico:

1. Muladhara.
2. Svadhisthana.
3. Manipura.
4. Anahata.
5. Vishuddha.
6. Ajna.
7. Sahasrara.

La Home ofrece una vista resumida. La acción «Ver recorrido» abre una representación vertical optimizada para móvil, donde se pueda explorar el conjunto.

El mapa debe distinguir visualmente:

- El programa que la persona está consultando o ha señalado como actual.
- Los programas en los que ya ha registrado actividad.
- Los programas en los que todavía no ha registrado actividad.
- Los programas que ha marcado como completados, si se utiliza ese estado.

Estos estados son informativos. **Ningún programa debe aparecer bloqueado por no haber completado el anterior.** La persona puede entrar en cualquier programa.

#### D. Práctica o continuación sugerida

Tarjeta editorial con:

- Programa y número de día.
- Título real de la jornada.
- Breve propósito o descripción.
- Duración estimada correspondiente al nivel seleccionado.
- Acción para abrir la actividad.

La tarjeta debe reflejar datos reales. No se mostrarán porcentajes, contadores ni días completados si no existen registros que los respalden.

El Día 5 de Muladhara constituye un ejemplo real de referencia para esta composición. Su contenido y duración varían según el nivel elegido por la persona.

#### E. Tres dimensiones transversales

La Home puede presentar las tres dimensiones del proyecto:

- Conciencia.
- Conexión.
- Sabiduría.

Se entienden como lentes transversales desde las que explorar experiencias y contenidos. No constituyen tres recorridos paralelos que sustituyan la estructura de los siete programas.

La función concreta de estos accesos —categorías, filtros, colecciones u otra forma de exploración— permanece pendiente de definición.

#### F. Navegación inferior

Inicio · Mi camino · Diario · Biblioteca.

Debe mantener una jerarquía clara y un tratamiento visual coherente con el resto de la aplicación.

### 6.3. Comportamiento según el momento de uso

**Primera visita**

- Presentar brevemente el propósito de la aplicación.
- Introducir el recorrido de los siete programas.
- Presentar Muladhara como primer universo de referencia.
- No mostrar datos de progreso ficticios.
- Permitir explorar los programas y elegir por dónde comenzar.

**Persona con actividad registrada**

- Mostrar el universo del programa que haya elegido como referencia o esté explorando.
- Ofrecer una continuación sugerida basada en su actividad real.
- Mostrar el progreso registrado sin convertirlo en una obligación.
- Mantener accesible el resto del recorrido.

**Programa marcado como completado**

- Reconocer el hito de forma sobria.
- Presentar el resto del recorrido como posibilidad, no como una orden.
- No imponer el inicio inmediato del siguiente programa.

### 6.4. Criterios específicos de Home

- Una acción principal visible.
- La escena visual no debe comprometer la legibilidad.
- Los estados no pueden depender exclusivamente del color.
- No mostrar progreso ficticio ni métricas sin datos.
- La Home debe seguir siendo útil aunque la persona no quiera realizar una práctica en ese momento.
- La persona debe poder acceder al mapa completo sin tener que seguir la sugerencia principal.

## 7. Pantalla 2 — Experiencia / actividad

<small>Referencia principal: [Propuesta Pantalla de Actividad v1.2](../design/proposals/v1.2/Propuesta_Pantalla_Actividad_Camino_de_Conciencia.pdf) (`proposals/v1.2/`).</small>

### 7.1. Concepto

La pantalla de actividad es **un espacio para vivir la experiencia, no solo completarla**.

Debe adaptarse al tipo de contenido. Algunas actividades requieren lectura; otras, escucha, observación, una acción cotidiana o escritura. Por tanto, se define una estructura común con un núcleo central variable.

La experiencia debe ayudar a responder:

- ¿Qué voy a explorar?
- ¿Por qué importa?
- ¿Cómo lo practico?
- ¿Qué me llevo de ello?

### 7.2. Estructura común

#### A. Contexto y orientación

- Nombre del programa y chakra.
- Número y título del día, con referencia al total de 21 jornadas.
- Etapa pedagógica, cuando esté definida para ese contenido.
- Indicador discreto de posición o avance dentro de la jornada, si aporta orientación.
- Acciones secundarias para volver, guardar o consultar ayuda, según se definan.

La orientación debe ayudar a situarse sin convertir la experiencia en una lista de tareas.

#### B. Identidad de la experiencia

- Título claro.
- Tipo de contenido o actividad, cuando ayude a comprender lo que sigue.
- Breve intención o propósito.
- Identidad visual del chakra activo.

En Muladhara predominan las raíces, la piedra, la luz cálida, los tonos carmesí y el oro mineral. Los demás programas tendrán su propia dirección artística, documentada en sus documentos específicos y en las referencias visuales correspondientes.

#### C. Núcleo de contenido variable

El módulo central cambia según la naturaleza del bloque:

- Lectura o enseñanza guiada.
- Reproductor audiovisual.
- Guía de audio o meditación.
- Temporizador, cuando la duración sea relevante.
- Instrucciones paso a paso.
- Observación o ejercicio para realizar fuera de la aplicación.
- Editor de reflexión o diario.

No debe imponerse un temporizador a una actividad de lectura o reflexión si no forma parte de su naturaleza.

#### D. Acompañamiento

- Instrucciones concisas y contextuales.
- Indicaciones de ritmo cuando sean necesarias.
- Posibilidad de consultar de nuevo las instrucciones sin perder la posición.
- Evitar mostrar grandes bloques de texto durante una práctica contemplativa.
- Respetar el silencio y la posibilidad de realizar una práctica sin estímulos visuales intensos.

#### E. Integración

Al terminar una experiencia, puede ofrecerse un espacio para reflexionar sobre lo observado, las dificultades, los descubrimientos o los aspectos que la persona quiera profundizar.

La reflexión debe sentirse como una invitación, no como un examen. No se deben exigir respuestas para demostrar que la persona ha comprendido o progresado.

#### F. Cierre y continuidad

- Confirmación discreta de la acción realizada cuando corresponda.
- Opción de guardar una reflexión.
- Posibilidad de marcar el reto como realizado, si existe.
- Posibilidad de marcar el día como completado.
- Orientación hacia otra sección o jornada, sin imponer que se continúe inmediatamente.

### 7.3. Variantes según el tipo de actividad

#### Enseñanza o lectura

- Composición editorial y jerarquía tipográfica clara.
- Lectura cómoda en móvil.
- Conceptos destacados y referencias cuando corresponda.
- Preguntas opcionales de reflexión.
- No utilizar el temporizador como elemento principal.

#### Práctica contemplativa

- Interfaz reducida y poco intrusiva.
- Guía de audio opcional cuando el contenido la incluya.
- Temporizador solo cuando la duración sea relevante.
- Controles grandes y discretos.
- Movimiento ambiental lento y posibilidad de permanecer en silencio.
- Reproducir, pausar y reanudar el audio sin perder el estado.

#### Ejercicio cotidiano

- Propósito concreto.
- Instrucciones aplicables fuera de la aplicación.
- Sugerencia de contexto o momento, cuando el contenido lo indique.
- Posibilidad de salir y regresar sin perder el estado.
- Registro posterior de la experiencia.

#### Diario o integración

- Preguntas abiertas y escritura libre.
- Guardado progresivo, si la solución de persistencia lo permite.
- Consulta posterior de las respuestas.
- Sin respuestas obligatorias ni valoración del contenido escrito.

#### Experiencia audiovisual

- Audio o vídeo como elemento principal.
- Controles accesibles.
- Subtítulos cuando corresponda.
- Transición clara hacia la reflexión posterior, si existe.

### 7.4. Secuencia de referencia

El patrón general será:

**Preparación → Experiencia → Integración**

Es una secuencia flexible, no una plantilla rígida. Una enseñanza puede comenzar directamente con el contenido; una práctica contemplativa puede dedicar más espacio a la preparación y al silencio; un ejercicio cotidiano puede terminar con una reflexión diferida.

### 7.5. Ejemplo de referencia: Muladhara — Día 5

El Día 5 se utiliza como caso real para comprobar que la estructura común puede alojar contenido concreto sin forzar su naturaleza.

Secuencia de contenido documentada:

1. Contexto, título e intención.
2. Introducción.
3. Enseñanzas filosóficas.
4. Práctica correspondiente al nivel elegido.
5. Afirmación del día.
6. Diario de Conciencia.
7. Reto de Conciencia.
8. Integración y cierre.

El nivel seleccionado se mantiene durante el Programa 1, salvo cambio voluntario de la persona. La pantalla muestra únicamente el contenido correspondiente al nivel activo.

Duraciones de referencia para este día:

| Nivel | Duración aproximada | Meditación |
|---|---:|---|
| Principiante | 5 minutos | No incluye meditación formal. |
| Medio | 10 minutos | 2 minutos. |
| Avanzado | 20 minutos | 5 minutos. |
| Experto | 25–30 minutos | 15 minutos en el contenido de referencia del Día 5. |

El selector de nivel no debe reaparecer como requisito diario. Debe mostrarse el nivel activo y ofrecerse un acceso para cambiarlo voluntariamente.

### 7.6. Estados independientes

La interfaz debe mantener separados los siguientes estados:

- **Nivel seleccionado:** preferencia de profundidad para el programa.
- **Audio:** no iniciado, reproduciendo, pausado o finalizado, según corresponda.
- **Reflexión/diario:** contenido escrito y estado de guardado.
- **Reto:** pendiente o marcado como realizado por la persona.
- **Día:** no iniciado, en curso o marcado como completado, de acuerdo con las acciones registradas.

No se debe inferir que el día está completado por haber reproducido el audio, guardado una reflexión o marcado el reto como realizado. Tampoco se debe exigir que todos los bloques estén completados para que la persona pueda decidir marcar el día como completado.

## 8. Universo visual y lenguaje audiovisual

### 8.1. Identidad de cada programa

Cada programa debe contar con un universo visual propio que exprese su identidad simbólica y temática. El universo se introduce en la Home y acompaña la experiencia de actividad mediante imágenes, fondos, detalles gráficos y transiciones.

Muladhara establece la primera referencia artística: **El despertar de la raíz**. Su propuesta se basa en un árbol ancestral de raíces expuestas, roca, valle montañoso, amanecer y bruma. La paleta combina carmesí, granate, terracota, piedra, musgo y oro mineral.

La dirección artística específica de Muladhara se desarrolla en el documento de propuesta visual correspondiente y en DOC-03.1. No debe extrapolarse automáticamente su paleta o iconografía a los demás chakras.

### 8.2. Movimiento

El movimiento debe reforzar la sensación de presencia y profundidad, no distraer.

Referencias para Muladhara:

- Aproximación de cámara lenta.
- Bruma desplazándose entre raíces y rocas.
- Partículas discretas en haces de luz.
- Pulso cálido bajo la corteza.
- Respiración lumínica suave en los elementos simbólicos.

Durante lectura, introspección, meditación y escritura, la interfaz puede reducir el movimiento, el contraste ambiental y la complejidad del fondo.

### 8.3. Imagen, animación y contenido

La dirección visual puede combinar imágenes maestras, texturas, capas gráficas y efectos animados. La tecnología concreta para producir y ejecutar estos recursos se definirá en DOC-06.

Como criterio de experiencia:

- La imagen estática debe ofrecer una composición completa y atractiva por sí misma.
- Los efectos se incorporan progresivamente y no deben ser imprescindibles para comprender la pantalla.
- Los recursos deben optimizarse para Android, rendimiento, batería y tiempos de carga.
- Se debe contemplar una alternativa con movimiento reducido.
- Los textos y controles deben mantener contraste y legibilidad sobre cualquier escena.

### 8.4. Coherencia entre programas

Los siete universos deben sentirse distintos, pero pertenecer a la misma aplicación. Se propone compartir reglas de composición, tratamiento de luz, calidad visual, tipografía, transiciones y jerarquía de interfaz, adaptando paletas, escenarios y símbolos a cada programa.

## 9. Sistema de estados y representación del progreso

### 9.1. Estados visibles

La experiencia podrá representar, como mínimo, los siguientes estados informativos:

- Sin actividad registrada.
- Día iniciado o en curso.
- Día marcado como completado.
- Programa con actividad registrada.
- Programa marcado como completado por la persona usuaria.

La lista es una propuesta de representación UX alineada con DOC-04 y DOC-05. La definición técnica final de los estados y su persistencia corresponde a los documentos funcionales y técnicos.

### 9.2. Reglas de presentación

- Mostrar siempre estados respaldados por datos.
- No mostrar porcentajes o contadores estimados como si fueran datos reales.
- No presentar los programas futuros como bloqueados.
- No utilizar rachas, penalizaciones o mensajes que culpabilicen por una pausa.
- No convertir el progreso en una puntuación espiritual o una clasificación de personas.
- Utilizar etiquetas, formas o iconos además del color para comunicar estados.

### 9.3. Libertad de recorrido

El mapa puede mostrar el orden recomendado y el estado de cada programa, pero debe permitir acceder a todos ellos. La Home puede sugerir una continuación a partir del historial, siempre como ayuda contextual y no como única acción posible.

## 10. Accesibilidad, legibilidad y comodidad

Criterios generales para las pantallas:

- Tipografía legible y jerarquía clara en tamaños móviles.
- Contraste suficiente entre texto, controles e imagen de fondo.
- No depender exclusivamente del color para comunicar información.
- Áreas táctiles adecuadas para Android.
- Controles de audio y vídeo fáciles de localizar y utilizar.
- Posibilidad de reducir o desactivar movimiento ambiental.
- No ocultar instrucciones esenciales dentro de animaciones.
- Evitar transiciones rápidas, destellos o estímulos innecesarios.
- Permitir abandonar una experiencia y retomarla sin perder el estado que deba conservarse.
- Respetar los ajustes de accesibilidad del sistema operativo cuando sea posible.

## 11. Rendimiento percibido y comportamiento visual

La riqueza visual debe convivir con una experiencia fluida y fiable.

Criterios de experiencia:

- Presentar primero una composición estática optimizada y activar efectos secundarios de forma progresiva.
- Evitar que una animación bloquee la navegación o la lectura.
- Mantener alternativas visuales cuando un recurso audiovisual no esté disponible.
- No iniciar sonidos de forma inesperada.
- Permitir que la persona controle la reproducción de audio y vídeo.
- Reducir efectos durante prácticas que requieren atención sostenida.

La elección de formatos, librerías, técnicas de renderizado, caché y estrategias de carga pertenece a DOC-06.

## 12. Criterios de validación UX

La experiencia se considerará coherente con esta primera definición cuando:

1. La Home se perciba como portal de entrada a un viaje interior y no como dashboard de hábitos.
2. El universo visual del programa activo tenga protagonismo sin perjudicar la legibilidad.
3. Los siete programas se presenten en su orden pedagógico y sean accesibles sin bloqueos.
4. La Home permita identificar dónde está la persona, qué puede retomar y qué otros caminos tiene disponibles.
5. Las tres dimensiones se presenten como lentes transversales y no como progresiones paralelas.
6. La pantalla de actividad se adapte al tipo de contenido.
7. La estructura Preparación → Experiencia → Integración funcione como patrón flexible.
8. El nivel activo sea visible y el contenido mostrado corresponda únicamente a ese nivel.
9. Diario, audio, reto y finalización del día mantengan estados independientes.
10. La interfaz respete el ritmo personal y no utilice presión, penalizaciones ni puntuaciones de valor espiritual.
11. La calidad visual no comprometa rendimiento, accesibilidad ni comodidad.

## 13. Cuestiones pendientes

Esta primera versión define la estructura de experiencia, pero deja abiertos algunos aspectos que requieren concreción antes de cerrar wireframes y especificaciones de implementación:

- Contenido exacto, organización y capacidades de la Biblioteca.
- Función concreta de las tres dimensiones: categorías, filtros, colecciones u otro patrón de exploración.
- Criterio para elegir qué programa o día se presenta como continuación sugerida cuando existen varios contenidos en curso o consultados.
- Catálogo definitivo de tipos de actividad que entrarán en la primera versión.
- Qué actividades tendrán duración fija, sugerida o no mostrarán temporizador.
- Comportamiento detallado de guardado, edición y consulta del Diario en cada pantalla.
- Tratamiento de contenidos audiovisuales sin conexión y estados de carga o error.
- Wireframes detallados, dimensiones, componentes y especificaciones visuales de cada variante de actividad.
- Comportamiento de ajustes de movimiento reducido y preferencias audiovisuales.

Estas cuestiones no deben reabrir decisiones ya tomadas sobre la autonomía de la persona usuaria, el recorrido de siete programas, los 21 días por programa o la existencia de cuatro niveles.

## 14. Referencias de diseño

Las siguientes propuestas constituyen la base visual y de interacción de esta versión:

1. **Propuesta Home — Camino de Conciencia, versión 1.2** — [`docs/design/proposals/v1.2/Propuesta_Home_Camino_de_Conciencia.pdf`](../design/proposals/v1.2/Propuesta_Home_Camino_de_Conciencia.pdf) (índice: [`proposals/v1.2/README.md`](../design/proposals/v1.2/README.md)). Define la Home como portal del viaje interior, el universo activo, el mapa de siete programas, la tarjeta de práctica o continuación, las tres dimensiones y la navegación inferior.
2. **Propuesta Pantalla de Actividad — Camino de Conciencia, versión 1.2** — [`docs/design/proposals/v1.2/Propuesta_Pantalla_Actividad_Camino_de_Conciencia.pdf`](../design/proposals/v1.2/Propuesta_Pantalla_Actividad_Camino_de_Conciencia.pdf). Define la experiencia como un espacio adaptable al tipo de actividad, con contexto, núcleo variable, acompañamiento, integración y cierre.
3. **Propuesta visual Muladhara — Camino de Conciencia, versión 1.2** — *fichero pendiente en repositorio*; cuando se incorpore, ubicarlo en `docs/design/proposals/v1.2/` y actualizar el índice. Define la primera referencia artística del universo Muladhara y su adaptación al Día 5.

Las dos primeras propuestas han recibido una valoración muy positiva del cliente y se conservan como referencias principales para la evolución del diseño. La tercera aporta la dirección artística específica del primer programa.

**Nota sobre recuentos en artefactos v1.2:** los PDF y mockups en `docs/design/proposals/v1.2/` pueden mencionar 25 experiencias o progreso 1/25. El modelo vigente es **21 días por programa**; la dirección visual y de interacción de esas propuestas sigue válida, pero copy, steppers y contadores deben alinearse con 21 (ver índice de diseño).

## 15. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-11 | Primera versión del documento. Integra las propuestas de Home y Pantalla de Actividad v1.2, la dirección visual de Muladhara, la estructura de siete programas y 21 días, los cuatro niveles y el principio de autonomía de la persona usuaria. |

---

**Fin de DOC-07 — Experiencia e interacción v0.1**
