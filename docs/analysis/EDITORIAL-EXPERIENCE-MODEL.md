# Modelo de experiencia secuencial de las jornadas

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Tipo** | Modelo editorial de experiencia secuencial |
| **Versión** | 1.0 |
| **Fecha** | 2026-12-21 |
| **Fuentes** | [`CONTENT-DATABASE-AUDIT.md`](CONTENT-DATABASE-AUDIT.md); base de datos editorial de 2026-12-21 (28 jornadas, 498 bloques); DOC-02 §4–§5; resolución editorial D1–D21 |
| **Alcance** | Muladhara días 1–21 y Svadhisthana días 1–7, las 4 modalidades de cada jornada |
| **Estado** | Decisiones de producto y criterio editorial aprobados. Gramática editorial 1.0 |
| **Restricción** | No se modificó base de datos, esquema, seeds, API ni aplicación. La resolución debe poder revisarse antes de consolidar cambios estructurales |

Este documento distingue tres planos:

- **Observado:** lo que hay hoy en base y cómo lo muestra la app.
- **Adoptado:** gramática, fases, descomposición y recorridos tras la resolución D1–D21.
- **Pendiente editorial:** ausencias de la fuente que no se inventan (meditaciones sin guion, cierres no suministrados, audios no entregados).

No se inventa contenido. Cada paso apunta a uno o varios identificadores originales.

Los identificadores de jornada y bloque cambian cada vez que se ejecuta `pnpm db:seed`. Los IDs de este documento corresponden a la consulta del 2026-12-21 usada para reanalizar el corpus. La auditoría puede citar IDs de un seed anterior del mismo día; el contenido es el mismo.

La clasificación pedagógica (tipo y fase) se mantiene distinta de la presentación visual (cabecera, anexo, agrupación interna de un paso).

---

## 1. Principio rector

Camino de Conciencia no debe comportarse como un lector de artículos ni como una aplicación de tareas pendientes.

Cada jornada es una experiencia de aprendizaje y autoconocimiento que combina comprensión, experimentación e integración personal.

La persona debe poder comprender qué está explorando, recibir orientación sin sentirse dirigida en exceso, experimentar por sí misma, reflexionar sobre lo vivido, integrar lo aprendido en su vida cotidiana y avanzar a su propio ritmo.

El sistema ofrece estructura sin imponer un itinerario rígido. **La estructura acompaña al usuario; no decide por él.**

### 1.1. Reglas generales

1. Un paso representa una intención pedagógica diferenciada.
2. No se divide un bloque únicamente porque sea largo.
3. No se fusionan actividades diferentes solo para reducir el número de pasos.
4. No se inventa contenido para completar una jornada.
5. No se crean pasos vacíos para mantener una plantilla uniforme.
6. Las referencias y recursos complementarios no tienen que convertirse en pasos.
7. Las fases son agrupaciones semánticas, no etapas obligatorias ni estados de una máquina de progresión.
8. Todo contenido transformado conserva trazabilidad a su fuente original.
9. El usuario conserva el control de su ritmo y de su recorrido.

### 1.2. Resumen del corpus

Las jornadas actuales se presentan como una pila de bloques de texto. El contenido ya tiene intenciones pedagógicas distintas: orientar, enseñar, practicar, meditar, reflexionar, escribir, integrar y cerrar.

**Unidad fundamental:** el paso con una intención pedagógica clara.

**Catálogo editorial 1.0:** diez tipos. No se añade `INTRODUCTION`, `REFERENCE`, `AUDIO`, `VIDEO` ni `STORY`.

**Cinco momentos:** preparar, comprender, experimentar, integrar y cerrar. Una jornada puede omitir fases. No se crean fases vacías ni pasos artificiales.

Hay **tres familias de recorrido**, no una plantilla única:

- **Muladhara día 1:** cada modalidad es un contenido distinto. Sin diario compartido, sin cierre, sin ficha de programa.
- **Muladhara días 2–21:** bloques compartidos + práctica y meditación del nivel. Hay diario. El cierre, la idea central y las referencias faltan en los días 2, 3, 6, 8 y 10. En los días 13–20 la meditación no tiene guion.
- **Svadhisthana días 1–7:** misma lógica de contenido compartido, con etapa propia, enseñanza central y cierre en los siete días.

Cobertura actual: **28 de 147** jornadas del catálogo (19,0 %). El modelo se vuelve a pasar cuando entren Svadhisthana 8–21 u otro programa. Las 147 jornadas no quedan obligadas a una plantilla rígida.

---

## 2. Catálogo editorial 1.0

| Código | Función |
|---|---|
| `ORIENTATION` | Situar al usuario en el tema y propósito |
| `TEACHING` | Explicar conceptos y fundamentos |
| `EXAMPLE` | Ilustrar una idea mediante un caso desarrollado |
| `PRACTICE` | Realizar un ejercicio o actividad guiada |
| `MEDITATION` | Atención sostenida o contemplación |
| `REFLECTION` | Observar y tomar conciencia |
| `JOURNAL` | Elaborar por escrito una experiencia personal |
| `INTEGRATION` | Trasladar el aprendizaje a la vida cotidiana |
| `AFFIRMATION` | Expresar y anclar una afirmación personal |
| `CLOSING` | Recoger y concluir la jornada |

El catálogo podrá evolucionar si nuevas jornadas revelan una intención pedagógica que no encaje razonablemente en estos tipos.

### 2.1. Contenidos que no se convierten en tipo

| Contenido observado | Tratamiento adoptado | Motivo |
|---|---|---|
| Ficha «Programa 1 · Muladhara» / «Programa 2 · Svadhisthana» | Cabecera o identificación visual de la jornada | D1: no es un paso. Es contexto permanente |
| Nombre de etapa como dato de catálogo | Cabecera | D1: no ocupa navegación |
| Cuerpo orientador de «Etapa · …» en Svadhisthana | Sección interna del paso `ORIENTATION` | El texto orienta la jornada; no es ficha administrativa. No crea un paso propio |
| Tema, objetivo e idea central | Un único paso `ORIENTATION` | D2 |
| Introducción (Muladhara 2–21) | `TEACHING` | D15: explica el tema |
| Referencias y fuentes | Material complementario de las enseñanzas | D3: no son pasos |
| Audio, vídeo, imagen | Formato o recurso del bloque | El medio no es la función |
| Placeholder «audio pendiente» (Svadhisthana) | Estado del recurso del paso `MEDITATION` | El bloque específico sigue siendo la meditación canónica |
| Línea de duración/tema (Muladhara 13–20) | Registro original conservado; fuera del recorrido visible | D17: no hay experiencia guiada suficiente |
| Indagación / investigación personal | `JOURNAL`, `REFLECTION` o `PRACTICE` según la actividad | D16, D9, D20 |
| Dos tradiciones en «Enseñanzas filosóficas» | Un `TEACHING` | Sigue siendo enseñanza |
| «Plantar un árbol» (Muladhara 21 experto) | `INTEGRATION` extraído de la práctica | D19 |
| Tres medios de demo en la afirmación de Muladhara día 1 principiante | Fuera del recorrido pedagógico | D13: fixtures técnicos, no material editorial |

### 2.2. Correspondencia con el `kind` actual

| `kind` almacenado | Tipo adoptado habitual | Excepciones |
|---|---|---|
| `teaching` | `TEACHING` u `ORIENTATION` | Programa y etapa: cabecera o sección de orientación, no paso propio. Svadhisthana día 3: `EXAMPLE` + `TEACHING`. Introducción MUL 2–21: `TEACHING` |
| `practice` | `PRACTICE` | SVA medio/avanzado: dividir en `PRACTICE` + `JOURNAL`; la meditación anunciada no crea un segundo paso. MUL 2–21: las preguntas permanecen en la actividad salvo que cambie la intención. Día 21: extraer escritura y, en experto, `INTEGRATION` |
| `meditation` | `MEDITATION` | MUL 13–20: no se muestra como paso disponible hasta tener guion |
| `affirmation` | `AFFIRMATION` | Siempre en INTEGRAR (D10) |
| `challenge` | `INTEGRATION` | El mapa escrito de Muladhara día 1 experto es `INTEGRATION` (D8) |
| `other` | `REFLECTION`, `JOURNAL` o `CLOSING` | Referencias: complemento, no paso. Diario MUL y SVA: `JOURNAL` aunque tenga una sola pregunta (D20) |

---

## 3. Fases editoriales

Las fases agrupan la experiencia. No son tipos de bloque ni estados de progresión.

| Fase | Tipos asociados | Propósito |
|---|---|---|
| `PREPARAR` | `ORIENTATION` | Situar y orientar |
| `COMPRENDER` | `TEACHING`, `EXAMPLE` | Entender el tema |
| `EXPERIMENTAR` | `PRACTICE`, `MEDITATION`, `REFLECTION` | Vivir y observar |
| `INTEGRAR` | `JOURNAL`, `INTEGRATION`, `AFFIRMATION` | Interiorizar y aplicar |
| `CERRAR` | `CLOSING` | Concluir |

Reglas de fase:

- Una fase puede tener uno o varios pasos.
- Una jornada puede omitir fases.
- No se crean fases vacías ni pasos artificiales para completar la estructura.
- El orden editorial es PREPARAR → COMPRENDER → EXPERIMENTAR → INTEGRAR → CERRAR.
- Ese orden reorganiza Muladhara 2–21 y Svadhisthana respecto al `sortOrder` actual, donde la práctica aparece después del diario, el reto y, cuando existe, el cierre.
- La afirmación YO SOY pertenece siempre a INTEGRAR. No pasa a CERRAR cuando falta el mensaje de cierre (D10, D18).
- CERRAR solo aparece cuando existe un mensaje de cierre en la fuente.
- La persona puede desplazarse libremente entre fases y pasos.

### 3.1. Orden adoptado frente a orden observado

**Observado en la app, Muladhara 2–21 o Svadhisthana medio:**  
ficha → enseñanza → afirmación → diario → reto → [cierre → referencias] → práctica → meditación.

**Adoptado:**  
cabecera de programa/etapa → PREPARAR (orientación) → COMPRENDER → EXPERIMENTAR (práctica, meditación si hay experiencia real, reflexión) → INTEGRAR (diario, reto, afirmación) → CERRAR si existe.  
Las referencias quedan como anexo consultable.

Motivo: la práctica y la meditación son la experiencia del día. El diario y el reto recogen lo vivido. La afirmación ancla. El cierre despide cuando la fuente lo trae.

---

## 4. Características de cada tipo

Características **comunes a todos los pasos**:

- Identificador de paso en el recorrido.
- Tipo del catálogo.
- Fase a la que pertenece.
- Orden dentro del recorrido.
- Título que describe la experiencia, no la categoría técnica.
- Cuerpo o fragmentos del contenido original.
- Modalidad o marca de compartido.
- Trazabilidad al bloque o bloques originales.
- Formato de presentación.
- Recursos asociados, si existen.
- Duración, si el original la indica.
- Si pide interacción.

La presentación visual puede agrupar secciones dentro de un paso, mostrar contexto en cabecera o dejar un recurso en anexo. Eso no cambia el tipo pedagógico.

### 4.1. ORIENTATION

| Campo | Definición |
|---|---|
| Código | `ORIENTATION` |
| Nombre | Orientación |
| Propósito | Presentar tema, objetivo e idea central de la jornada |
| Usar cuando | El texto sitúa el día o declara qué se va a explorar |
| No usar cuando | El texto explica el concepto: eso es `TEACHING`. La ficha de programa y etapa va a la cabecera |
| Características | Un solo paso con secciones internas: tema, objetivo e idea central cuando exista. En Svadhisthana puede incluir el párrafo orientador de la etapa |
| Formatos | `TEXT`, `RICH_TEXT` |
| Interacción | No, salvo continuar |
| Duración | No suele tenerla |
| Multimedia | Posible imagen de programa en cabecera; hoy no hay imagen pedagógica |
| Ejemplo real | `cmxxg8mgf00059bvklq2832r9` + `cmxxg8mgf00069bvkealedwro` — tema y objetivo de Muladhara día 2, agrupados |

### 4.2. TEACHING

| Campo | Definición |
|---|---|
| Código | `TEACHING` |
| Nombre | Enseñanza |
| Propósito | Explicar conceptos, fundamentos y perspectivas |
| Usar cuando | El texto desarrolla el tema, con o sin fuentes. Incluye la Introducción de Muladhara 2–21 y las listas explicativas que no piden una actividad |
| No usar cuando | El texto pide hacer una actividad o solo ilustra con un caso desarrollado |
| Características | Una intención: comprender. Puede incluir un ejemplo breve. Las fuentes pueden consultarse como complemento |
| Formatos | `TEXT`, `RICH_TEXT`; `AUDIO` futuro si se narra la enseñanza |
| Interacción | Lectura; continuar |
| Duración | Opcional |
| Multimedia | Imagen o audio de apoyo, no como función |
| Ejemplo real | `cmxxg8mgf00079bvkp5ggzl4x` — Introducción de Muladhara día 2 |

### 4.3. EXAMPLE

| Campo | Definición |
|---|---|
| Código | `EXAMPLE` |
| Nombre | Ejemplo |
| Propósito | Ilustrar una enseñanza con una situación, analogía o caso desarrollado |
| Usar cuando | El ejemplo tiene desarrollo y función didáctica autónoma |
| No usar cuando | Es una frase ilustrativa dentro de un párrafo («Por ejemplo…») |
| Características | Situación reconocible; vínculo explícito con la enseñanza; aparece en COMPRENDER, después de la enseñanza que ilustra |
| Formatos | `TEXT`, `RICH_TEXT`, `IMAGE` |
| Interacción | Lectura |
| Duración | No |
| Multimedia | Imagen posible; hoy no hay |
| Ejemplo real | `cmxxg8rw600fa9bvk70b8kzm7` — «Imagina que envías un mensaje…» (hoy embebido en la enseñanza de Svadhisthana día 3) |

En las 20 jornadas de Muladhara 2–21 hay ilustraciones breves dentro de las enseñanzas. Ninguna alcanza el desarrollo del mensaje sin respuesta. No hay `EXAMPLE` autónomo en Muladhara con el corpus actual.

### 4.4. PRACTICE

| Campo | Definición |
|---|---|
| Código | `PRACTICE` |
| Nombre | Práctica |
| Propósito | Actividad guiada y participativa, distinta de la meditación formal |
| Usar cuando | Hay pasos, observación dirigida o un ejercicio con objetivo |
| No usar cuando | La actividad es contemplación sostenida (`MEDITATION`), escritura diferenciada (`JOURNAL`) o solo toma de conciencia (`REFLECTION`) |
| Características | Objetivo; pasos; duración si existe. Las preguntas que guían la observación durante el ejercicio permanecen aquí. Las instrucciones internas de una misma práctica pueden permanecer juntas |
| Formatos | `TEXT`, `INTERACTIVE` (pasos), `AUDIO` si la guía es hablada |
| Interacción | Sí: realizar los pasos |
| Duración | Frecuente (5, 10, 20, 25–30 min) |
| Multimedia | Audio o vídeo de guía |
| Ejemplo real | `cmxxg8msf000q9bvkgcb256hc` — «Ejercicio: volver al presente» |

### 4.5. MEDITATION

| Campo | Definición |
|---|---|
| Código | `MEDITATION` |
| Nombre | Meditación |
| Propósito | Experiencia contemplativa guiada |
| Usar cuando | El texto o el audio propone sostener la atención y ofrece una experiencia real |
| No usar cuando | Solo hay una línea que anuncia duración y tema, sin guía. Tampoco cuando la práctica solo anuncia una meditación que ya existe en un bloque propio |
| Características | Duración; instrucciones o audio; aviso de cuidado si el original lo trae. El bloque `meditation` es la referencia canónica cuando la práctica duplica el anuncio |
| Formatos | `TEXT`, `AUDIO`; `VIDEO` posible |
| Interacción | Reproducir, pausar, continuar; o seguir el texto |
| Duración | Sí: 2, 5, 15, 15–20 min en el corpus |
| Multimedia | El audio es el formato natural cuando exista. Hoy ninguna meditación de Muladhara 2–21 ni de Svadhisthana tiene archivo |
| Ejemplo real | `cmxxg8msi001w9bvkhzayd7op` — meditación guiada de 2 minutos de Muladhara día 4, con guion en texto |

### 4.6. REFLECTION

| Campo | Definición |
|---|---|
| Código | `REFLECTION` |
| Nombre | Reflexión |
| Propósito | Preguntas para observar y tomar conciencia |
| Usar cuando | La actividad principal es detenerse y observar lo que se piensa o siente, sin que la escritura sea la actividad principal |
| No usar cuando | El original pide elaborar por escrito la experiencia (`JOURNAL`), o las preguntas solo guían un ejercicio (`PRACTICE`) |
| Características | Preguntas abiertas; sin respuesta correcta. La persistencia técnica de una respuesta no decide el tipo |
| Formatos | `TEXT`; `FORM` opcional |
| Interacción | Pensar; opcionalmente escribir |
| Duración | A veces |
| Multimedia | No necesaria |
| Ejemplo real | `cmxxg8msf000r9bvklkcagi4v` — «¿Estoy viviendo principalmente el momento presente…?» |

### 4.7. JOURNAL

| Campo | Definición |
|---|---|
| Código | `JOURNAL` |
| Nombre | Diario |
| Propósito | Elaborar por escrito una experiencia, descubrimiento o aprendizaje personal |
| Usar cuando | El original pide escribir. Incluye el diario de conciencia, la escritura al final de una práctica y un diario de una sola pregunta |
| No usar cuando | La pregunta es solo para pensar u observar, sin que la escritura sea la actividad principal |
| Características | Consignas de escritura; una o varias preguntas. El número de preguntas no determina el tipo. La persistencia técnica es independiente de esta clasificación |
| Formatos | `FORM`, `TEXT` |
| Interacción | Sí: escribir |
| Duración | A veces |
| Multimedia | No |
| Ejemplo real | `cmxxg8mgf000a9bvkd2loxuof` — Diario de conciencia, Muladhara día 2 |

### 4.8. INTEGRATION

| Campo | Definición |
|---|---|
| Código | `INTEGRATION` |
| Nombre | Integración |
| Propósito | Aplicar el aprendizaje a la vida cotidiana o construir una representación personal del trabajo |
| Usar cuando | Hay un reto, una pausa durante el día, un compromiso o un trabajo de integración como el mapa de seguridad |
| No usar cuando | La actividad ocurre solo en el momento de la sesión (`PRACTICE`) o es escritura de diario (`JOURNAL`) |
| Características | Consigna para fuera de la pantalla o para un trabajo que se desarrolla a lo largo del día |
| Formatos | `TEXT`, `INTERACTIVE` (marcar reto) |
| Interacción | Realizar durante el día; la app ya permite marcar el reto |
| Duración | «Durante el día», no una sesión cerrada |
| Multimedia | No necesaria |
| Ejemplo real | `cmxxg8rw600ee9bvkwrwjwjpi` — «Tres pausas de conciencia emocional» |

### 4.9. AFFIRMATION

| Campo | Definición |
|---|---|
| Código | `AFFIRMATION` |
| Nombre | Afirmación |
| Propósito | Fórmula breve para reconocer, expresar y anclar personalmente lo trabajado |
| Usar cuando | El texto es la afirmación del día o de la modalidad |
| No usar cuando | El texto es una síntesis narrativa: eso es `CLOSING`. La afirmación no sustituye al cierre |
| Características | Primera persona; breve; relacionada con el tema. Fase: siempre INTEGRAR |
| Formatos | `TEXT`; `AUDIO` futuro |
| Interacción | Leer o repetir; continuar |
| Duración | No |
| Multimedia | Audio posible. Los tres archivos actuales de Muladhara principiante son demo y no viajan con la afirmación |
| Ejemplo real | `cmxxg8msf000s9bvkznwa23vy` |

### 4.10. CLOSING

| Campo | Definición |
|---|---|
| Código | `CLOSING` |
| Nombre | Cierre |
| Propósito | Síntesis y conclusión editorial de la jornada |
| Usar cuando | Existe un mensaje de cierre en el original |
| No usar cuando | No hay texto de cierre. No se redacta uno nuevo ni se reutiliza la afirmación YO SOY |
| Características | Recoge el sentido del día; no introduce práctica nueva. El cierre de Muladhara día 21 anuncia Svadhisthana |
| Formatos | `TEXT`, `RICH_TEXT` |
| Interacción | Lectura; marcar día completado puede vivir fuera del bloque |
| Duración | No |
| Multimedia | No necesaria |
| Ejemplo real | `cmxxg8rw600ef9bvknwqqo7p7` — «Hoy hemos iniciado el recorrido por nuestro mundo emocional.» |

---

## 5. Criterios de atomicidad y descomposición

### 5.1. Preguntas para decidir una división

1. ¿Cambia la actividad que realiza la persona?
2. ¿Cambia la intención pedagógica?
3. ¿La nueva parte tiene sentido como experiencia independiente?
4. ¿Separarla mejora la comprensión o la vivencia?
5. ¿La separación evita repetir contenido?

Si la respuesta es afirmativa en los aspectos esenciales, puede justificarse una separación.

Si solo cambia el formato de presentación, la longitud o el número de instrucciones, se mantiene un único paso.

No convertir cada instrucción de una práctica en una pantalla independiente.

Un bloque original **se mantiene** si tiene una intención principal, aunque contenga listas, matices o un ejemplo breve.

No se inventan frases para rellenar el hueco entre fragmentos. No se inventa el guion de una meditación que la fuente no entrega.

Cada unidad resultante conserva el texto original que le corresponde. Si un encabezado («Duración total», «Resultado esperado») pertenece a todo el bloque compuesto, se asigna al primer paso o se conserva como metadato, sin reescribir el cuerpo.

### 5.2. Dependencias

- Un `EXAMPLE` depende de la `TEACHING` que ilustra y aparece después de ella.
- Una `MEDITATION` anunciada dentro de una práctica depende del bloque `MEDITATION` del mismo nivel, cuando ambos existen. El bloque específico es el canónico.
- Un `JOURNAL` extraído de una práctica depende de haber hecho esa práctica.
- Los bloques compartidos de Muladhara 2–21 y de Svadhisthana se definen una vez y se reutilizan en las cuatro modalidades.
- El reto extra «Plantar un árbol» depende del cierre de programa del día 21; no sustituye al reto compartido.
- Un paso `MEDITATION` visible depende de que exista contenido suficiente para una experiencia guiada.

### 5.3. Inventario de atomicidad — Muladhara día 1

| ID original | Modalidad | ¿Mantener? | Unidades | Tipos resultantes | Texto asignado | Dependencias |
|---|---|---|---|---|---|---|
| `cmxxg8msf000p9bvk3dtuvep2` | principiante | Sí | 1 | `TEACHING` | Cuerpo completo | — |
| `cmxxg8msf000q9bvkgcb256hc` | principiante | Sí | 1 | `PRACTICE` | Pasos + «Pregúntate» | D14: las 3 preguntas cierran el mismo ejercicio; hay otra `REFLECTION` después |
| `cmxxg8msf000r9bvklkcagi4v` | principiante | Sí | 1 | `REFLECTION` | Pregunta única | — |
| `cmxxg8msf000s9bvkznwa23vy` | principiante | Sí | 1 | `AFFIRMATION` | Texto YO SOY | D13: media demo fuera del paso y del recorrido |
| `cmxxg8msf000x9bvkus4gvzbl` | medio | Sí | 1 | `TEACHING` | Cuerpo completo | — |
| `cmxxg8msf000y9bvkkmnggt2y` | medio | Sí | 1 | `MEDITATION` | Guía de 2 min | Formato `TEXT` |
| `cmxxg8msf000z9bvk2fw411x4` | medio | Sí | 1 | `REFLECTION` | 3 preguntas | — |
| `cmxxg8msf00109bvk1psk9n3r` | medio | Sí | 1 | `INTEGRATION` | Pregunta cotidiana | — |
| `cmxxg8msf00119bvkf80zjyr8` | medio | Sí | 1 | `AFFIRMATION` | Mismo texto que principiante | Compartido de hecho, hoy duplicado |
| `cmxxg8msf00139bvke56x5ykc` | avanzado | Sí | 1 | `TEACHING` | Budismo + estoicismo | Dos perspectivas, una intención: enseñar |
| `cmxxg8msf00149bvkzjjkr5cx` | avanzado | Sí | 1 | `MEDITATION` | Guía de 5 min | — |
| `cmxxg8msf00159bvk8y7qg24j` | avanzado | Sí | 1 | `PRACTICE` | Ejercicio escrito de 3 situaciones | Una sola actividad guiada de la sesión; la escritura es el método del ejercicio, no un cierre añadido |
| `cmxxg8msf00169bvkgdcfpzdi` | avanzado | Sí | 1 | `REFLECTION` | Una pregunta | — |
| `cmxxg8msf00179bvkr8cio7nw` | avanzado | Sí | 1 | `AFFIRMATION` | Variante | — |
| `cmxxg8msf00199bvkahexdjpx` | experto | Sí | 1 | `TEACHING` | Marco de investigación + dos perspectivas | Las preguntas orientan; la escritura viene después |
| `cmxxg8msf001a9bvk6f1yb73x` | experto | Sí | 1 | `MEDITATION` | 15–20 min con preguntas | — |
| `cmxxg8msf001b9bvkvxmmm659` | experto | Sí | 1 | `INTEGRATION` | Mapa a lo largo del día | D8: elaboración e integración, no diario breve |
| `cmxxg8msf001c9bvkdva7slms` | experto | Sí | 1 | `JOURNAL` | Pregunta para escribir | — |
| `cmxxg8msf001d9bvkkvajni4g` | experto | Sí | 1 | `INTEGRATION` | Compromiso del día | — |
| `cmxxg8msf001e9bvkz5g8mo6t` | experto | Sí | 1 | `AFFIRMATION` | Variante | — |

### 5.4. Inventario de atomicidad — Muladhara días 2–21, bloques compartidos

Patrón común. Los IDs cambian; la decisión de atomicidad es la misma.

| Pieza compartida | ¿Paso del recorrido? | Unidades | Tipo | Notas |
|---|---|---|---|---|
| Programa 1 · Muladhara | No | 0 pasos | Cabecera | D1. El cuerpo es día y etapa de catálogo |
| Tema central | Sí, agrupado | 1 paso con objetivo e idea | `ORIENTATION` | D2 |
| Objetivo del día | Sí, agrupado | Mismo paso | `ORIENTATION` | D2 |
| Idea central | Sí, agrupada cuando existe | Mismo paso | `ORIENTATION` | D21: falta en días 2, 3, 6, 8 y 10. No se inventa ni se crea sección vacía |
| Introducción | Sí | 1 | `TEACHING` | D15 |
| Enseñanzas filosóficas | Sí | 1 | `TEACHING` | Dos perspectivas. Ejemplos breves permanecen dentro |
| Afirmación | Sí | 1 | `AFFIRMATION` | D10: siempre INTEGRAR |
| Diario de conciencia | Sí | 1 | `JOURNAL` | D20: una o varias preguntas |
| Reto de integración | Sí | 1 | `INTEGRATION` | — |
| Cierre | Sí, cuando existe | 1 | `CLOSING` | D18: falta en días 2, 3, 6, 8 y 10 |
| Referencias y fuentes | No es paso | 0 pasos | Complemento de `TEACHING` | D3. Presentes en los mismos días que el cierre |

IDs de Introducción por día:  
D2 `cmxxg8mgf00079bvkp5ggzl4x` · D3 `cmxxg8msl00299bvk58ba3z82` · D4 `cmxxg8msi001m9bvk31mgrzrb` · D5 `cmxxg8o2f002y9bvkvsrqzgqi` · D6 `cmxxg8o2f003f9bvkobjo1iee` · D7 `cmxxg8o2f00449bvkwtxvzjm5` · D8 `cmxxg8o2g004r9bvkenx6pp8z` · D9 `cmxxg8out006m9bvkf4wlys3l` · D10 `cmxxg8ous005c9bvkttmeauj1` · D11 `cmxxg8out005y9bvkj2wv0skk` · D12 `cmxxg8ouu007a9bvkfap65in5` · D13 `cmxxg8pl200879bvk1sp6kh1n` · D14 `cmxxg8pl200859bvk1mhb22ok` · D15 `cmxxg8pl2009d9bvkfmr4ogsk` · D16 `cmxxg8pl5009y9bvk86eeh3dv` · D17 `cmxxg8qbu00b69bvky79mtq38` · D18 `cmxxg8qbu00av9bvknas0rlyx` · D19 `cmxxg8qbu00b99bvk6o1242sb` · D20 `cmxxg8qbu00c79bvk22rwe0se` · D21 `cmxxg8qzn00da9bvktxinv5nm`.

### 5.5. Inventario de atomicidad — prácticas y meditaciones de Muladhara 2–21

Hay cuatro formas de práctica/meditación. El tema cambia; la decisión de atomicidad sigue la forma y D16.

Criterio D16 aplicado aquí:

- Preguntas que guían la observación durante el ejercicio, o «responde mentalmente»: permanecen en `PRACTICE`.
- Preguntas para detenerse y tomar conciencia, si constituyen otra actividad: `REFLECTION`.
- Escritura diferenciada de la experiencia: `JOURNAL`.
- «Escribe o reflexiona»: la fuente no fija la escritura como actividad principal; permanece en `PRACTICE`.
- No se extraen preguntas de forma automática.

#### Forma compacta — días 2 y 3

**Principiante, práctica 5 min:** mantener como 1 `PRACTICE`. Incluye una pregunta de reflexión al final. IDs: D2 `cmxxg8mgf000c9bvkch8trehn`, D3 `cmxxg8msl002e9bvkbfl4e5u2`.

**Medio / avanzado / experto:** la práctica es sobre todo una distribución de minutos y, a veces, una pregunta. La meditación vive en su bloque propio, con instrucción compacta. Adoptado: 1 `PRACTICE` + 1 `MEDITATION` del bloque propio. No se extrae un segundo `MEDITATION` de la línea de distribución.

| Día | Medio práctica / meditación | Avanzado | Experto |
|---|---|---|---|
| 2 | `cmxxg8mgf000e9bvk9m1raian` / `cmxxg8mgf000f9bvkw10z03cg` | `cmxxg8mgf000h9bvkooxcrkyp` / `cmxxg8mgf000i9bvk0cnedq0k` | `cmxxg8mgf000k9bvkw7kjj9sw` / `cmxxg8mgf000l9bvkirl3jdzg` |
| 3 | `cmxxg8msl002g9bvkesxamtxv` / `cmxxg8msl002h9bvkfciion0x` | `cmxxg8msl002j9bvkiqq0vbmw` / `cmxxg8msl002k9bvk8e4ojrgq` | `cmxxg8msl002m9bvkzpccu4ci` / `cmxxg8msl002n9bvk7ssxs1sc` |

#### Forma con guion — días 4, 5, 6, 7, 8, 9, 10, 11 y 12

**Principiante:** 1 `PRACTICE`. A menudo incluye una pregunta de reflexión. No hay meditación formal.

**Medio y avanzado:** la práctica anuncia lectura, ejercicio y minutos de meditación; el ejercicio trae preguntas. El bloque `meditation` trae el guion. Adoptado: `PRACTICE` (ejercicio y preguntas de observación) + `MEDITATION` del bloque propio. En el día 9 avanzado, «Escribe o reflexiona» permanece en `PRACTICE`.

**Experto:** la práctica anuncia profundización, autoindagación y meditación. Si las preguntas guían la indagación de la sesión y no piden escritura como actividad diferenciada, permanecen en `PRACTICE`. `MEDITATION` sale del bloque propio.

IDs de práctica principiante:  
D4 `cmxxg8msi001t9bvkjt9kyi4i` · D5 `cmxxg8o2f00369bvkldvc4juz` · D6 `cmxxg8o2f003n9bvkmg1v1naa` · D7 `cmxxg8o2f004b9bvk0i6ridaf` · D8 `cmxxg8o2g004w9bvkved2wcv7` · D9 `cmxxg8out006t9bvkvzoo8f78` · D10 `cmxxg8ous005h9bvktaug0816` · D11 `cmxxg8out00659bvkqocq2dmp` · D12 `cmxxg8ouu007h9bvkjsjxevq0`.

IDs medio práctica / meditación:  
D4 `cmxxg8msi001v9bvkmm3w9lar` / `cmxxg8msi001w9bvkhzayd7op`  
D5 `cmxxg8o2f00399bvkrdkws9j3` / `cmxxg8o2f003a9bvkki670hye`  
D6 `cmxxg8o2f003r9bvkjapzhote` / `cmxxg8o2f003s9bvk1l4so7xa`  
D7 `cmxxg8o2f004d9bvk21615mj7` / `cmxxg8o2f004e9bvkr5ootw7z`  
D8 `cmxxg8o2g004y9bvk9kicpa2f` / `cmxxg8o2g004z9bvk5gts1kfi`  
D9 `cmxxg8out006v9bvk0tdvbbbg` / `cmxxg8out006w9bvkv5uno0ef`  
D10 `cmxxg8ous005j9bvk0qs3g6vk` / `cmxxg8ous005k9bvk1yrzpj69`  
D11 `cmxxg8out00689bvkg9ppoeo1` / `cmxxg8out00699bvkh5cwilw0`  
D12 `cmxxg8ouu007j9bvkdaqkrxnl` / `cmxxg8ouu007k9bvkv3en7ndn`

IDs avanzado práctica / meditación:  
D4 `cmxxg8msi001y9bvk8uxzcld1` / `cmxxg8msi001z9bvkh8i1azas`  
D5 `cmxxg8o2f003g9bvkqz0mua8e` / `cmxxg8o2f003i9bvk62ca9xev`  
D6 `cmxxg8o2f003v9bvknz0f6z5a` / `cmxxg8o2f003w9bvk5ngyy9eq`  
D7 `cmxxg8o2f004g9bvkqf6nnkhd` / `cmxxg8o2g004h9bvkkxq1ld2a`  
D8 `cmxxg8o2g00519bvklqhc3mu5` / `cmxxg8o2g00529bvkqwnwyddl`  
D9 `cmxxg8out006y9bvkibvushd1` / `cmxxg8out006z9bvkph85dsmu`  
D10 `cmxxg8ous005m9bvkavkuwfwc` / `cmxxg8ous005n9bvk5wd8f8mx`  
D11 `cmxxg8out006b9bvkr2dpzu83` / `cmxxg8out006d9bvkfious1u8`  
D12 `cmxxg8ouu007m9bvk7yeeracn` / `cmxxg8ouu007n9bvk0waz9g64`

IDs experto práctica / meditación:  
D4 `cmxxg8msj00219bvk8a4dpre4` / `cmxxg8msj00229bvkbrvjdva9`  
D5 `cmxxg8o2f003o9bvko37n9npg` / `cmxxg8o2f003p9bvkqwslc660`  
D6 `cmxxg8o2f003y9bvkvtqinvmn` / `cmxxg8o2f003z9bvkkf23ndt3`  
D7 `cmxxg8o2g004j9bvkck6no6du` / `cmxxg8o2g004k9bvklui7aw23`  
D8 `cmxxg8o2g00549bvkl6390o08` / `cmxxg8o2g00559bvkixo9nkpd`  
D9 `cmxxg8out00719bvknqjbuhuu` / `cmxxg8out00729bvkkjvem6rb`  
D10 `cmxxg8ous005p9bvk5kpa102w` / `cmxxg8ous005q9bvk7yfyhz2c`  
D11 `cmxxg8out006f9bvke9j5fzl5` / `cmxxg8out006g9bvkunxwmuy3`  
D12 `cmxxg8ouu007p9bvk2l4jdobg` / `cmxxg8ouu007q9bvkvv917kyg`

#### Forma con meditación solo anunciada — días 13 a 20

La práctica se trata con el mismo criterio de atomicidad. El bloque `meditation` contiene solo la línea de duración y tema (24 bloques). D17:

- Se conservan los registros originales.
- Quedan identificados como pendientes de desarrollo editorial.
- No se incluyen en el recorrido visible hasta disponer de contenido suficiente.
- No se inventan guiones ni instrucciones.
- La mención de minutos de meditación dentro de la práctica no crea un paso `MEDITATION`.

Cuando la práctica pide escritura diferenciada, esa escritura sí se separa:

| Caso | Tratamiento |
|---|---|
| Día 13 avanzado: «escribir una decisión personal…» | `PRACTICE` + `JOURNAL` |
| Días 13–20 experto: «autoindagación escrita» + preguntas | `PRACTICE` (profundización) + `JOURNAL` (escritura de la indagación) |

IDs de práctica principiante:  
D13 `cmxxg8pl2008k9bvkgk1hq8if` · D14 `cmxxg8pl2008i9bvkh74uw4d5` · D15 `cmxxg8pl3009k9bvkf8i72ioz` · D16 `cmxxg8pl500a59bvk21vqh3d8` · D17 `cmxxg8qbu00bq9bvk0zfbw7ei` · D18 `cmxxg8qbu00bh9bvk6ucp365l` · D19 `cmxxg8qbu00br9bvkg40rjto8` · D20 `cmxxg8qbu00cq9bvkcbsusmbf`.

IDs medio práctica / meditación (meditación no visible):  
D13 `cmxxg8pl2008p9bvkar5cn62e` / `cmxxg8pl2008r9bvkywhl6y52`  
D14 `cmxxg8pl2008m9bvk1obseuf8` / `cmxxg8pl2008o9bvkcmuzl94u`  
D15 `cmxxg8pl3009m9bvkb698n9jt` / `cmxxg8pl3009n9bvkmouc9qdy`  
D16 `cmxxg8pl500a79bvk7ya3jfsz` / `cmxxg8pl500a89bvkrym0hk8p`  
D17 `cmxxg8qbu00bz9bvk8rokuien` / `cmxxg8qbu00c59bvkdcl0hprp`  
D18 `cmxxg8qbu00bs9bvk1e0ndil7` / `cmxxg8qbu00bt9bvkyd7purhb`  
D19 `cmxxg8qbu00c09bvkqczapd3c` / `cmxxg8qbu00c39bvkm2js53vo`  
D20 `cmxxg8qbu00cv9bvkv4r9cjfz` / `cmxxg8qbu00cw9bvk7ooaytap`

IDs avanzado práctica / meditación (meditación no visible):  
D13 `cmxxg8pl2008v9bvkx31wl2er` / `cmxxg8pl2008x9bvk4r4q1uv5`  
D14 `cmxxg8pl2008s9bvkbwvd3t6b` / `cmxxg8pl2008u9bvkelnat746`  
D15 `cmxxg8pl3009p9bvkdgpd3ekg` / `cmxxg8pl3009q9bvkjaz8wlpx`  
D16 `cmxxg8pl500aa9bvkiw03js6h` / `cmxxg8pl500ab9bvkwcw1knql`  
D17 `cmxxg8qbu00cf9bvkyclcgznt` / `cmxxg8qbu00cj9bvko8ad3n2f`  
D18 `cmxxg8qbu00c19bvk18eem780` / `cmxxg8qbu00c69bvk1ztzn0n1`  
D19 `cmxxg8qbu00cd9bvkgvgvo8ex` / `cmxxg8qbu00cg9bvk3x202rrp`  
D20 `cmxxg8qbu00cy9bvkft7zlur8` / `cmxxg8qbu00cz9bvkjfikhmqb`

IDs experto práctica / meditación (meditación no visible):  
D13 `cmxxg8pl200919bvk64quxz3u` / `cmxxg8pl200929bvku05l1fb1`  
D14 `cmxxg8pl2008y9bvkbav7lolx` / `cmxxg8pl2008z9bvkb3mqkssd`  
D15 `cmxxg8pl4009s9bvkk4d23ze3` / `cmxxg8pl4009t9bvkrgkcw01i`  
D16 `cmxxg8pl500ad9bvk56pe86kq` / `cmxxg8pl500ae9bvk4ebb6r3c`  
D17 `cmxxg8qbu00cr9bvk4pxqd8rn` / `cmxxg8qbu00ct9bvk6kbawveu`  
D18 `cmxxg8qbu00ch9bvktgys6yj5` / `cmxxg8qbu00ck9bvkhk2k32f1`  
D19 `cmxxg8qbu00cp9bvk5hliqfzd` / `cmxxg8qbu00cs9bvk14zksfun`  
D20 `cmxxg8qbu00d19bvkkud4y1n6` / `cmxxg8qbu00d29bvkwfner3jt`

#### Forma de cierre de programa — día 21

El seed ya separó la meditación de la práctica. Quedan otras intenciones dentro de la práctica.

| Modalidad | ID práctica | ¿Mantener? | Unidades adoptadas | ID meditación |
|---|---|---|---|---|
| Principiante | `cmxxg8qzn00dh9bvkgvfmunb9` | Sí | 1 `PRACTICE` (pasos + pregunta de reflexión) | — |
| Medio | `cmxxg8qzn00dj9bvk7r2tcwly` | Dividir | `PRACTICE` (revisión) + `JOURNAL` («Escribe una respuesta…») | `cmxxg8qzn00dk9bvkqozqpn5z` |
| Avanzado | `cmxxg8qzn00dm9bvka3x1edw0` | Dividir | `PRACTICE` (autoindagación) + `JOURNAL` (escribir tres aprendizajes) | `cmxxg8qzn00dn9bvkza3zw9zl` |
| Experto | `cmxxg8qzn00dp9bvk97214iqv` | Dividir | `PRACTICE` (comprensión e indagación) + `JOURNAL` (compromiso escrito) + `INTEGRATION` («Plantar un árbol») | `cmxxg8qzn00dq9bvk5kqfudx0` |

El reto extra no es un bloque `challenge` propio: el layout compartido solo muestra `practice` y `meditation` de esa modalidad. D19 lo saca de la práctica.

### 5.6. Inventario de atomicidad — Svadhisthana, bloques compartidos

Patrón común a los días 1–7. Los IDs cambian; la decisión de atomicidad es la misma, salvo el día 3.

| Pieza compartida | ¿Paso del recorrido? | Unidades | Tipo | Notas |
|---|---|---|---|---|
| Programa 2 · Svadhisthana | No | 0 pasos | Cabecera | D1 |
| Etapa · Reconocer | No como paso propio | Sección de `ORIENTATION` | `ORIENTATION` | El título de etapa va a cabecera. El cuerpo orienta la jornada y se agrupa en el paso de orientación |
| Tema central | Sí, agrupado | 1 paso | `ORIENTATION` | D2 |
| Objetivo del día | Sí, agrupado | Mismo paso | `ORIENTATION` | D2 |
| Idea central | Sí, agrupada | Mismo paso | `ORIENTATION` | Presente en los 7 días |
| Enseñanza central | Sí, salvo día 3 | 1 | `TEACHING` | Ejemplos breves de días 2 y 4 permanecen dentro |
| Enseñanza central día 3 `cmxxg8rw600fa9bvk70b8kzm7` | Dividir | 2 | `EXAMPLE` + `TEACHING` | D11. El bloque abre con el caso y sigue con la explicación. Se conserva el orden de la fuente: el ejemplo ilustra y la enseñanza lo recoge. Ambos quedan en COMPRENDER |
| Enseñanzas filosóficas | Sí | 1 | `TEACHING` | Analogía del agua del día 6 permanece dentro: es breve |
| Enseñanza central día 5 | Sí | 1 | `TEACHING` | D12: los cinco pasos se explican; no son `PRACTICE` |
| Afirmación | Sí | 1 | `AFFIRMATION` | D10: INTEGRAR |
| Diario de conciencia | Sí | 1 | `JOURNAL` | 5 preguntas + nota de guardado |
| Reto de integración | Sí | 1 | `INTEGRATION` | — |
| Cierre | Sí | 1 | `CLOSING` | — |
| Referencias y fuentes | No es paso | 0 pasos | Complemento de `TEACHING` | D3 |

IDs de enseñanza central por día:  
D1 `cmxxg8rw600e69bvkbkks1mc3` · D2 `cmxxg8rw600eg9bvkavqpb4wn` · D3 `cmxxg8rw600fa9bvk70b8kzm7` · D4 `cmxxg8rw700g39bvk3e1gbkcg` · D5 `cmxxg8smd00i69bvkaf7ui1jr` · D6 `cmxxg8smc00gx9bvk73sxjemt` · D7 `cmxxg8smc00h69bvkfm4gh4zf`.

### 5.7. Inventario de atomicidad — prácticas y meditaciones de Svadhisthana

**Principiante, práctica 5 min:** mantener como 1 `PRACTICE`. IDs: D1 `cmxxg8rw600ej9bvk8v8y8i9z`, D2 `cmxxg8rw600es9bvkmz2uf00x`, D3 `cmxxg8rw600fl9bvk3er3xhcc`, D4 `cmxxg8rw700ga9bvkfz5hv9st`, D5 `cmxxg8smd00id9bvki6bvewmb`, D6 `cmxxg8smc00hb9bvkkvtp3x74`, D7 `cmxxg8smc00hh9bvkseyo5zf0`.

**Medio, práctica 10 min:** D5. Dividir cuando cambian las actividades.

| Unidad | Fragmento original | Tipo |
|---|---|---|
| A | Observación + exploración (pasos 1–2) | `PRACTICE` |
| B | «Meditación guiada — 2 minutos. Escucha el audio…» | No crea paso. D6: se retira de la presentación de la práctica si no aporta instrucciones propias. Trazabilidad conservada |
| C | Reflexión escrita (paso 4, «Escribe…») | `JOURNAL` (D9). No depende de que la app persista la respuesta |

El bloque `meditation` del mismo nivel es el paso `MEDITATION` canónico. No se concatenan las dos redacciones.

IDs medio práctica / meditación:  
D1 `cmxxg8rw600er9bvkfwglgwn3` / `cmxxg8rw600et9bvkj0qa19mp`  
D2 `cmxxg8rw600ey9bvkm88mu0p3` / `cmxxg8rw600f09bvkl2xppmtq`  
D3 `cmxxg8rw600fn9bvkmkc2i4rk` / `cmxxg8rw600fo9bvk2eow8gmt`  
D4 `cmxxg8rw700gc9bvkqyaw44hs` / `cmxxg8rw800gd9bvk5lggugil`  
D5 `cmxxg8smd00if9bvk5zmtkb4x` / `cmxxg8smd00ig9bvk8vhm3ej0`  
D6 `cmxxg8smc00hi9bvkf1jmmptx` / `cmxxg8smc00hj9bvkf93nx6a5`  
D7 `cmxxg8smc00hm9bvk28xpgz2b` / `cmxxg8smc00ho9bvk5luqh4tj`

**Avanzado, práctica 20 min:** `PRACTICE` (autoobservación) + `JOURNAL` (integración escrita). La meditación anunciada no crea un segundo paso; el canónico es el bloque propio.

IDs:  
D1 `cmxxg8rw600ew9bvkk2fjt2x5` / `cmxxg8rw600ez9bvkbamiw56u`  
D2 `cmxxg8rw600f89bvk9uhfvqk0` / `cmxxg8rw600fb9bvkkg4jjwxu`  
D3 `cmxxg8rw600fq9bvk8la8x8go` / `cmxxg8rw600fr9bvkn6h2e2ze`  
D4 `cmxxg8rw800gf9bvkwfi849zn` / `cmxxg8rw800gg9bvk1u3dwwhg`  
D5 `cmxxg8smd00ii9bvkyxzzzsgp` / `cmxxg8smd00ij9bvkrkfy03on`  
D6 `cmxxg8smc00hn9bvk41kymbsy` / `cmxxg8smc00hp9bvklqebxvik`  
D7 `cmxxg8smc00hs9bvkgyzanyj7` / `cmxxg8smc00ht9bvk651f4jfn`

**Experto, práctica 25–30 min (días 1–6):** `PRACTICE` (comprensión filosófica e indagación) + `JOURNAL` («Escribe» / «Anota»). La meditación de 15 min permanece en su bloque propio.

IDs práctica / meditación:  
D1 `cmxxg8rw600f69bvkxkik4q8z` / `cmxxg8rw600f99bvktiseqvnp`  
D2 `cmxxg8rw600fg9bvk2ol31e6p` / `cmxxg8rw600fi9bvk95mguqxg`  
D3 `cmxxg8rw600ft9bvk1ggrwccf` / `cmxxg8rw600fu9bvk498i1293`  
D4 `cmxxg8rw800gi9bvkm6q6x8fl` / `cmxxg8rw800gj9bvknjj5fudp`  
D5 `cmxxg8smd00il9bvkmm7cbhcg` / `cmxxg8smd00im9bvk3ala6ebg`  
D6 `cmxxg8smc00hu9bvkeig0w90g` / `cmxxg8smc00hv9bvkhupmle9d`

**Experto día 7:** la práctica `cmxxg8smc00hx9bvkmq4yf2wv` tiene 3 tramos. D7: `PRACTICE` + `JOURNAL`. El tercer tramo duplica el bloque `cmxxg8smc00hy9bvknu7tq83e`. Un solo paso `MEDITATION`, con el bloque específico como canónico. La práctica conserva solo sus instrucciones propias. Trazabilidad de ambos originales.

**Meditaciones SVA:** 1 `MEDITATION` visible. El cuerpo actual es texto con aviso de audio pendiente. Eso es una carencia de recurso, no una meditación reducida a una línea de duración. Cuando exista archivo, el formato pasa a `AUDIO` sin cambiar el tipo.

Si en una revisión editorial el bloque de meditación y el anuncio de la práctica contienen instrucciones distintas, se elige el texto canónico y se preserva la información adicional pertinente. No se concatenan de forma automática.

---

## 6. Clasificación de las 28 jornadas y sus modalidades

Leyenda de interacción: `no` = leer/continuar; `sí` = hacer, escribir, reproducir o marcar.

Los bloques compartidos se listan una vez por día. Las modalidades solo añaden o sustituyen los pasos de experiencia.

Se clasificaron las 28 jornadas y las 112 modalidades. No se usó una muestra.

### 6.1. Inventario de jornadas

| Programa | Día | ID jornada | Título | Bloques | Familia |
|---|---|---|---|---|---|
| Muladhara | 1 | `cmxxg8msf000n9bvkvbktcidm` | Habitar el presente y reconocer nuestra seguridad interior | 20 | por modalidad |
| Muladhara | 2 | `cmxxg8mgf00029bvkj9k1deeh` | Escuchar el cuerpo: volver a nuestras raíces | 15 | compartido, forma breve |
| Muladhara | 3 | `cmxxg8msl00249bvk0uvyoxe1` | Reconocer nuestras necesidades: aprender a cuidarnos | 15 | compartido, forma breve |
| Muladhara | 4 | `cmxxg8msi001g9bvkqlrglaly` | Comprender el miedo: de la inseguridad a la confianza | 18 | compartido, con cierre |
| Muladhara | 5 | `cmxxg8o2f002q9bvk87n3rd2p` | Aprender a confiar en uno mismo: reconocer nuestra fuerza interior | 18 | compartido, con cierre |
| Muladhara | 6 | `cmxxg8o2f002r9bvk6wry0xm1` | Encontrar nuestro centro: mantener la estabilidad ante las dificultades | 15 | compartido, forma breve |
| Muladhara | 7 | `cmxxg8o2f00309bvksg2uknxi` | Echar raíces en el presente: aprender a habitar el aquí y ahora | 18 | compartido, con cierre |
| Muladhara | 8 | `cmxxg8o2g004m9bvkchjpoluz` | Cuestionar nuestras creencias: descubrir qué nos limita | 15 | compartido, forma breve |
| Muladhara | 9 | `cmxxg8out006c9bvkxpxkpah3` | Soltar el control: aprender a actuar sin apego | 18 | compartido, con cierre |
| Muladhara | 10 | `cmxxg8ous00579bvkaftbh4vx` | Liberarse del pasado: dejar de vivir condicionados | 15 | compartido, forma breve |
| Muladhara | 11 | `cmxxg8ous005s9bvk4t8kwvns` | Confiar en la vida: aprender a caminar sin tener todas las respuestas | 18 | compartido, con cierre |
| Muladhara | 12 | `cmxxg8out00749bvkz5yfgqty` | Construir estabilidad: el poder de los pequeños hábitos | 18 | compartido, con cierre |
| Muladhara | 13 | `cmxxg8pl1007t9bvk77z5prjo` | Responsabilidad y autonomía | 18 | compartido, meditación sin guion |
| Muladhara | 14 | `cmxxg8pl1007u9bvk3rmmglq9` | La estabilidad ante los cambios | 18 | compartido, meditación sin guion |
| Muladhara | 15 | `cmxxg8pl200949bvk45h3puec` | Vivir en coherencia: alinear nuestros pensamientos, valores y acciones | 18 | compartido, meditación sin guion |
| Muladhara | 16 | `cmxxg8pl200969bvkfys6ptov` | Sentir que pertenecemos: construir raíces sin perder nuestra individualidad | 18 | compartido, meditación sin guion |
| Muladhara | 17 | `cmxxg8qbt00ai9bvk3de1t27d` | El cuidado mutuo: aprender a dar y recibir | 18 | compartido, meditación sin guion |
| Muladhara | 18 | `cmxxg8qbt00aj9bvkypotko2o` | Reconectar con la tierra: reconocer nuestro vínculo con la naturaleza | 18 | compartido, meditación sin guion |
| Muladhara | 19 | `cmxxg8qbt00ak9bvk1cxm7u9m` | Vivir con sencillez: distinguir lo que necesitamos de lo que deseamos | 18 | compartido, meditación sin guion |
| Muladhara | 20 | `cmxxg8qbt00am9bvk81wh35li` | Mantener nuestro camino: cultivar la perseverancia y el compromiso interior | 18 | compartido, meditación sin guion |
| Muladhara | 21 | `cmxxg8qzn00d49bvk16ypr0tp` | Habitar nuestras raíces: integrar la estabilidad y la confianza interior | 18 | compartido, cierre de programa |
| Svadhisthana | 1 | `cmxxg8rw600du9bvkqi7r3bvk` | Reconocer nuestro mundo emocional: aprender a escuchar lo que sentimos | 19 | compartido |
| Svadhisthana | 2 | `cmxxg8rw600dv9bvkfrlxyni1` | Aceptar lo que sentimos: dejar de luchar contra nuestras emociones | 19 | compartido |
| Svadhisthana | 3 | `cmxxg8rw600e19bvkdidyghuz` | Comprender nuestras emociones: observar qué despierta lo que sentimos | 19 | compartido + EXAMPLE |
| Svadhisthana | 4 | `cmxxg8rw700fw9bvk65nnqm5p` | Expresar nuestras emociones: aprender a comunicar lo que sentimos | 19 | compartido |
| Svadhisthana | 5 | `cmxxg8smd00hz9bvkqcpvpjhb` | Regular nuestras emociones: aprender a responder con equilibrio | 19 | compartido |
| Svadhisthana | 6 | `cmxxg8smc00gm9bvkbftgknj4` | Reconocer nuestra vulnerabilidad: aprender a cuidarnos sin cerrarnos | 19 | compartido |
| Svadhisthana | 7 | `cmxxg8smc00go9bvkuip78o5s` | Integrar nuestro mundo emocional: reconocer y comprender nuestra experiencia interior | 19 | compartido, cierre de etapa |

### 6.2. Muladhara día 1 — `cmxxg8msf000n9bvkvbktcidm`

Contenido **no compartido**: cada modalidad tiene su propio recorrido. No hay ficha de programa. No hay `CLOSING`. La afirmación cierra INTEGRAR.

#### Principiante

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza | `cmxxg8msf000p9bvk3dtuvep2` | Leer la introducción al tema | Cuerpo completo | TEXT | — | no | Sin ORIENTATION en el original |
| EXPERIMENTAR | 2 | PRACTICE | Ejercicio: volver al presente | `cmxxg8msf000q9bvkgcb256hc` | Seguir 4 pasos y las 3 preguntas | Cuerpo completo | TEXT | — | sí | D14: preguntas internas al ejercicio |
| EXPERIMENTAR | 3 | REFLECTION | Reflexión | `cmxxg8msf000r9bvklkcagi4v` | Considerar una pregunta | Cuerpo completo | TEXT | — | sí (pensar) | — |
| INTEGRAR | 4 | AFFIRMATION | Afirmación | `cmxxg8msf000s9bvkznwa23vy` | Leer la fórmula YO SOY | Solo el texto | TEXT | — | no | D10. Sin CLOSING. D13: media demo fuera del recorrido |

#### Medio

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza | `cmxxg8msf000x9bvkus4gvzbl` | Distinguir seguridad y control | Completo | TEXT | — | no | Texto distinto al de principiante |
| EXPERIMENTAR | 2 | MEDITATION | Práctica de presencia | `cmxxg8msf000y9bvkkmnggt2y` | Atención a pies y respiración | Completo | TEXT | 2 min | sí | Sin audio |
| EXPERIMENTAR | 3 | REFLECTION | Reflexión personal | `cmxxg8msf000z9bvk2fw411x4` | Tres preguntas | Completo | TEXT | — | sí | — |
| INTEGRAR | 4 | INTEGRATION | Integración en la vida cotidiana | `cmxxg8msf00109bvk1psk9n3r` | Pregunta ante la preocupación | Completo | TEXT | durante el día | sí | — |
| INTEGRAR | 5 | AFFIRMATION | Afirmación | `cmxxg8msf00119bvkf80zjyr8` | YO SOY | Completo | TEXT | — | no | Igual que principiante. Sin CLOSING |

#### Avanzado

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza filosófica | `cmxxg8msf00139bvke56x5ykc` | Estudiar impermanencia y estoicismo | Completo | TEXT | — | no | Fuentes dentro del texto |
| EXPERIMENTAR | 2 | MEDITATION | Observar sin aferrarse | `cmxxg8msf00149bvkzjjkr5cx` | Meditación guiada en texto | Completo | TEXT | 5 min | sí | — |
| EXPERIMENTAR | 3 | PRACTICE | Ejercicio de autoconocimiento | `cmxxg8msf00159bvk8y7qg24j` | Escribir sobre 3 situaciones | Completo | TEXT | — | sí | Una actividad de sesión |
| EXPERIMENTAR | 4 | REFLECTION | Reflexión | `cmxxg8msf00169bvkgdcfpzdi` | Una pregunta | Completo | TEXT | — | sí | — |
| INTEGRAR | 5 | AFFIRMATION | Afirmación | `cmxxg8msf00179bvkr8cio7nw` | Variante YO SOY | Completo | TEXT | — | no | Sin CLOSING |

#### Experto

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Investigación profunda | `cmxxg8msf00199bvkahexdjpx` | Leer el marco y las dos perspectivas | Completo | TEXT | — | no | Tono de indagación, función de enseñanza |
| EXPERIMENTAR | 2 | MEDITATION | Meditación de autoconocimiento | `cmxxg8msf001a9bvk6f1yb73x` | Contemplar con preguntas | Completo | TEXT | 15–20 min | sí | — |
| INTEGRAR | 3 | INTEGRATION | Mapa de seguridad interior | `cmxxg8msf001b9bvkvxmmm659` | Registrar 3 momentos del día | Completo | TEXT | a lo largo del día | sí | D8 |
| INTEGRAR | 4 | JOURNAL | Investigación personal | `cmxxg8msf001c9bvkdva7slms` | Escribir una respuesta sincera | Completo | TEXT | unos minutos | sí | — |
| INTEGRAR | 5 | INTEGRATION | Compromiso para el día | `cmxxg8msf001d9bvkkvajni4g` | Pausa antes de actuar | Completo | TEXT | durante el día | sí | — |
| INTEGRAR | 6 | AFFIRMATION | Afirmación | `cmxxg8msf001e9bvkz5g8mo6t` | Variante YO SOY | Completo | TEXT | — | no | Sin CLOSING original |

### 6.3. Muladhara días 2–21 — bloques compartidos por día

Estos pasos son comunes a las cuatro modalidades. En principiante la práctica de 5 min es propia del nivel. En medio, avanzado y experto la práctica y, cuando hay guion, la meditación son propias del nivel.

Orden adoptado de compartidos: cabecera de programa → PREPARAR (un `ORIENTATION`) → COMPRENDER (Introducción + enseñanzas) → INTEGRAR (diario, reto, afirmación) → CERRAR si existe. La experiencia del nivel se inserta en EXPERIMENTAR, después de COMPRENDER y antes de INTEGRAR.

Forma breve (días 2, 3, 6, 8, 10): sin idea central, sin cierre, sin referencias.  
Forma completa (resto): con idea, cierre y referencias.

#### Día 2 — `cmxxg8mgf00029bvkj9k1deeh` (forma breve)

| Fase | Tipo | Título | ID | Formato | Interacción |
|---|---|---|---|---|---|
| Cabecera | — | Programa 1 · Muladhara | `cmxxg8mgf00049bvkq32huyh4` | TEXT | no |
| PREPARAR | ORIENTATION | Tema y objetivo | `cmxxg8mgf00059bvklq2832r9` · `cmxxg8mgf00069bvkealedwro` | TEXT | no |
| COMPRENDER | TEACHING | Introducción | `cmxxg8mgf00079bvkp5ggzl4x` | TEXT | no |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxxg8mgf00089bvkj8ysu6iy` | TEXT | no |
| INTEGRAR | JOURNAL | Diario de conciencia | `cmxxg8mgf000a9bvkd2loxuof` | FORM | sí |
| INTEGRAR | INTEGRATION | Reto de integración | `cmxxg8mgf000b9bvkzw0k6bwi` | TEXT | sí |
| INTEGRAR | AFFIRMATION | Afirmación diaria | `cmxxg8mgf00099bvktpps4eoc` | TEXT | no |

#### Días 3, 6, 8 y 10 — misma pauta breve

| Día | Jornada | Programa (cabecera) / Tema · Objetivo | Introducción / Enseñanzas | Diario / Reto / Afirmación | Práctica principiante |
|---|---|---|---|---|---|
| 3 | `cmxxg8msl00249bvk0uvyoxe1` | `cmxxg8msl00269bvkftwqqjrn` · `cmxxg8msl00279bvk95mej9w4` · `cmxxg8msl00289bvkqxmfpaj7` | `cmxxg8msl00299bvk58ba3z82` · `cmxxg8msl002a9bvkra6c2btn` | `cmxxg8msl002c9bvksyr69x93` · `cmxxg8msl002d9bvkfrrya66h` · `cmxxg8msl002b9bvk2q3t1tof` | `cmxxg8msl002e9bvkbfl4e5u2` |
| 6 | `cmxxg8o2f002r9bvk6wry0xm1` | `cmxxg8o2f003c9bvk48v7z3cs` · `cmxxg8o2f003d9bvkhrroymyp` · `cmxxg8o2f003e9bvkh3sd8f16` | `cmxxg8o2f003f9bvkobjo1iee` · `cmxxg8o2f003h9bvk8xsqktw6` | `cmxxg8o2f003k9bvk6o0ybjg5` · `cmxxg8o2f003m9bvkmpf0i6w5` · `cmxxg8o2f003j9bvkjlprnh6s` | `cmxxg8o2f003n9bvkmg1v1naa` |
| 8 | `cmxxg8o2g004m9bvkchjpoluz` | `cmxxg8o2g004o9bvkfxz1r7hm` · `cmxxg8o2g004p9bvkccvhhmyx` · `cmxxg8o2g004q9bvkch81309p` | `cmxxg8o2g004r9bvkenx6pp8z` · `cmxxg8o2g004s9bvk8ko4pb8b` | `cmxxg8o2g004u9bvku9svf78u` · `cmxxg8o2g004v9bvkxbx47ywk` · `cmxxg8o2g004t9bvkik27iu1f` | `cmxxg8o2g004w9bvkved2wcv7` |
| 10 | `cmxxg8ous00579bvkaftbh4vx` | `cmxxg8ous00599bvk8ndkzhhb` · `cmxxg8ous005a9bvk3rt3shnp` · `cmxxg8ous005b9bvkp18p5az9` | `cmxxg8ous005c9bvkttmeauj1` · `cmxxg8ous005d9bvkxlo1ounv` | `cmxxg8ous005f9bvk637n59fa` · `cmxxg8ous005g9bvk8fizmgoo` · `cmxxg8ous005e9bvkzlfhxvuz` | `cmxxg8ous005h9bvktaug0816` |

#### Día 4 — `cmxxg8msi001g9bvkqlrglaly` (forma completa)

| Fase | Tipo | Título | ID |
|---|---|---|---|
| Cabecera | — | Programa 1 · Muladhara | `cmxxg8msi001i9bvkla8yqo4j` |
| PREPARAR | ORIENTATION | Tema / Objetivo / Idea | `cmxxg8msi001j9bvkqpqarqp2` · `cmxxg8msi001k9bvkc6vgoddu` · `cmxxg8msi001l9bvkpofl8a05` |
| COMPRENDER | TEACHING | Introducción / Enseñanzas filosóficas | `cmxxg8msi001m9bvk31mgrzrb` · `cmxxg8msi001n9bvkreive7jc` |
| INTEGRAR | JOURNAL / INTEGRATION / AFFIRMATION | Diario / Reto / Afirmación | `cmxxg8msi001p9bvky5l98h87` · `cmxxg8msi001q9bvkpdu1kbj8` · `cmxxg8msi001o9bvkajsn4u5s` |
| CERRAR | CLOSING | Integración y mensaje de cierre | `cmxxg8msi001r9bvkn4e9v4yl` |
| Anexo | — | Referencias y fuentes | `cmxxg8msi001s9bvkrcmmt12m` |

#### Días 5, 7, 9, 11–21 — misma pauta completa

| Día | Programa (cabecera) · Tema · Objetivo · Idea | Introducción · Enseñanzas | Diario · Reto · Afirmación | Cierre · Referencias |
|---|---|---|---|---|
| 5 | `cmxxg8o2f002u9bvkpx6dsiv2` · `cmxxg8o2f002v9bvkvi1gpdat` · `cmxxg8o2f002w9bvkh27ueeha` · `cmxxg8o2f002x9bvk6qhi1qjs` | `cmxxg8o2f002y9bvkvsrqzgqi` · `cmxxg8o2f002z9bvkbw0a0vi8` | `cmxxg8o2f00329bvk7cjzsbuo` · `cmxxg8o2f00339bvkfxxb75lr` · `cmxxg8o2f00319bvkck6mmtju` | `cmxxg8o2f00349bvkd6i4n6mv` · `cmxxg8o2f00359bvkqvk8977y` |
| 7 | `cmxxg8o2f00409bvkptmpttrw` · `cmxxg8o2f00419bvk2weoi6ho` · `cmxxg8o2f00429bvkufju108z` · `cmxxg8o2f00439bvkq5z78bzd` | `cmxxg8o2f00449bvkwtxvzjm5` · `cmxxg8o2f00459bvkbgsabn69` | `cmxxg8o2f00479bvk05cwvj5w` · `cmxxg8o2f00489bvk0xnyzi2b` · `cmxxg8o2f00469bvkt60vm8bc` | `cmxxg8o2f00499bvkiexrqhfq` · `cmxxg8o2f004a9bvk3asnxetq` |
| 9 | `cmxxg8out006i9bvkk23jr4fs` · `cmxxg8out006j9bvkf0i3ekdf` · `cmxxg8out006k9bvk1q8906a0` · `cmxxg8out006l9bvkhteekuvy` | `cmxxg8out006m9bvkf4wlys3l` · `cmxxg8out006n9bvkr1cg0sj6` | `cmxxg8out006p9bvktp178btj` · `cmxxg8out006q9bvk3781f2nw` · `cmxxg8out006o9bvksv8elmet` | `cmxxg8out006r9bvk2g31hjam` · `cmxxg8out006s9bvkw6xazv7p` |
| 11 | `cmxxg8out005u9bvkop4pmhw3` · `cmxxg8out005v9bvka3tbt0pp` · `cmxxg8out005w9bvk41ymrzgw` · `cmxxg8out005x9bvkt67dkpfd` | `cmxxg8out005y9bvkj2wv0skk` · `cmxxg8out005z9bvknbsly8to` | `cmxxg8out00619bvkugaqwxf7` · `cmxxg8out00629bvkc611v4m6` · `cmxxg8out00609bvk2vw8q5l2` | `cmxxg8out00639bvkjfw24f71` · `cmxxg8out00649bvkfc3eyxcs` |
| 12 | `cmxxg8ouu00769bvkekrvtjxd` · `cmxxg8ouu00779bvkm7k4kwv5` · `cmxxg8ouu00789bvk6zitv5t0` · `cmxxg8ouu00799bvk9lwp9rp8` | `cmxxg8ouu007a9bvkfap65in5` · `cmxxg8ouu007b9bvkxl5ckkrj` | `cmxxg8ouu007d9bvk5pq9mwwp` · `cmxxg8ouu007e9bvkcf69umh7` · `cmxxg8ouu007c9bvkvn09n0ax` | `cmxxg8ouu007f9bvkyhv4dcqv` · `cmxxg8ouu007g9bvkvw375gnb` |
| 13 | `cmxxg8pl2007x9bvkfbxm8vmw` · `cmxxg8pl2007z9bvk1zhbi4ny` · `cmxxg8pl200819bvk5vyo2e2l` · `cmxxg8pl200839bvksdasbkj0` | `cmxxg8pl200879bvk1sp6kh1n` · `cmxxg8pl200899bvkwr3bkgya` | `cmxxg8pl2008d9bvkdsbmmwg9` · `cmxxg8pl2008f9bvkqzp1qww5` · `cmxxg8pl2008b9bvki6dzjaz9` | `cmxxg8pl2008h9bvkz7jqwkka` · `cmxxg8pl2008j9bvkaoj4076q` |
| 14 | `cmxxg8pl2007y9bvksnjus7im` · `cmxxg8pl200809bvkwhvvp8uz` · `cmxxg8pl200829bvkk2pargtd` · `cmxxg8pl200849bvk43enswh7` | `cmxxg8pl200859bvk1mhb22ok` · `cmxxg8pl200869bvkl9ixtlxb` | `cmxxg8pl2008a9bvkf9by24p6` · `cmxxg8pl2008c9bvk3pe3stpy` · `cmxxg8pl200889bvkmvc7rq7v` | `cmxxg8pl2008e9bvkgffl59w6` · `cmxxg8pl2008g9bvkpvdk6uki` |
| 15 | `cmxxg8pl200989bvk1vq2y45q` · `cmxxg8pl200999bvkhn3j86bs` · `cmxxg8pl2009b9bvkk5ompj3s` · `cmxxg8pl2009c9bvk3kark7ms` | `cmxxg8pl2009d9bvkfmr4ogsk` · `cmxxg8pl2009e9bvkvxvg08m8` | `cmxxg8pl2009g9bvkcsqqjlqc` · `cmxxg8pl2009h9bvk7gvc13jx` · `cmxxg8pl2009f9bvk8iua7o63` | `cmxxg8pl3009i9bvkb7xtjmzi` · `cmxxg8pl3009j9bvk80fzujcp` |
| 16 | `cmxxg8pl5009u9bvk4r2ecog7` · `cmxxg8pl5009v9bvk72zhi8pr` · `cmxxg8pl5009w9bvki144rp0u` · `cmxxg8pl5009x9bvk64623vc4` | `cmxxg8pl5009y9bvk86eeh3dv` · `cmxxg8pl5009z9bvke2yhppv7` | `cmxxg8pl500a19bvkysw19kug` · `cmxxg8pl500a29bvkqd0b6x6f` · `cmxxg8pl500a09bvknngvxnvw` | `cmxxg8pl500a39bvkvc0nrkg8` · `cmxxg8pl500a49bvksb4p33z7` |
| 17 | `cmxxg8qbu00au9bvks21itmex` · `cmxxg8qbu00ax9bvkwplp6j6k` · `cmxxg8qbu00b09bvkfnpcl0cv` · `cmxxg8qbu00b39bvk80z9rx5t` | `cmxxg8qbu00b69bvky79mtq38` · `cmxxg8qbu00b89bvk697hoxvk` | `cmxxg8qbu00bf9bvk5zoo7nnl` · `cmxxg8qbu00bi9bvk7v2dyjk3` · `cmxxg8qbu00bc9bvk7hrwex0a` | `cmxxg8qbu00bl9bvke13hmh37` · `cmxxg8qbu00bn9bvkbx98av8c` |
| 18 | `cmxxg8qbt00aq9bvkjt34u2ij` · `cmxxg8qbu00ar9bvkj4hh9xd3` · `cmxxg8qbu00as9bvkhen3i5ih` · `cmxxg8qbu00at9bvkd6hm6jb8` | `cmxxg8qbu00av9bvknas0rlyx` · `cmxxg8qbu00ay9bvktrums0gj` | `cmxxg8qbu00b59bvkxeociblq` · `cmxxg8qbu00b79bvkwapyaoh6` · `cmxxg8qbu00b19bvkhfbyzlbe` | `cmxxg8qbu00bb9bvkipejc63t` · `cmxxg8qbu00be9bvkq3euvaot` |
| 19 | `cmxxg8qbu00aw9bvkqinay8ga` · `cmxxg8qbu00az9bvkz2yurcig` · `cmxxg8qbu00b29bvkmab4d44w` · `cmxxg8qbu00b49bvkrhsfn9pa` | `cmxxg8qbu00b99bvk6o1242sb` · `cmxxg8qbu00bd9bvkl03gmcys` | `cmxxg8qbu00bj9bvkqtqyl5bg` · `cmxxg8qbu00bk9bvkrjo8hren` · `cmxxg8qbu00bg9bvk9a09yw49` | `cmxxg8qbu00bm9bvktljub2i2` · `cmxxg8qbu00bp9bvkt2bz9d5c` |
| 20 | `cmxxg8qbu00bu9bvkyvqdfo18` · `cmxxg8qbu00by9bvkowerzg9d` · `cmxxg8qbu00c29bvkfvfxskje` · `cmxxg8qbu00c49bvki110pv2d` | `cmxxg8qbu00c79bvk22rwe0se` · `cmxxg8qbu00c99bvkek5ddnme` | `cmxxg8qbu00ce9bvkizr4axd4` · `cmxxg8qbu00ci9bvkgjxnq9z3` · `cmxxg8qbu00cc9bvkmkrmh15f` | `cmxxg8qbu00cm9bvk29uihvru` · `cmxxg8qbu00co9bvke763cmhc` |
| 21 | `cmxxg8qzn00d69bvkgyx659ci` · `cmxxg8qzn00d79bvkdh7u0jdv` · `cmxxg8qzn00d89bvk6p09oric` · `cmxxg8qzn00d99bvkcg4jrwfp` | `cmxxg8qzn00da9bvktxinv5nm` · `cmxxg8qzn00db9bvkkixygwva` | `cmxxg8qzn00dd9bvk0n0arxph` · `cmxxg8qzn00de9bvk72xjqcez` · `cmxxg8qzn00dc9bvkyxuxo57q` | `cmxxg8qzn00df9bvkxwb3y6yr` · `cmxxg8qzn00dg9bvkrjk29r4a` |

### 6.4. Muladhara días 2–21 — pasos propios de cada modalidad

Tras COMPRENDER, cada modalidad inserta su experiencia. El resto del recorrido compartido continúa.

| Modalidad | EXPERIMENTAR adoptado | Duración observada |
|---|---|---|
| Principiante | 1 `PRACTICE` de 5 min; sin meditación formal | 5 min |
| Medio | `PRACTICE` + `MEDITATION` 2 min si hay guion | 10 min + 2 min |
| Avanzado | `PRACTICE` + `MEDITATION` 5 min si hay guion; escritura diferenciada como `JOURNAL` cuando la fuente la pide | 20 min + 5 min |
| Experto | `PRACTICE` + indagación; `JOURNAL` si pide escritura diferenciada; `MEDITATION` 15 o 15–20 min si hay guion | 25–30 min + 15–20 min |

IDs de práctica y meditación: ver §5.5. Formato actual: `TEXT`. Interacción: sí.

En los días 13–20 el bloque `meditation` se conserva y no entra en el recorrido visible.

En el día 21, EXPERIMENTAR puede incluir el `JOURNAL` extraído de la práctica. En experto, INTEGRAR incluye también el `INTEGRATION` «Plantar un árbol».

### 6.5. Svadhisthana — bloques compartidos por día

Estos pasos son comunes a las cuatro modalidades. En principiante la práctica de 5 min es propia del nivel. En medio, avanzado y experto la práctica y la meditación son propias del nivel.

Orden adoptado de compartidos: cabecera de programa y etapa → PREPARAR (un `ORIENTATION` con etapa, tema, objetivo e idea) → COMPRENDER (2 o 3) → INTEGRAR (diario, reto, afirmación) → CERRAR. La experiencia del nivel se inserta en EXPERIMENTAR.

#### Día 1 — `cmxxg8rw600du9bvkqi7r3bvk`

| Fase | Tipo | Título | ID | Formato | Interacción |
|---|---|---|---|---|---|
| Cabecera | — | Programa 2 · Svadhisthana | `cmxxg8rw600dz9bvkqfv106re` | TEXT | no |
| PREPARAR | ORIENTATION | Etapa / Tema / Objetivo / Idea | `cmxxg8rw600e09bvk06poqkje` · `cmxxg8rw600e29bvknnrfqrso` · `cmxxg8rw600e39bvk7jyv6jsj` · `cmxxg8rw600e49bvkg2nvien4` | TEXT | no |
| COMPRENDER | TEACHING | Enseñanza central | `cmxxg8rw600e69bvkbkks1mc3` | TEXT | no |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxxg8rw600e89bvk6cdtd2l3` | TEXT | no |
| INTEGRAR | JOURNAL | Diario de conciencia | `cmxxg8rw600ec9bvkkn13o0ed` | FORM | sí |
| INTEGRAR | INTEGRATION | Reto — Tres pausas… | `cmxxg8rw600ee9bvkwrwjwjpi` | TEXT | sí |
| INTEGRAR | AFFIRMATION | Afirmación diaria | `cmxxg8rw600ea9bvky2ctyz4r` | TEXT | no |
| CERRAR | CLOSING | Integración y mensaje de cierre | `cmxxg8rw600ef9bvknwqqo7p7` | TEXT | no |
| Anexo | — | Referencias y fuentes | `cmxxg8rw600eh9bvknk8xyyjw` | TEXT | no |

#### Día 2 — `cmxxg8rw600dv9bvkfrlxyni1`

| Fase | Tipo | Título | ID |
|---|---|---|---|
| Cabecera | — | Programa | `cmxxg8rw600e59bvk7jss3hx2` |
| PREPARAR | ORIENTATION | Etapa / Tema / Objetivo / Idea | `cmxxg8rw600e79bvkkul2xoag` · `cmxxg8rw600e99bvka0ez9cb3` · `cmxxg8rw600eb9bvkaeqw6edr` · `cmxxg8rw600ed9bvkoa83bv0p` |
| COMPRENDER | TEACHING | Enseñanza central (ejemplo breve dentro) | `cmxxg8rw600eg9bvkavqpb4wn` |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxxg8rw600ei9bvk8loqh016` |
| INTEGRAR | JOURNAL / INTEGRATION / AFFIRMATION | Diario / Reto / Afirmación | `cmxxg8rw600el9bvk6fb5h0fm` · `cmxxg8rw600em9bvkz9k376y6` · `cmxxg8rw600ek9bvk7y8szyot` |
| CERRAR | CLOSING | Cierre | `cmxxg8rw600eo9bvkpw02c9qy` |
| Anexo | — | Referencias | `cmxxg8rw600eq9bvkar41mhjn` |

#### Día 3 — `cmxxg8rw600e19bvkdidyghuz`

Igual pauta, con esta diferencia en COMPRENDER:

| Fase | Tipo | Título | ID | Fragmento |
|---|---|---|---|---|
| Cabecera | — | Programa | `cmxxg8rw600ex9bvkapadn0gd` | Completo |
| PREPARAR | ORIENTATION | Etapa / Tema / Objetivo / Idea | `cmxxg8rw600f19bvk2lb0i4or` · `cmxxg8rw600f39bvk0oulu59z` · `cmxxg8rw600f59bvk6yqxjcii` · `cmxxg8rw600f79bvkug0k2bq4` | Completo |
| COMPRENDER | EXAMPLE | El mensaje sin respuesta | `cmxxg8rw600fa9bvk70b8kzm7` | Desde «Imagina que envías…» hasta «…tristeza o enfado.» |
| COMPRENDER | TEACHING | Enseñanza central | mismo ID | Desde «Esto nos permite comprender…» hasta el final |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxxg8rw600fc9bvkcmgtq377` | Completo |
| INTEGRAR | JOURNAL / INTEGRATION / AFFIRMATION | | `cmxxg8rw600ff9bvku937ip8f` · `cmxxg8rw600fh9bvkya26xfko` · `cmxxg8rw600fe9bvk4gq8w6mb` | |
| CERRAR | CLOSING | | `cmxxg8rw600fj9bvkewpsm88x` | |
| Anexo | Referencias | | `cmxxg8rw600fk9bvkav6w26z3` | |

D11: el ejemplo tiene entidad propia y permanece en COMPRENDER. En esta jornada el bloque abre con el caso y continúa con la explicación; se conserva ese orden de la fuente, sin reescribir párrafos. La trazabilidad de ambos pasos apunta al mismo bloque.

#### Día 4 — `cmxxg8rw700fw9bvk65nnqm5p`

Cabecera: `cmxxg8rw700fy9bvk4gsrtse5`  
PREPARAR: `cmxxg8rw700fz9bvkk7k1rz3n` · `cmxxg8rw700g09bvkqgcjrep7` · `cmxxg8rw700g19bvkrzfghjge` · `cmxxg8rw700g29bvkndknm082`  
COMPRENDER: `cmxxg8rw700g39bvk3e1gbkcg` (ejemplos breves dentro) · `cmxxg8rw700g49bvkrd3omvvx`  
INTEGRAR: `cmxxg8rw700g69bvk5zlhn4dt` · `cmxxg8rw700g79bvk6x1sspmp` · `cmxxg8rw700g59bvkoj8q6efe`  
CERRAR: `cmxxg8rw700g89bvkghv7adz7`  
Anexo: `cmxxg8rw700g99bvk1o25e8oa`

#### Día 5 — `cmxxg8smd00hz9bvkqcpvpjhb`

Cabecera: `cmxxg8smd00i19bvkhl4crmyp`  
PREPARAR: `cmxxg8smd00i29bvkvb9dupjg` · `cmxxg8smd00i39bvkt4efhiul` · `cmxxg8smd00i49bvk195c1g02` · `cmxxg8smd00i59bvket4090nt`  
COMPRENDER: `cmxxg8smd00i69bvkaf7ui1jr` (cinco pasos dentro de la enseñanza, D12) · `cmxxg8smd00i79bvkhhctwhqe`  
INTEGRAR: `cmxxg8smd00i99bvkink1f915` · `cmxxg8smd00ia9bvkdzojy4hz` · `cmxxg8smd00i89bvkjpcyp4on`  
CERRAR: `cmxxg8smd00ib9bvkhv2rquyl`  
Anexo: `cmxxg8smd00ic9bvk2nyvauhx`

#### Día 6 — `cmxxg8smc00gm9bvkbftgknj4`

Cabecera: `cmxxg8smc00gq9bvkor8fcs90`  
PREPARAR: `cmxxg8smc00gs9bvkik5ux2m6` · `cmxxg8smc00gt9bvkbxgrxujz` · `cmxxg8smc00gu9bvkt5dlb24s` · `cmxxg8smc00gv9bvk1019i4np`  
COMPRENDER: `cmxxg8smc00gx9bvk73sxjemt` · `cmxxg8smc00gz9bvk1h9b1a9p` (analogía del agua dentro)  
INTEGRAR: `cmxxg8smc00h39bvkgx75n7ul` · `cmxxg8smc00h59bvkxt25neym` · `cmxxg8smc00h19bvkagodi0gk`  
CERRAR: `cmxxg8smc00h79bvkkwwvjng2`  
Anexo: `cmxxg8smc00h99bvksv8p5gtb`

#### Día 7 — `cmxxg8smc00go9bvkuip78o5s`

Cabecera: `cmxxg8smc00gw9bvk2i5b7wmh`  
PREPARAR: `cmxxg8smc00gy9bvkomkzzmca` · `cmxxg8smc00h09bvk6373s2w3` · `cmxxg8smc00h29bvkj2b3e44x` · `cmxxg8smc00h49bvk5uu44e1y`  
COMPRENDER: `cmxxg8smc00h69bvkfm4gh4zf` · `cmxxg8smc00h89bvkiue3bip7`  
INTEGRAR: `cmxxg8smc00hc9bvkek9p7o2g` · `cmxxg8smc00hd9bvk7qygkqm7` · `cmxxg8smc00ha9bvkbzjstv03`  
CERRAR: `cmxxg8smc00he9bvkt7mbez5u`  
Anexo: `cmxxg8smc00hg9bvkrpfixdcb`

### 6.6. Svadhisthana — pasos propios de cada modalidad

Tras COMPRENDER, cada modalidad inserta su experiencia. El resto del recorrido compartido continúa.

| Día | Principiante EXPERIMENTAR | Medio EXPERIMENTAR | Avanzado EXPERIMENTAR | Experto EXPERIMENTAR |
|---|---|---|---|---|
| 1 | PRACTICE 5 min `cmxxg8rw600ej9bvk8v8y8i9z` | PRACTICE obs. desde `cmxxg8rw600er9bvkfwglgwn3` + MEDITATION `cmxxg8rw600et9bvkj0qa19mp` + JOURNAL escrito del paso 4 | PRACTICE desde `cmxxg8rw600ew9bvkk2fjt2x5` + MEDITATION `cmxxg8rw600ez9bvkbamiw56u` + JOURNAL | PRACTICE + JOURNAL desde `cmxxg8rw600f69bvkxkik4q8z`; MEDITATION 15 `cmxxg8rw600f99bvktiseqvnp` |
| 2 | `cmxxg8rw600es9bvkmz2uf00x` | `cmxxg8rw600ey9bvkm88mu0p3` + `cmxxg8rw600f09bvkl2xppmtq` | `cmxxg8rw600f89bvk9uhfvqk0` + `cmxxg8rw600fb9bvkkg4jjwxu` | `cmxxg8rw600fg9bvk2ol31e6p` + `cmxxg8rw600fi9bvk95mguqxg` |
| 3 | `cmxxg8rw600fl9bvk3er3xhcc` | `cmxxg8rw600fn9bvkmkc2i4rk` + `cmxxg8rw600fo9bvk2eow8gmt` | `cmxxg8rw600fq9bvk8la8x8go` + `cmxxg8rw600fr9bvkn6h2e2ze` | `cmxxg8rw600ft9bvk1ggrwccf` + `cmxxg8rw600fu9bvk498i1293` |
| 4 | `cmxxg8rw700ga9bvkfz5hv9st` | `cmxxg8rw700gc9bvkqyaw44hs` + `cmxxg8rw800gd9bvk5lggugil` | `cmxxg8rw800gf9bvkwfi849zn` + `cmxxg8rw800gg9bvk1u3dwwhg` | `cmxxg8rw800gi9bvkm6q6x8fl` + `cmxxg8rw800gj9bvknjj5fudp` |
| 5 | `cmxxg8smd00id9bvki6bvewmb` | `cmxxg8smd00if9bvk5zmtkb4x` + `cmxxg8smd00ig9bvk8vhm3ej0` | `cmxxg8smd00ii9bvkyxzzzsgp` + `cmxxg8smd00ij9bvkrkfy03on` | `cmxxg8smd00il9bvkmm7cbhcg` + `cmxxg8smd00im9bvk3ala6ebg` |
| 6 | `cmxxg8smc00hb9bvkkvtp3x74` | `cmxxg8smc00hi9bvkf1jmmptx` + `cmxxg8smc00hj9bvkf93nx6a5` | `cmxxg8smc00hn9bvk41kymbsy` + `cmxxg8smc00hp9bvklqebxvik` | `cmxxg8smc00hu9bvkeig0w90g` + `cmxxg8smc00hv9bvkhupmle9d` |
| 7 | `cmxxg8smc00hh9bvkseyo5zf0` | `cmxxg8smc00hm9bvk28xpgz2b` + `cmxxg8smc00ho9bvk5luqh4tj` | `cmxxg8smc00hs9bvkgyzanyj7` + `cmxxg8smc00ht9bvk651f4jfn` | `cmxxg8smc00hx9bvkmq4yf2wv` + `cmxxg8smc00hy9bvknu7tq83e` (una sola meditación) |

Duraciones observadas: principiante 5 min, sin meditación formal; medio 10 min + meditación 2 min; avanzado 20 min + 5 min; experto 25–30 min + 15 min.

Formato actual de todas estas prácticas: `TEXT`. Formato actual de meditaciones SVA: `TEXT` con aviso de audio pendiente. Interacción: sí.

El `JOURNAL` extraído de la práctica pertenece a INTEGRAR, después de EXPERIMENTAR. El diario de conciencia compartido sigue siendo otro paso `JOURNAL` de la jornada.

### 6.7. Recuento adoptado de pasos (sin anexos ni cabecera)

| Recorrido | Pasos | Notas |
|---|---|---|
| MUL D1 principiante | 4 | Sin PREPARAR ni CLOSING. Afirmación en INTEGRAR |
| MUL D1 medio | 5 | Afirmación en INTEGRAR |
| MUL D1 avanzado | 5 | Afirmación en INTEGRAR |
| MUL D1 experto | 6 | Afirmación en INTEGRAR |
| MUL 2–21 principiante, forma breve | 7 | 1 orientación + 2 enseñanzas + 1 práctica + diario + reto + afirmación. Sin CLOSING |
| MUL 2–21 principiante, forma completa | 8 | + cierre. Día 21 igual |
| MUL 2–21 medio, forma breve, días 2–3 | 8 | Práctica + meditación con instrucción |
| MUL 2–21 medio, forma completa, días 4–12 y 21 | 9 | + cierre. Día 21 medio: 10 si se separa el JOURNAL de la práctica |
| MUL 2–21 medio, días 13–20 | 8 | Sin paso de meditación visible |
| MUL 2–21 avanzado / experto, con guion | 9–11 | Según se separe escritura de la práctica |
| MUL 13–20 avanzado / experto | 8–10 | Sin meditación visible; experto suele sumar JOURNAL |
| MUL 21 experto | 11 | Incluye JOURNAL de la práctica, meditación y «Plantar un árbol» |
| SVA principiante | 8 | 1 orientación + 2 enseñanzas + 1 práctica + diario + reto + afirmación + cierre. Día 3: 9 |
| SVA medio | 10 | Práctica + meditación canónica + JOURNAL de la práctica |
| SVA avanzado | 10 | Igual esquema |
| SVA experto días 1–7 | 10 | Práctica + JOURNAL + meditación canónica |

---

## 7. Tres recorridos completos de ejemplo

Los tres ejemplos cubren las tres familias del corpus actual.

### 7.1. Muladhara día 1, principiante

**Qué se mantiene:** los 4 bloques originales, cada uno como un paso.  
**Qué se divide:** nada.  
**Qué cambia de posición:** la afirmación pasa a INTEGRAR.  
**Qué no entra en el recorrido:** imagen, audio y vídeo de demo asociados a la afirmación.

**PREPARAR**  
No hay bloque original. No se inventa orientación.

**COMPRENDER**  
1. `TEACHING` — Enseñanza — `cmxxg8msf000p9bvk3dtuvep2`  
   Texto: seguridad, cambio, presencia, elemento tierra.

**EXPERIMENTAR**  
2. `PRACTICE` — Ejercicio: volver al presente — `cmxxg8msf000q9bvkgcb256hc`  
   Texto: cuatro pasos y las tres preguntas del mismo ejercicio.  
3. `REFLECTION` — Reflexión — `cmxxg8msf000r9bvklkcagi4v`  
   Texto: pregunta sobre presente, pasado y futuro.

**INTEGRAR**  
4. `AFFIRMATION` — Afirmación — `cmxxg8msf000s9bvkznwa23vy`  
   Texto: YO SOY presencia, estabilidad y confianza…  
   No hay diario ni reto en esta modalidad.

**CERRAR**  
No hay `CLOSING` original. No se usa la afirmación como cierre.

La persona ve un paso cada vez y avanza cuando quiera.

### 7.2. Muladhara día 4, medio

**Qué se mantiene:** introducción, enseñanzas, diario, reto, afirmación, cierre, bloque de meditación.  
**Qué se agrupa:** tema, objetivo e idea en un `ORIENTATION`.  
**Qué sale del recorrido como paso:** programa (cabecera) y referencias (anexo).  
**Qué se divide:** la práctica de 10 min `cmxxg8msi001v9bvkmm3w9lar` se queda como `PRACTICE` (objetivo, ejercicio y preguntas). Los minutos de meditación anunciados apuntan al bloque propio.  
**Qué cambia de posición:** la experiencia pasa a EXPERIMENTAR, antes del diario. La afirmación permanece en INTEGRAR.  
**Compartido:** todos los pasos salvo la experiencia del nivel.

**Cabecera**  
Programa 1 · Muladhara · `cmxxg8msi001i9bvkla8yqo4j`

**PREPARAR** (compartido)  
1. `ORIENTATION` — Tema, objetivo e idea — `cmxxg8msi001j9bvkqpqarqp2` · `cmxxg8msi001k9bvkc6vgoddu` · `cmxxg8msi001l9bvkpofl8a05`

**COMPRENDER** (compartido)  
2. `TEACHING` — Introducción — `cmxxg8msi001m9bvk31mgrzrb`  
3. `TEACHING` — Enseñanzas filosóficas — `cmxxg8msi001n9bvkreive7jc`  
   Anexo consultable: referencias `cmxxg8msi001s9bvkrcmmt12m`

**EXPERIMENTAR** (propio de medio)  
4. `PRACTICE` — Ejercicio de introspección — fragmento de `cmxxg8msi001v9bvkmm3w9lar`  
   Texto: duración, objetivo, desarrollo y las cinco preguntas. El original dice «Responde mentalmente».  
5. `MEDITATION` — Meditación 2 min — `cmxxg8msi001w9bvkhzayd7op`  
   Texto: guion completo. La práctica solo anunciaba «2 minutos: meditación guiada».

**INTEGRAR** (compartido)  
6. `JOURNAL` — Diario de conciencia — `cmxxg8msi001p9bvky5l98h87`  
7. `INTEGRATION` — Reto — `cmxxg8msi001q9bvkpdu1kbj8`  
8. `AFFIRMATION` — `cmxxg8msi001o9bvkajsn4u5s`

**CERRAR** (compartido)  
9. `CLOSING` — `cmxxg8msi001r9bvkn4e9v4yl`

Ningún párrafo original se elimina. El cambio es de unidad, orden y visibilidad.

Variante observada, no inventada: en Muladhara día 2 medio la meditación `cmxxg8mgf000f9bvkw10z03cg` es una instrucción compacta y sí entra en el recorrido. En el día 13 medio `cmxxg8pl2008r9bvkywhl6y52` es solo «2 minutos: meditación guiada sobre autonomía y responsabilidad.» Ese bloque se conserva y no se muestra como paso disponible.

### 7.3. Svadhisthana día 1, medio

**Qué se mantiene:** enseñanzas, diario, reto, afirmación, cierre, bloque de meditación.  
**Qué se agrupa:** etapa, tema, objetivo e idea en un `ORIENTATION`.  
**Qué sale del recorrido como paso:** programa (cabecera) y referencias (anexo).  
**Qué se divide:** la práctica de 10 min `cmxxg8rw600er9bvkfwglgwn3` en `PRACTICE` + `JOURNAL`.  
**Qué no se duplica:** la meditación. El canónico es `cmxxg8rw600et9bvkj0qa19mp`.  
**Qué cambia de posición:** la experiencia pasa a EXPERIMENTAR, antes del diario.  
**Compartido:** todos los pasos salvo la experiencia del nivel.

**Cabecera**  
Programa 2 · Svadhisthana · `cmxxg8rw600dz9bvkqfv106re`

**PREPARAR** (compartido)  
1. `ORIENTATION` — Etapa, tema, objetivo e idea — `cmxxg8rw600e09bvk06poqkje` · `cmxxg8rw600e29bvknnrfqrso` · `cmxxg8rw600e39bvk7jyv6jsj` · `cmxxg8rw600e49bvkg2nvien4`

**COMPRENDER** (compartido)  
2. `TEACHING` — Enseñanza central — `cmxxg8rw600e69bvkbkks1mc3`  
3. `TEACHING` — Enseñanzas filosóficas — `cmxxg8rw600e89bvk6cdtd2l3`  
   Anexo consultable: referencias `cmxxg8rw600eh9bvknk8xyyjw`

**EXPERIMENTAR** (propio de medio)  
4. `PRACTICE` — Observación y exploración — fragmento de `cmxxg8rw600er9bvkfwglgwn3`  
   Texto: duración total, objetivo, pasos 1 y 2.  
5. `MEDITATION` — Meditación 2 min — `cmxxg8rw600et9bvkj0qa19mp`  
   Trazabilidad también al anuncio del paso 3 de la práctica. No se concatenan las dos redacciones.

**INTEGRAR** (propio + compartido)  
6. `JOURNAL` — Escritura de la práctica — paso 4 y resultado esperado de `cmxxg8rw600er9bvkfwglgwn3`  
7. `JOURNAL` — Diario de conciencia — `cmxxg8rw600ec9bvkkn13o0ed`  
8. `INTEGRATION` — Reto — `cmxxg8rw600ee9bvkwrwjwjpi`  
9. `AFFIRMATION` — `cmxxg8rw600ea9bvky2ctyz4r`

**CERRAR** (compartido)  
10. `CLOSING` — `cmxxg8rw600ef9bvknwqqo7p7`

Ningún párrafo original se elimina. El anuncio duplicado de meditación deja de ocupar un paso propio y permanece en la trazabilidad.

---

## 8. Comparativa entre modalidades

### 8.1. Criterio

La profundidad no se expresa solo con más texto. Se expresa con **tipos distintos**, **duración**, **escritura** y **trabajo fuera de la sesión**. Las modalidades conservan sus diferencias pedagógicas.

### 8.2. Muladhara día 1 — observado y adoptado

| Dimensión | Principiante | Medio | Avanzado | Experto |
|---|---|---|---|---|
| Enseñanza | Breve, introductoria | Distingue seguridad y control | Filosófica, dos tradiciones | Marco de investigación personal |
| Experiencia | Ejercicio de 4 pasos | Meditación 2 min | Meditación 5 min + ejercicio escrito | Meditación 15–20 min |
| Reflexión | 1 pregunta | 3 preguntas | 1 pregunta | Escritura de investigación |
| Integración | Afirmación | Pregunta cotidiana + afirmación | Afirmación | Mapa del día + compromiso + afirmación |
| Afirmación | Compartida con medio | Igual | Variante | Variante |
| Fases usadas | COMPRENDER, EXPERIMENTAR, INTEGRAR | Igual | Igual | Igual |

### 8.3. Muladhara días 2–21 — observado y adoptado

| Dimensión | Principiante | Medio | Avanzado | Experto |
|---|---|---|---|---|
| Comprensión | Compartida: Introducción + enseñanzas | Compartida | Compartida | Compartida |
| Práctica | 5 min, una actividad | Observación o introspección | Estudio + ejercicio más largo | Autoindagación |
| Meditación | No formal | 2 min si hay guion; días 13–20 pendientes | 5 min si hay guion; días 13–20 pendientes | 15 o 15–20 min si hay guion; días 13–20 pendientes |
| Escritura de la práctica | Casi nunca | Día 21 pide escribir | A veces; día 13 y 21 piden escribir | Días 13–20: autoindagación escrita; día 21: compromiso escrito |
| Diario y reto | Compartidos | Compartidos | Compartidos | Compartidos |
| Cierre | Cuando la fuente lo trae | Igual | Igual | Igual |

**Límite observado:** en Muladhara 2–21 la enseñanza no cambia con la modalidad. La profundidad está en la experiencia. Eso respeta el contenido actual. No se reescriben enseñanzas por nivel.

### 8.4. Svadhisthana — observado y adoptado

| Dimensión | Principiante | Medio | Avanzado | Experto |
|---|---|---|---|---|
| Comprensión | Compartida | Compartida | Compartida | Compartida |
| Práctica | 5 min, una actividad | Observación + cuerpo | Autoobservación 8 min | Relectura filosófica + indagación |
| Meditación | No formal | 2 min, bloque canónico | 5 min, bloque canónico | 15 min, bloque canónico |
| Escritura de la práctica | No | Sí, 4 min | Sí, 7 min | Sí, anotar descubrimientos |
| Diario y reto | Compartidos | Compartidos | Compartidos | Compartidos |

**Límite observado:** en Svadhisthana la enseñanza tampoco cambia con la modalidad.

**Muladhara día 1** sí cambia la enseñanza por modalidad. El modelo permite ambos casos: recorrido propio por modalidad, o núcleo compartido + experiencia del nivel.

### 8.5. Qué no hacer

- No clonar la jornada principiante y solo alargar párrafos.
- No obligar a principiante a tener meditación: el original dice que no es formal.
- No ocultar el diario compartido en niveles altos: el original lo declara común.
- No inventar cierre, idea central o guion de meditación cuando la fuente no los trae.
- No tratar Muladhara día 1 como si ya usara el layout compartido de los días 2–21.
- No mostrar una tarjeta de meditación que solo anuncia duración y tema.
- No usar la afirmación YO SOY para simular un cierre.

---

## 9. Reglas editoriales y de calidad

1. Un paso tiene una intención pedagógica reconocible.
2. No se crea un tipo nuevo por una diferencia visual o de formato.
3. Un ejemplo breve permanece dentro de `TEACHING`.
4. Un ejemplo desarrollado puede ser un paso `EXAMPLE`.
5. Una práctica compuesta se divide solo cuando cambia la actividad.
6. Audio y vídeo son formatos o recursos, no funciones.
7. Las referencias bibliográficas no interrumpen la experiencia principal.
8. Una fase puede contener uno o varios pasos.
9. Una jornada no está obligada a usar todas las fases.
10. La persona avanza a su propio ritmo.
11. No se inventa contenido para completar una fase ausente.
12. Todo paso conserva trazabilidad al identificador original.
13. Los bloques compartidos se definen una vez por jornada.
14. Una meditación visible ofrece una experiencia real, no un simple anuncio de duración.
15. El diario de conciencia es `JOURNAL`, tenga una pregunta o cinco.
16. El orden de fases puede diferir del `sortOrder` actual; el cambio de orden es editorial, no una reescritura.
17. Si dos originales describen la misma meditación, el recorrido muestra una experiencia y conserva ambas fuentes. El bloque `meditation` es el canónico.
18. Los diez tipos forman el catálogo editorial 1.0 mientras no aparezca una intención que no quepa en ellos.
19. La Introducción de Muladhara 2–21 es `TEACHING`.
20. Un reto que ocurre fuera de la sesión es `INTEGRATION`, aunque hoy viva dentro de un bloque `practice`.
21. El título del paso describe la experiencia, no la categoría técnica.
22. Las preguntas permanecen junto a la actividad que les da sentido.
23. El contenido escrito conserva su contexto.
24. Las afirmaciones no sustituyen a los cierres.
25. Los elementos ausentes en la fuente no se inventan.
26. Las modalidades conservan sus diferencias pedagógicas.
27. La clasificación pedagógica y la presentación visual se mantienen diferenciadas.

---

## 10. Resolución de las decisiones D1–D21

Las 21 decisiones quedan aprobadas como criterio editorial para las jornadas actuales.

| ID | Caso | Decisión adoptada |
|---|---|---|
| D1 | Ficha de programa y etapa | No son pasos. Van a la cabecera o identificación visual. PREPARAR orienta la jornada |
| D2 | Tema, objetivo e idea | Un único paso `ORIENTATION` con secciones internas. Si no hay idea central, se omite esa sección |
| D3 | Referencias | No son pasos. Complemento consultable de las enseñanzas. No desaparecen |
| D4 | Orden MUL 2–21 y SVA | Reordenar según las cinco fases. La práctica y la meditación van después de comprender |
| D5 | Prácticas SVA medio y avanzado | Dividir cuando cambian las actividades: `PRACTICE`, `MEDITATION`, `JOURNAL` |
| D6 | Meditación duplicada en SVA | Un solo `MEDITATION`. Canónico: el bloque específico. No concatenar redacciones |
| D7 | SVA día 7 experto | Igual que D6 |
| D8 | Mapa escrito MUL día 1 experto | `INTEGRATION` |
| D9 | Escritura al final de prácticas SVA | `JOURNAL` si la finalidad es elaborar por escrito. La persistencia técnica no decide el tipo |
| D10 | Afirmación YO SOY | Siempre INTEGRAR. No se convierte en cierre |
| D11 | Ejemplo SVA día 3 | `EXAMPLE` en COMPRENDER, después de la enseñanza que ilustra |
| D12 | Cinco pasos SVA día 5 | Permanecen en `TEACHING` |
| D13 | Media demo MUL día 1 | Fuera de la afirmación y del recorrido pedagógico |
| D14 | Preguntas del ejercicio principiante MUL D1 | Permanecen en `PRACTICE` |
| D15 | Introducción MUL 2–21 | `TEACHING` en COMPRENDER. No hay tipo `INTRODUCTION` |
| D16 | Preguntas dentro de prácticas MUL 2–21 | Permanecen en la actividad, salvo que cambie de verdad la intención: `PRACTICE`, `REFLECTION` o `JOURNAL` |
| D17 | Meditación MUL 13–20 sin guion | No se muestra como paso disponible. Registro original conservado y marcado como pendiente editorial |
| D18 | Jornadas sin cierre textual | No se inventa cierre. Pueden terminar en el último paso de INTEGRAR |
| D19 | «Plantar un árbol» | `INTEGRATION` independiente |
| D20 | Diario con una sola pregunta | `JOURNAL` si la intención es registrar por escrito |
| D21 | Jornadas sin idea central | Omitir el elemento. No generar una idea a partir del título u otro texto |

### 10.1. Aplicación de D1 al bloque «Etapa» de Svadhisthana

El título «Etapa · Reconocer» es identificación de catálogo y va a la cabecera.

El cuerpo de ese bloque orienta el momento del programa («Comenzamos observando nuestro mundo emocional…», «Hoy cerramos la primera etapa…»). Ese texto no es información administrativa. Se incorpora como sección del paso `ORIENTATION`, sin crear un paso propio de etapa.

En Muladhara 2–21 no hay bloque de etapa separado: el dato vive en el cuerpo de «Programa 1 · Muladhara» y permanece en la cabecera.

---

## 11. Trazabilidad de transformaciones

Esta sección cumple la revisión previa a cualquier cambio estructural. Los 498 bloques originales siguen en base.

### 11.1. Pasos que agrupan varios bloques

| Paso resultante | Bloques de origen | Ámbito |
|---|---|---|
| `ORIENTATION` | Tema central + objetivo del día [+ idea central] | Muladhara 2–21, todas las modalidades |
| `ORIENTATION` | Etapa + tema central + objetivo del día + idea central | Svadhisthana 1–7, todas las modalidades |
| `MEDITATION` canónico con trazabilidad doble | Bloque `meditation` + anuncio dentro de `practice` | Svadhisthana medio, avanzado y experto día 7 |

### 11.2. Pasos que proceden de una división

| Origen | Pasos resultantes | Ámbito |
|---|---|---|
| Enseñanza central día 3 SVA `cmxxg8rw600fa9bvk70b8kzm7` | `EXAMPLE` + `TEACHING` | Compartido |
| Práctica medio SVA | `PRACTICE` + `JOURNAL`; meditación canónica del bloque propio | 7 días |
| Práctica avanzado SVA | `PRACTICE` + `JOURNAL`; meditación canónica del bloque propio | 7 días |
| Práctica experto SVA días 1–6 | `PRACTICE` + `JOURNAL` | 6 días |
| Práctica experto SVA día 7 | `PRACTICE` + `JOURNAL`; meditación canónica del bloque propio | 1 día |
| Práctica medio MUL día 21 | `PRACTICE` + `JOURNAL` | `cmxxg8qzn00dj9bvk7r2tcwly` |
| Práctica avanzado MUL día 21 | `PRACTICE` + `JOURNAL` | `cmxxg8qzn00dm9bvka3x1edw0` |
| Práctica experto MUL día 21 | `PRACTICE` + `JOURNAL` + `INTEGRATION` | `cmxxg8qzn00dp9bvk97214iqv` |
| Práctica avanzado MUL día 13 | `PRACTICE` + `JOURNAL` | `cmxxg8pl2008v9bvkx31wl2er` |
| Práctica experto MUL días 13–20 | `PRACTICE` + `JOURNAL` | IDs de §5.5 |

### 11.3. Bloques excluidos del recorrido y motivo

| Bloque o recurso | Motivo | Conservación |
|---|---|---|
| «Programa 1 · Muladhara» / «Programa 2 · Svadhisthana» | D1: identificación de catálogo | Cabecera; trazabilidad al bloque |
| «Referencias y fuentes» | D3: material complementario | Anexo de las enseñanzas |
| 24 bloques `meditation` de MUL 13–20 | D17: solo duración y tema | Registro original; pendiente editorial; fuera del recorrido visible |
| Imagen, audio y vídeo de demo en `cmxxg8msf000s9bvkznwa23vy` | D13: fixtures técnicos | Fuera del recorrido hasta decisión de uso real o sustitución |
| Anuncio de meditación dentro de prácticas SVA | D6/D7: duplicado | Trazabilidad; no se muestra como segundo paso |

### 11.4. Contenidos pendientes de completar

| Carencia | Dónde | Tratamiento |
|---|---|---|
| Guion de meditación | 24 bloques de MUL 13–20, medio/avanzado/experto | Pedir a editorial. No inventar. No mostrar como meditación disponible |
| Cierre textual | MUL días 2, 3, 6, 8 y 10 | La jornada es navegable sin CERRAR. Se puede pedir cierre más adelante |
| Idea central | MUL días 2, 3, 6, 8 y 10 | Característica de la fuente. La orientación muestra tema y objetivo |
| Audio de meditación | Svadhisthana, bloques `meditation` | El paso existe; el recurso está pendiente. Distinto de D17 |
| Uso real de los tres medios de demo | MUL día 1 principiante | Fuera del recorrido |

La ausencia debe permanecer visible en el backoffice como carencia editorial.

---

## 12. Implicaciones para la implementación

Estas decisiones permiten avanzar con el modelo editorial y la experiencia visual por fases.

Antes de consolidar transformaciones de contenido en base de datos:

1. Revisar esta versión 1.0 del modelo.
2. Mantener la tabla de trazabilidad entre bloques originales y pasos resultantes.
3. Distinguir agrupaciones, divisiones, exclusiones y pendientes.
4. Mantener diferenciadas la clasificación pedagógica y la presentación visual.

No es necesario modificar la base de datos de inmediato.

Cuando se implemente la presentación:

1. El reproductor de jornada muestra un paso cada vez, con avance libre y visión de la fase actual.
2. Programa, chakra y etapa viven en la cabecera.
3. El paso `ORIENTATION` presenta secciones internas, sin pantallas vacías.
4. Las referencias se consultan sin ocupar la secuencia principal.
5. Las meditaciones sin guion no aparecen como pasos disponibles.
6. Los medios de demo no se muestran como contenido pedagógico.
7. Representar por separado: tipo, fase, formato, recurso, modalidad y marca de compartido.
8. Conservar los identificadores actuales como origen de cada paso, aunque el almacenamiento futuro cambie.
9. Cuando existan audios de meditación, asociarlos al paso `MEDITATION`, no a la afirmación.
10. Volver a pasar este modelo cuando entren Svadhisthana 8–21 u otro programa.
11. No asumir que todos los programas usarán el layout compartido de Svadhisthana, el de Muladhara 2–21 o el layout por modalidad de Muladhara día 1.

La app actual todavía presenta bloques, no esta gramática completa. El reorden por fases ya ensayado en presentación no sustituye D1, D2, D6, D10, D17 ni D18.

---

## 13. Límites y revisión futura

El corpus actual contiene 28 de las 147 jornadas previstas.

Estas decisiones orientan las jornadas actuales. No implican que las 147 deban seguir una plantilla rígida.

Cuando se incorporen nuevas jornadas o programas, se aplicarán los mismos principios y se revisará el catálogo si aparece una intención pedagógica nueva.

Las ausencias de contenido, especialmente las meditaciones sin guion y los cierres no suministrados, deben permanecer visibles como pendientes editoriales.

**La estructura debe ayudar a la persona a profundizar en su experiencia. No debe convertirse en una obligación adicional.**

---

## Anexo. Trazabilidad mínima de jornadas

| Jornada | ID |
|---|---|
| Programa Muladhara | `cmxlyrwdg00009btk643pxx77` |
| Programa Svadhisthana | `cmxoxvqqs000u9btkyrt0ll6d` |
| Muladhara día 1 | `cmxxg8msf000n9bvkvbktcidm` |
| Muladhara día 2 | `cmxxg8mgf00029bvkj9k1deeh` |
| Muladhara día 3 | `cmxxg8msl00249bvk0uvyoxe1` |
| Muladhara día 4 | `cmxxg8msi001g9bvkqlrglaly` |
| Muladhara día 5 | `cmxxg8o2f002q9bvk87n3rd2p` |
| Muladhara día 6 | `cmxxg8o2f002r9bvk6wry0xm1` |
| Muladhara día 7 | `cmxxg8o2f00309bvksg2uknxi` |
| Muladhara día 8 | `cmxxg8o2g004m9bvkchjpoluz` |
| Muladhara día 9 | `cmxxg8out006c9bvkxpxkpah3` |
| Muladhara día 10 | `cmxxg8ous00579bvkaftbh4vx` |
| Muladhara día 11 | `cmxxg8ous005s9bvk4t8kwvns` |
| Muladhara día 12 | `cmxxg8out00749bvkz5yfgqty` |
| Muladhara día 13 | `cmxxg8pl1007t9bvk77z5prjo` |
| Muladhara día 14 | `cmxxg8pl1007u9bvk3rmmglq9` |
| Muladhara día 15 | `cmxxg8pl200949bvk45h3puec` |
| Muladhara día 16 | `cmxxg8pl200969bvkfys6ptov` |
| Muladhara día 17 | `cmxxg8qbt00ai9bvk3de1t27d` |
| Muladhara día 18 | `cmxxg8qbt00aj9bvkypotko2o` |
| Muladhara día 19 | `cmxxg8qbt00ak9bvk1cxm7u9m` |
| Muladhara día 20 | `cmxxg8qbt00am9bvk81wh35li` |
| Muladhara día 21 | `cmxxg8qzn00d49bvk16ypr0tp` |
| Svadhisthana día 1 | `cmxxg8rw600du9bvkqi7r3bvk` |
| Svadhisthana día 2 | `cmxxg8rw600dv9bvkfrlxyni1` |
| Svadhisthana día 3 | `cmxxg8rw600e19bvkdidyghuz` |
| Svadhisthana día 4 | `cmxxg8rw700fw9bvk65nnqm5p` |
| Svadhisthana día 5 | `cmxxg8smd00hz9bvkqcpvpjhb` |
| Svadhisthana día 6 | `cmxxg8smc00gm9bvkbftgknj4` |
| Svadhisthana día 7 | `cmxxg8smc00go9bvkuip78o5s` |

Los 498 bloques originales siguen en base. Esta resolución no los altera.
