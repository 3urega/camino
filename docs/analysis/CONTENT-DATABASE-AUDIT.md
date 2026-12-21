# Auditoría del contenido editorial en base de datos

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Tipo** | Investigación y documentación del contenido persistido |
| **Fecha de consulta** | 2026-12-21 |
| **Fuente primaria** | Base de datos Prisma Postgres del proyecto `camino` (consultas de lectura vía Prisma Client) |
| **Alcance** | Todo el contenido editorial persistido tras cargar Muladhara días 1–21 y Svadhisthana días 1–7 |
| **Estado** | Informe de hechos observados + taxonomía propuesta |
| **Carga previa** | Los días 2–21 de Muladhara se incorporaron desde DOC-03.1 mediante seed. Esta auditoría describe el estado resultante |

Este documento distingue **hechos observados** (conteos, identificadores, textos, orden) de **hipótesis** (funciones pedagógicas inferidas a partir del significado del contenido). Cuando la evidencia no basta, se deja constancia.

Los identificadores de jornada, modalidad y bloque cambian cada vez que se ejecuta `pnpm db:seed`, porque el seed borra y recrea las jornadas. Los IDs de este informe corresponden a la consulta del 2026-12-21.

---

## 1. Resumen ejecutivo

La base de datos contiene **2 programas**, **28 jornadas**, **112 instancias de modalidad**, **498 bloques** y **3 referencias multimedia**. El catálogo de producto prevé 7 programas × 21 jornadas = **147 jornadas**. La cobertura actual es **28/147 (19,0 %)**.

Hay **tres estructuras editoriales distintas** en los datos:

1. **Muladhara, jornada 1** — cada modalidad tiene su propio recorrido completo (enseñanza, práctica o meditación, reflexión, afirmación). 20 bloques.
2. **Muladhara, jornadas 2–21** — el contenido común vive solo en `principiante`; `medio`, `avanzado` y `experto` guardan práctica y, desde medio, meditación. 15 bloques si el día no trae idea central, cierre ni referencias; 18 bloques si los trae.
3. **Svadhisthana, jornadas 1–7** — misma plantilla de contenido compartido, con 19 bloques por jornada.

La hipótesis inicial (introducción teórica → ejemplo → práctica) **no describe el contenido almacenado**. Lo que sí se observa de forma reiterada es:

- Ficha de programa, etapa, tema y objetivo (Muladhara 2–21 y Svadhisthana).
- Introducción y enseñanzas filosóficas.
- Práctica guiada, cuya forma cambia con la modalidad.
- Diario de conciencia (Muladhara 2–21 y Svadhisthana).
- Reto de integración.
- Afirmación YO SOY.
- Cierre y referencias, cuando el texto fuente los incluye.

Los **ejemplos** existen, pero casi siempre van **dentro** de un bloque de enseñanza, no como bloque independiente. No hay bloques de narrativa o historia como unidad autónoma.

El campo `kind` del modelo (`teaching`, `practice`, `affirmation`, `challenge`, `meditation`, `other`) mezcla función pedagógica con tipo de actividad. `other` agrupa diario, cierre y referencias. AUDIO y VIDEO no son `kind`: son referencias de medio asociadas a un bloque.

**Hecho crítico de multimedia:** ninguna meditación de Muladhara 2–21 ni de Svadhisthana tiene `mediaRefs`. Los tres archivos reales (imagen, audio, vídeo) siguen colgados del bloque de afirmación de Muladhara principiante del día 1 y son fixtures de demostración.

**Hecho crítico de orden:** en Muladhara 2–21 y en Svadhisthana la práctica de principiante tiene `sortOrder = 20`, después del diario, el reto y, cuando existen, el cierre y las referencias. La app recompone la vista con layout compartido y sigue mostrando la práctica **después** de esos bloques comunes.

**Hecho crítico de meditación en Muladhara 13–20:** el texto fuente anuncia duración y tema de la meditación, pero no entrega un guion. En base, esos 24 bloques `meditation` contienen solo esa línea de duración/tema.

---

## 2. Inventario de entidades y tablas implicadas

### 2.1. Tablas presentes en la base

Tablas de dominio editorial:

| Tabla | Rol | Filas observadas |
|---|---|---|
| `EditorialProgram` | Programa / chakra del catálogo | 2 |
| `EditorialDay` | Jornada dentro de un programa | 28 |
| `EditorialDayModality` | Nivel de profundidad de una jornada | 112 |
| `EditorialContentBlock` | Bloque de contenido que consume la app | 498 |
| `EditorialMediaReference` | Referencia a archivo publicado bajo `/media` | 3 |

Tablas técnicas, sin contenido de usuario: `InfrastructureProbe`, `_prisma_migrations`.

No hay tablas de curso, lección, etapa, ejercicio, diario ni progreso. Esos conceptos, si existen en producto, **no están persistidos** como entidades propias. El diario y el reto se resuelven en el dispositivo a partir del texto de ciertos bloques.

### 2.2. Relaciones

```text
EditorialProgram 1──* EditorialDay 1──* EditorialDayModality 1──* EditorialContentBlock 1──* EditorialMediaReference
```

- Un programa tiene jornadas identificadas por `(programId, ordinal)`.
- Una jornada tiene hasta cuatro modalidades: `principiante`, `medio`, `avanzado`, `experto`.
- El contenido que lee la persona usuaria está en `EditorialContentBlock.body` (texto) y, si existe, en `EditorialMediaReference`.
- No hay entidad `Etapa`. En Muladhara 2–21 y Svadhisthana la etapa aparece como texto dentro de bloques.

### 2.3. Enumeraciones

| Enum | Valores |
|---|---|
| `EditorialModalitySlug` | `principiante`, `medio`, `avanzado`, `experto` |
| `EditorialBlockKind` | `teaching`, `practice`, `affirmation`, `challenge`, `meditation`, `other` |
| `EditorialMediaType` | `image`, `audio`, `video` |

### 2.4. Programas del catálogo frente a programas en base

El contrato de producto lista: `muladhara`, `svadhisthana`, `manipura`, `anahata`, `vishuddha`, `ajna`, `sahasrara`.

| Programa | En base | Jornadas en base | Jornadas de producto |
|---|---|---|---|
| Muladhara | sí (`cmxlyrwdg00009btk643pxx77`) | 21 | 21 |
| Svadhisthana | sí (`cmxoxvqqs000u9btkyrt0ll6d`) | 7 | 21 |
| Manipura … Sahasrara | no | 0 | 21 cada uno |

---

## 3. Cómo se almacena actualmente el contenido

### 3.1. Campos que contienen el contenido consumible

| Entidad | Campo | Qué guarda | Formato observado |
|---|---|---|---|
| `EditorialProgram` | `title`, `description` | Nombre y descripción del programa | Texto plano |
| `EditorialDay` | `title` | Título de la jornada | Texto plano |
| `EditorialDayModality` | `title` | Etiqueta del nivel | Texto plano |
| `EditorialContentBlock` | `title` | Título visible del bloque | Texto plano; **siempre presente** (0 títulos vacíos) |
| `EditorialContentBlock` | `body` | Cuerpo del bloque | Texto plano; **siempre presente** (0 cuerpos vacíos) |
| `EditorialContentBlock` | `kind` | Etiqueta técnica del bloque | Enum de 6 valores |
| `EditorialContentBlock` | `sortOrder` | Orden dentro de la modalidad | Entero |
| `EditorialMediaReference` | `relativePath`, `mediaType`, `version`, `label` | Puntero a archivo | Ruta relativa; no hay binario en base |

No se observó Markdown con encabezados `#`, ni HTML, ni JSON dentro de `body`. Sí hay listas numeradas (106 bloques), viñetas (113) y preguntas (137).

Longitud de `body`: mínimo 29, máximo 3128, media 592, mediana 437 caracteres.

### 3.2. Qué consume realmente la aplicación

La API expone:

- `GET /content/programs`
- `GET /content/programs/:slug`
- `GET /content/programs/:slug/days/:ordinal`

El detalle de jornada devuelve modalidades y bloques ordenados por `sortOrder`, con `mediaRefs`.

La pantalla de actividad (`ActivityDayBody`) aplica dos layouts:

- **Layout por modalidad** (Muladhara día 1): muestra los bloques de la modalidad elegida, en `sortOrder`. El día 1 de Muladhara sigue este layout porque `medio` tiene `teaching`, `affirmation` y `challenge`.
- **Layout compartido** (Muladhara 2–21 y Svadhisthana): si `medio` no tiene `teaching`, `affirmation` ni `challenge`, toma los bloques comunes de `principiante` (excepto `practice` y `meditation`) y añade la práctica/meditación del nivel elegido.

El diario se detecta por el título que contiene «diario de conciencia», no por `kind`. El reto se detecta por `kind === 'challenge'`. El resto se pinta como tarjeta editorial; `kind === 'other'` se etiqueta en la app como «Reflexión».

### 3.3. Lo que el modelo no representa

- Función pedagógica distinta del `kind`.
- Formato de presentación (texto, lista, audio, vídeo).
- Bloques compartidos entre modalidades (se simula anclando el contenido común en `principiante`).
- Etapa como entidad.
- Ejemplo, historia, cierre o referencias como tipos propios.
- Estado de publicación o «pendiente de audio / pendiente de guion».

---

## 4. Inventario de jornadas analizadas

Se analizaron **las 28 jornadas** y **los 498 bloques**. No se usó una muestra.

### 4.1. Muladhara

| Programa | Ordinal | ID jornada | Título | Modalidades | Bloques | Layout |
|---|---|---|---|---|---|---|
| muladhara | 1 | `cmxxg80ng00189b44axas7a94` | Habitar el presente y reconocer nuestra seguridad interior | 4 | 20 | por modalidad |
| muladhara | 2 | `cmxxg80ax00029b442axr4cyr` | Escuchar el cuerpo: volver a nuestras raíces | 4 | 15 | compartido |
| muladhara | 3 | `cmxxg80n6000n9b44fmq8iqkl` | Reconocer nuestras necesidades: aprender a cuidarnos | 4 | 15 | compartido |
| muladhara | 4 | `cmxxg80nh00219b44ptts68t9` | Comprender el miedo: de la inseguridad a la confianza | 4 | 18 | compartido |
| muladhara | 5 | `cmxxg81xn002r9b44eosa1o0u` | Aprender a confiar en uno mismo: reconocer nuestra fuerza interior | 4 | 18 | compartido |
| muladhara | 6 | `cmxxg81xn002p9b44gt6n8f9u` | Encontrar nuestro centro: mantener la estabilidad ante las dificultades | 4 | 15 | compartido |
| muladhara | 7 | `cmxxg81xo00419b442j2xjilm` | Echar raíces en el presente: aprender a habitar el aquí y ahora | 4 | 18 | compartido |
| muladhara | 8 | `cmxxg81xo003r9b44a2m8q2nm` | Cuestionar nuestras creencias: descubrir qué nos limita | 4 | 15 | compartido |
| muladhara | 9 | `cmxxg82p900579b44o9b07gxf` | Soltar el control: aprender a actuar sin apego | 4 | 18 | compartido |
| muladhara | 10 | `cmxxg82p9005a9b448jhp5myr` | Liberarse del pasado: dejar de vivir condicionados | 4 | 15 | compartido |
| muladhara | 11 | `cmxxg82p9005h9b44mfynj0j3` | Confiar en la vida: aprender a caminar sin tener todas las respuestas | 4 | 18 | compartido |
| muladhara | 12 | `cmxxg82pa00749b44g1mr1sum` | Construir estabilidad: el poder de los pequeños hábitos | 4 | 18 | compartido |
| muladhara | 13 | `cmxxg83f2007u9b44bwe7jmbi` | Responsabilidad y autonomía | 4 | 18 | compartido |
| muladhara | 14 | `cmxxg83f2007t9b44k7pt5a7s` | La estabilidad ante los cambios | 4 | 18 | compartido |
| muladhara | 15 | `cmxxg83f200839b448zaqbu5b` | Vivir en coherencia: alinear nuestros pensamientos, valores y acciones | 4 | 18 | compartido |
| muladhara | 16 | `cmxxg83f3009e9b44ez0uwn13` | Sentir que pertenecemos: construir raíces sin perder nuestra individualidad | 4 | 18 | compartido |
| muladhara | 17 | `cmxxg842u00ag9b44dee60cw1` | El cuidado mutuo: aprender a dar y recibir | 4 | 18 | compartido |
| muladhara | 18 | `cmxxg842x00cg9b449u4tepw0` | Reconectar con la tierra: reconocer nuestro vínculo con la naturaleza | 4 | 18 | compartido |
| muladhara | 19 | `cmxxg842v00b49b442kpgs7p5` | Vivir con sencillez: distinguir lo que necesitamos de lo que deseamos | 4 | 18 | compartido |
| muladhara | 20 | `cmxxg842w00bs9b449fy3n8ca` | Mantener nuestro camino: cultivar la perseverancia y el compromiso interior | 4 | 18 | compartido |
| muladhara | 21 | `cmxxg84qm00d49b4498teixxs` | Habitar nuestras raíces: integrar la estabilidad y la confianza interior | 4 | 18 | compartido |

Todas las jornadas tienen las cuatro modalidades. Ninguna jornada está vacía.

### 4.2. Svadhisthana

| Programa | Ordinal | ID jornada | Título | Modalidades | Bloques |
|---|---|---|---|---|---|
| svadhisthana | 1 | `cmxxg85ip00dy9b441zao2ovy` | Reconocer nuestro mundo emocional: aprender a escuchar lo que sentimos | 4 | 19 |
| svadhisthana | 2 | `cmxxg85ip00dw9b44mzbwcg8i` | Aceptar lo que sentimos: dejar de luchar contra nuestras emociones | 4 | 19 |
| svadhisthana | 3 | `cmxxg85ip00dt9b44llqcd5xg` | Comprender nuestras emociones: observar qué despierta lo que sentimos | 4 | 19 |
| svadhisthana | 4 | `cmxxg85iq00f59b44zk8v9esp` | Expresar nuestras emociones: aprender a comunicar lo que sentimos | 4 | 19 |
| svadhisthana | 5 | `cmxxg868v00go9b446h0j56kh` | Regular nuestras emociones: aprender a responder con equilibrio | 4 | 19 |
| svadhisthana | 6 | `cmxxg868v00gq9b441gf57akm` | Reconocer nuestra vulnerabilidad: aprender a cuidarnos sin cerrarnos | 4 | 19 |
| svadhisthana | 7 | `cmxxg868v00gl9b44abvvldv7` | Integrar nuestro mundo emocional: reconocer y comprender nuestra experiencia interior | 4 | 19 |

### 4.3. Recuento por `kind` (etiqueta almacenada)

| `kind` | Bloques | % de 498 |
|---|---|---|
| `teaching` | 168 | 33,7 % |
| `practice` | 110 | 22,1 % |
| `meditation` | 84 | 16,9 % |
| `other` | 75 | 15,1 % |
| `affirmation` | 31 | 6,2 % |
| `challenge` | 30 | 6,0 % |

`teaching` no equivale a «solo teoría de la jornada»: en Muladhara 2–21 y Svadhisthana incluye ficha de programa, tema, objetivo, idea central, introducción y enseñanzas.

---

## 5. Taxonomía propuesta de bloques

### 5.1. Tres dimensiones, no una lista plana

La evidencia muestra que mezclar función, formato y recurso produce clasificaciones falsas. Ejemplo observado:

- Bloque `cmxxg85iq00fq9b44ba4wiypw` (Svadhisthana día 1, medio): `kind = meditation`. Función: práctica contemplativa. Formato actual: texto de aviso. Recurso de audio: **ausente**.
- Bloque `cmxxg83f3008v9b4464l1dqsr` (Muladhara día 13, medio): `kind = meditation`. Cuerpo: «2 minutos: meditación guiada sobre autonomía y responsabilidad.» Función prevista: meditación. Formato: anuncio de duración. Guion: **ausente en la fuente**.
- Bloque `cmxxg80ng001d9b442tu497t4` (Muladhara día 1, principiante): `kind = affirmation`. Función: afirmación. Formato: texto. Recursos: imagen + audio + vídeo de demostración, sin relación pedagógica con el texto YO SOY.

Propuesta conceptual (no es un diseño técnico):

| Dimensión | Pregunta | Valores observados o inferidos |
|---|---|---|
| **Función pedagógica** | ¿Para qué sirve esta unidad en la jornada? | Identificación, orientación, teoría, ejemplo ilustrativo, práctica, meditación, reflexión, diario, integración, afirmación, cierre, referencia |
| **Formato** | ¿Cómo se presenta el contenido? | Texto corrido, lista de pasos, lista de preguntas, aviso de pendiente, anuncio de duración |
| **Recurso** | ¿Hay un archivo asociado? | Ninguno, imagen, audio, vídeo |

Una meditación guiada podría describirse como función `MEDITATION`/`PRACTICE`, formato texto y/o audio, recurso archivo. Hoy el modelo solo guarda `kind` + `body` + `mediaRefs` opcionales.

### 5.2. Funciones observadas en el contenido real

Estas categorías salen del significado de los textos, no solo del `kind`.

| Código propuesto | Función | Evidencia | ¿Bloque propio hoy? |
|---|---|---|---|
| `IDENTIFICATION` | Situar programa, chakra, día, etapa | «Programa 1 · Muladhara», «Programa 2 · Svadhisthana» | Sí, pero etiquetado `teaching` |
| `ORIENTATION` | Tema, objetivo, idea central | Muladhara 2–21 y Svadhisthana | Sí, etiquetado `teaching` |
| `THEORY` | Explicar el concepto del día | Introducción + enseñanzas filosóficas | Sí |
| `EXAMPLE` | Situación cotidiana o analogía | Día 3 SVA: «Imagina que envías un mensaje…»; enseñanzas MUL con «Por ejemplo» | Casi nunca; va dentro de `THEORY` |
| `PRACTICE` | Ejercicio guiado de duración acotada | «Práctica — N minutos» | Sí |
| `MEDITATION` | Atención sostenida o contemplación | Bloques `meditation`; en MUL 4–12 y 21 el texto es la guía; en MUL 13–20 es solo la línea de duración | Sí |
| `REFLECTION` | Pregunta breve para pensar | Muladhara día 1, `kind = other`, título «Reflexión» | Sí en Muladhara día 1 |
| `JOURNAL` | Preguntas para escribir y guardar | Título «Diario de conciencia» | Sí, `kind = other` |
| `INQUIRY` | Investigación personal escrita | Muladhara día 1 experto; también dentro de prácticas expertas | A veces sí |
| `INTEGRATION` | Llevar el aprendizaje al día | Retos | Sí, `kind = challenge` |
| `AFFIRMATION` | Fórmula YO SOY | 31 bloques | Sí |
| `CONCLUSION` | Síntesis y cierre | «Integración y mensaje de cierre» | Sí en SVA y en MUL 4–5, 7, 9, 11–21 |
| `REFERENCE` | Fuentes y nota de rigor | «Referencias y fuentes» | Sí en los mismos días que el cierre, salvo excepciones de fuente |
| `RESOURCE` | Material complementario | Solo fixtures de Muladhara día 1 | No como bloque; va en `mediaRefs` |
| `STORY` | Narrativa o historia | No hay bloque de historia | No observado |
| `VIDEO` / `AUDIO` | Recurso audiovisual | 1 audio y 1 vídeo de demo; meditaciones sin archivo | El medio no es función |

`INTRODUCTION` como bloque propio **sí** aparece en Muladhara 2–21, etiquetado `teaching`. En Svadhisthana la apertura está repartida en identificación + orientación + enseñanza. En Muladhara día 1 no hay bloque de introducción separado.

`CONCLUSION` aparece en las 7 jornadas de Svadhisthana y en 15 de las 20 jornadas 2–21 de Muladhara. Falta en Muladhara días 1, 2, 3, 6, 8 y 10, porque el texto fuente de esos días no trae cierre.

### 5.3. Correspondencia entre `kind` almacenado y función observada

| `kind` | Funciones reales encontradas | Confianza |
|---|---|---|
| `teaching` | `IDENTIFICATION`, `ORIENTATION`, `THEORY`; a veces `EXAMPLE` embebido | Alta |
| `practice` | `PRACTICE`; en niveles medio+ a veces incluye un tramo de meditación anunciada y otro de escritura | Alta |
| `meditation` | `MEDITATION`; guía completa, aviso de audio pendiente, o solo línea de duración | Alta |
| `affirmation` | `AFFIRMATION` | Alta |
| `challenge` | `INTEGRATION`; en Muladhara día 1 experto también trabajo escrito | Alta |
| `other` | `REFLECTION`, `JOURNAL`, `CONCLUSION`, `REFERENCE`, `INQUIRY` | Alta: el `kind` no discrimina |

### 5.4. Categorías de la hipótesis inicial

| Categoría inicial | Resultado |
|---|---|
| THEORY | Confirmada, muy frecuente |
| EXAMPLE | Existe como fragmento interno; no como bloque habitual |
| PRACTICE | Confirmada |
| AUDIO / VIDEO | Son recursos, no funciones. Casi no hay archivos reales |
| MEDITATION | Confirmada como práctica específica; no siempre trae guion |
| REFLECTION | Confirmada; en Muladhara 2–21 y Svadhisthana se materializa sobre todo como diario |
| EXERCISE | Solapa con PRACTICE; el contenido usa ambos nombres |
| STORY | No observada como unidad |
| INTRODUCTION | Confirmada como bloque propio en Muladhara 2–21 |
| CONCLUSION | Confirmada cuando la fuente la trae |
| RESOURCE | Referencias bibliográficas sí; multimedia pedagógica casi ausente |

---

## 6. Clasificación individual de todas las jornadas

Criterio de «bloques identificados»: unidades almacenadas. En layout compartido se indica también cuántos ve la app según modalidad.

Nivel de confianza: **alta** cuando título, `kind` y cuerpo coinciden; **media** cuando un mismo cuerpo mezcla funciones.

### 6.1. Tabla resumen por jornada

| ID | Jornada | Programa / etapa | Bloques almacenados | Secuencia observada | Prácticas presentes | Multimedia | Confianza | Observaciones |
|---|---|---|---|---|---|---|---|---|
| `cmxxg80ng00189b44axas7a94` | MUL D1 — Habitar el presente… | Muladhara / sin etapa en BD | 20 (4+5+5+6 por modalidad) | Ver §6.2 | Ejercicio corporal breve; presencia 2 min; meditación 5 min; escritura; mapa diario; compromiso | 3 refs de demo en afirmación principiante | Alta | Cada modalidad es un recorrido autónomo. Sin diario, sin cierre, sin referencias |
| días 2, 3, 6, 8, 10 | MUL forma breve | Muladhara / Reconocer o Comprender | 15 | Ver §6.3 | Práctica 5/10/20/25–30; meditación medio+ | 0 | Alta | Sin idea central, sin cierre, sin referencias. El texto fuente no los trae |
| días 4, 5, 7, 9, 11, 12 | MUL forma completa con guion | Muladhara / según día | 18 | Ver §6.3 | Igual familia; meditaciones con texto guía | 0 | Alta | Incluye idea, cierre y referencias |
| días 13–20 | MUL forma completa sin guion de meditación | Muladhara / Comprender o Integrar | 18 | Ver §6.3 | Práctica con duración; meditación = línea de duración/tema | 0 | Media en meditación | El DOC anuncia la meditación y no entrega el texto guiado |
| `cmxxg84qm00d49b4498teixxs` | MUL D21 — Habitar nuestras raíces | Muladhara / Integrar | 18 | Ver §6.3 | Recapitulación; meditación con guion; reto extra experto «Plantar un árbol» dentro de la práctica experta | 0 | Alta | Cierre del programa; el cierre menciona Svadhisthana |
| `cmxxg85ip00dy9b441zao2ovy` | SVA D1 — Reconocer el mundo emocional | Svadhisthana / Reconocer | 19 | Ver §6.4 | Práctica 5/10/20/25–30 min; meditación 2/5/15 min | 0 archivos; 3 avisos de audio pendiente | Alta | Plantilla común de 7 días |
| SVA D2–D7 | Igual plantilla | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia | 0 archivos; audios pendientes | Alta | Cambia el tema y el texto; la forma se mantiene. Día 7 cierra la etapa |

### 6.2. Muladhara día 1 — secuencia por modalidad

La jornada no tiene una sola secuencia: cada modalidad es un contenido distinto.

**Principiante** (`cmxxg80ng00199b44p8b9hwz0`) — 4 bloques  
`THEORY → PRACTICE → REFLECTION → AFFIRMATION`  
(+ recursos de demo en la afirmación)

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxxg80ng001a9b440fbm1gsk` | teaching | Enseñanza | THEORY (seguridad, presente, tierra/Muladhara) |
| 1 | `cmxxg80ng001b9b44fg5lhsir` | practice | Ejercicio: volver al presente | PRACTICE (pasos + 3 preguntas) |
| 2 | `cmxxg80ng001c9b44hnvswe8b` | other | Reflexión | REFLECTION |
| 3 | `cmxxg80ng001d9b442tu497t4` | affirmation | Afirmación | AFFIRMATION |

**Medio** (`cmxxg80ng001h9b44x5twqpyv`) — 5 bloques  
`THEORY → MEDITATION → REFLECTION → INTEGRATION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxxg80ng001i9b442mamopf7` | teaching | Enseñanza | THEORY (seguridad ≠ control) |
| 1 | `cmxxg80ng001j9b44ukk43wo2` | meditation | Práctica de presencia | MEDITATION en texto, 2 min, sin audio |
| 2 | `cmxxg80ng001k9b44fxho9ghp` | other | Reflexión personal | REFLECTION (3 preguntas) |
| 3 | `cmxxg80ng001l9b442r9r9snd` | challenge | Integración en la vida cotidiana | INTEGRATION |
| 4 | `cmxxg80ng001m9b44tyx315l5` | affirmation | Afirmación | AFFIRMATION (mismo texto que principiante) |

**Avanzado** (`cmxxg80nh001n9b44z0cgaohf`) — 5 bloques  
`THEORY → MEDITATION → PRACTICE → REFLECTION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxxg80nh001o9b44z3jf554m` | teaching | Enseñanza filosófica | THEORY (budismo + estoicismo) |
| 1 | `cmxxg80nh001p9b44m7z6e2hx` | meditation | Práctica de meditación: observar sin aferrarse | MEDITATION en texto, 5 min |
| 2 | `cmxxg80nh001q9b44w3tb5sco` | practice | Ejercicio de autoconocimiento | PRACTICE escrita |
| 3 | `cmxxg80nh001r9b44pse2w757` | other | Reflexión | REFLECTION |
| 4 | `cmxxg80nh001s9b443vm1tzg5` | affirmation | Afirmación | AFFIRMATION (variante) |

**Experto** (`cmxxg80nh001t9b44615f1hxi`) — 6 bloques  
`THEORY → MEDITATION → INTEGRATION → INQUIRY → INTEGRATION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxxg80nh001u9b44nvvaai4h` | teaching | Investigación profunda… | THEORY + INQUIRY (confianza media: el título ya es investigación) |
| 1 | `cmxxg80nh001v9b44tz76bvyh` | meditation | Meditación de autoconocimiento | MEDITATION 15–20 min, guiada por preguntas |
| 2 | `cmxxg80nh001w9b44h8v8sdwf` | challenge | Trabajo escrito: mi mapa… | INTEGRATION / escritura a lo largo del día |
| 3 | `cmxxg80nh001x9b44us5e6o7j` | other | Investigación personal | INQUIRY |
| 4 | `cmxxg80nh001y9b44fdm19cyk` | challenge | Compromiso para el día | INTEGRATION |
| 5 | `cmxxg80nh001z9b44bs0irq9f` | affirmation | Afirmación | AFFIRMATION (variante) |

### 6.3. Muladhara días 2–21 — secuencia común

**Almacenado en `principiante` (forma breve, días 2, 3, 6, 8, 10):**  
`IDENTIFICATION → ORIENTATION → ORIENTATION → THEORY → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → PRACTICE`

**Almacenado en `principiante` (forma completa):**  
`IDENTIFICATION → ORIENTATION → ORIENTATION → ORIENTATION → THEORY → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE`

**Almacenado en medio / avanzado / experto:**  
`PRACTICE → MEDITATION`

**Vista de la app (layout compartido):**  
bloques comunes de principiante (sin la práctica) + práctica y meditación del nivel. Resultado típico para medio/avanzado/experto en un día completo:

`IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE → MEDITATION`

La práctica queda **después** del cierre y de las referencias, igual que en Svadhisthana.

Bloques vistos por la app en un día completo:

| Modalidad | Bloques presentados |
|---|---|
| Principiante | 12 (11 comunes + práctica 5 min; sin meditación) |
| Medio / avanzado / experto | 13 (11 comunes + práctica + meditación) |

En la forma breve faltan idea central, cierre y referencias: principiante ve 9 bloques; los otros niveles ven 10.

#### IDs de ancla — día 2 (forma breve)

Jornada `cmxxg80ax00029b442axr4cyr`. Principiante `cmxxg80ax00039b44b75gp15f`:

| Orden | ID | `kind` | Título | Función |
|---|---|---|---|---|
| 0 | `cmxxg80ax00049b44bf05s3rt` | teaching | Programa 1 · Muladhara | IDENTIFICATION |
| 1 | `cmxxg80ax00059b44y62ysdn3` | teaching | Tema central | ORIENTATION |
| 2 | `cmxxg80ax00069b44v2aqjo56` | teaching | Objetivo del día | ORIENTATION |
| 3 | `cmxxg80ax00079b44hqaxfk0z` | teaching | Introducción | THEORY |
| 4 | `cmxxg80ax00089b44nbg8hu7n` | teaching | Enseñanzas filosóficas | THEORY (dos fuentes) |
| 5 | `cmxxg80ax00099b44840yc4e6` | affirmation | Afirmación diaria — YO SOY | AFFIRMATION |
| 6 | `cmxxg80ax000a9b44l81eq9mt` | other | Diario de conciencia | JOURNAL |
| 7 | `cmxxg80ax000b9b44gqi5lk7m` | challenge | Reto de integración | INTEGRATION |
| 20 | `cmxxg80ax000c9b44qku6wimb` | practice | Práctica — 5 minutos | PRACTICE |

#### IDs de ancla — día 21 (cierre de programa)

Jornada `cmxxg84qm00d49b4498teixxs`. Principiante incluye cierre `cmxxg84qn00df9b4479hxw93q` y referencias `cmxxg84qn00dg9b44c3q7bntd`. Experto: práctica `cmxxg84qn00dp9b443zg61htd` (incluye el reto extra «Plantar un árbol») y meditación `cmxxg84qn00dq9b44uv6ofkjq`.

El reto extra del nivel experto no es un bloque `challenge` propio: el layout compartido solo muestra `practice` y `meditation` de esa modalidad, así que el texto se conservó dentro de la práctica experta.

### 6.4. Svadhisthana — secuencia común (días 1–7)

**Almacenado en `principiante`:**  
`IDENTIFICATION → IDENTIFICATION → ORIENTATION → ORIENTATION → ORIENTATION → THEORY → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE`

**Almacenado en medio / avanzado / experto:**  
`PRACTICE → MEDITATION`

**Vista de la app (layout compartido):**  
bloques comunes de principiante (sin la práctica) + práctica y meditación del nivel.

La práctica queda **después** del cierre y de las referencias. DOC-03.2 describe otro orden (práctica antes de afirmación). Aquí se documenta lo que hay en base y lo que presenta la app, no se corrige.

Bloques vistos por la app:

| Modalidad | Bloques presentados |
|---|---|
| Principiante | 13 (12 comunes + práctica 5 min; sin meditación) |
| Medio / avanzado / experto | 14 (12 comunes + práctica + meditación) |

#### IDs de la plantilla — día 1 (los días 2–7 repiten títulos y `kind`; cambian IDs y textos)

Principiante `cmxxg85ip00ez9b44dooz138c`:

| Orden | ID | `kind` | Título | Función |
|---|---|---|---|---|
| 0 | `cmxxg85iq00f69b44b1jakhtm` | teaching | Programa 2 · Svadhisthana | IDENTIFICATION |
| 1 | `cmxxg85iq00f89b447xtfxv38` | teaching | Etapa · Reconocer | IDENTIFICATION / puente de etapa |
| 2 | `cmxxg85iq00fa9b44a0dyx4eg` | teaching | Tema central | ORIENTATION |
| 3 | `cmxxg85iq00fb9b44hgkvl0sk` | teaching | Objetivo del día | ORIENTATION |
| 4 | `cmxxg85iq00fd9b446gq65s31` | teaching | Idea central | ORIENTATION |
| 5 | `cmxxg85iq00fe9b4442608xth` | teaching | Enseñanza central | THEORY |
| 6 | `cmxxg85iq00ff9b44okfi2iz4` | teaching | Enseñanzas filosóficas | THEORY (dos fuentes) |
| 7 | `cmxxg85iq00fg9b440ageincm` | affirmation | Afirmación diaria — YO SOY | AFFIRMATION |
| 8 | `cmxxg85iq00fi9b44pz5d7v0p` | other | Diario de conciencia | JOURNAL |
| 9 | `cmxxg85iq00fk9b440kvpsqhb` | challenge | Reto de integración — … | INTEGRATION |
| 10 | `cmxxg85iq00fl9b44xr21s3a2` | other | Integración y mensaje de cierre | CONCLUSION |
| 11 | `cmxxg85iq00fm9b44m4p934wi` | other | Referencias y fuentes | REFERENCE |
| 20 | `cmxxg85iq00fn9b442owp3rgt` | practice | Práctica — 5 minutos | PRACTICE |

Medio: práctica `cmxxg85iq00fp9b44seqlpp3b`, meditación `cmxxg85iq00fq9b44ba4wiypw`  
Avanzado: práctica `cmxxg85iq00ft9b44tgo9pix4`, meditación `cmxxg85iq00fu9b44a4wasc5n`  
Experto: práctica `cmxxg85iq00fw9b44ux6nc52d`, meditación `cmxxg85iq00fx9b445vsyf50s`

### 6.5. Secuencias por jornada (vista de consumo)

| Jornada | Secuencia identificada (consumo) |
|---|---|
| MUL D1 principiante | THEORY → PRACTICE → REFLECTION → AFFIRMATION |
| MUL D1 medio | THEORY → MEDITATION → REFLECTION → INTEGRATION → AFFIRMATION |
| MUL D1 avanzado | THEORY → MEDITATION → PRACTICE → REFLECTION → AFFIRMATION |
| MUL D1 experto | THEORY → MEDITATION → INTEGRATION → INQUIRY → INTEGRATION → AFFIRMATION |
| MUL D2–D21 principiante | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → [CONCLUSION → REFERENCE] → PRACTICE |
| MUL D2–D21 medio/avanzado/experto | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → [CONCLUSION → REFERENCE] → PRACTICE → MEDITATION |
| SVA D1–D7 principiante | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE |
| SVA D1–D7 medio/avanzado/experto | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE → MEDITATION |

---

## 7. Patrones y estructuras recurrentes

### 7.1. Qué aparece casi siempre (sobre 28 jornadas)

| Elemento | Jornadas | % |
|---|---|---|
| Enseñanza teórica | 28/28 | 100 % |
| Práctica o ejercicio | 28/28 | 100 % |
| Afirmación YO SOY | 28/28 | 100 % |
| Reflexión o diario | 28/28 | 100 % |
| Integración / reto / compromiso | 28/28 | 100 % |
| Meditación en al menos una modalidad | 28/28 | 100 % (en principiante no hay meditación formal) |
| Ficha de programa/tema/objetivo | 27/28 | 96,4 % (falta en MUL D1) |
| Diario de conciencia | 27/28 | 96,4 % (MUL D1 usa reflexión breve) |
| Cierre textual | 22/28 | 78,6 % |
| Referencias | 22/28 | 78,6 % |
| Idea central | 22/28 | 78,6 % (falta en MUL D1, D2, D3, D6, D8, D10) |
| Ejemplo como bloque propio | 0/28 | 0 % |
| Historia como bloque propio | 0/28 | 0 % |
| Audio de meditación real | 0/28 | 0 % |

### 7.2. Frecuencia de funciones (conteo de bloques, no de jornadas)

Conteo aproximado por función observada sobre 498 bloques:

| Función | Bloques | Notas |
|---|---|---|
| THEORY | ~70 | introducciones + enseñanzas; MUL D1 aporta 4 |
| IDENTIFICATION | 34 | 20 MUL 2–21 + 14 SVA (SVA tiene 2 bloques de identificación por día) |
| ORIENTATION | ~70 | tema/objetivo; idea central cuando existe |
| PRACTICE | 110 | coincide con `kind = practice` |
| MEDITATION | 84 | coincide con `kind = meditation` |
| AFFIRMATION | 31 | 4 MUL D1 + 20 MUL 2–21 + 7 SVA |
| JOURNAL | 27 | MUL 2–21 + SVA |
| REFLECTION | 3 | MUL D1 principiante, medio, avanzado |
| INQUIRY | 1 | MUL D1 experto; además va embebida en prácticas expertas |
| INTEGRATION | 30 | coincide con `kind = challenge` |
| CONCLUSION | 22 | 15 MUL + 7 SVA |
| REFERENCE | 22 | 15 MUL + 7 SVA |

### 7.3. Secuencias más habituales

1. **Plantilla de contenido compartido** — 27/28 jornadas (Muladhara 2–21 + Svadhisthana 1–7).
2. **Recorrido Muladhara día 1 por modalidad** — 1/28 jornadas; internamente 4 secuencias distintas.

Dentro de la plantilla compartida hay variantes: forma breve sin cierre, forma completa con guion de meditación, y forma completa con meditación solo anunciada (días 13–20).

### 7.4. Diferencias entre programas y entre días de Muladhara

| Rasgo | Muladhara D1 | Muladhara D2–D21 | Svadhisthana D1–D7 |
|---|---|---|---|
| Contenido por modalidad | Completo y distinto | Común + práctica/meditación del nivel | Común + práctica/meditación del nivel |
| Profundidad de la enseñanza | Crece con la modalidad | La misma enseñanza para todos los niveles | La misma enseñanza para todos los niveles |
| Diario | No | Sí | Sí |
| Cierre y referencias | No | Sí, salvo días 2, 3, 6, 8 y 10 | Sí |
| Meditación principiante | No formal | No formal | No |
| Audio | Fixture en afirmación | No hay archivos | Mencionado, no entregado |
| Afirmación | Cambia en avanzado y experto | Una sola, compartida | Una sola, compartida |
| Introducción como bloque | No | Sí | No como bloque propio |

Muladhara ya permite comparar las tres etapas del programa: días 1–7 Reconocer, 8–14 Comprender y transformar, 15–21 Integrar. La **forma** de los días 2–21 no cambia al cambiar de etapa; cambia el tema.

### 7.5. Prácticas asociadas a temas

En Muladhara 2–21 y Svadhisthana la **forma** de la práctica es estable (duración por nivel) y el **tema** cambia con el día.

Ejemplos Muladhara:

| Día | Tema | Color de la práctica |
|---|---|---|
| 2 | Cuerpo | Reconocer sensaciones; sin meditación formal en principiante |
| 4 | Miedo | Distinguir peligro real y anticipación |
| 13 | Autonomía | Reconocer capacidad de decisión |
| 21 | Integración | Recapitular aprendizajes; experto añade «Plantar un árbol» |

En medio y avanzado de Svadhisthana, la práctica **incluye** un tramo «Meditación guiada — escuchar el audio» y, además, existe un bloque `meditation` aparte.

En Muladhara 13–20 la práctica enumera «N minutos: meditación…» y el bloque `meditation` repite esa misma línea, sin guion.

### 7.6. Formatos de práctica observados

| Formato | Dónde |
|---|---|
| Pasos numerados breves | MUL D1 principiante; prácticas de 5 min |
| Atención corporal / presencia | MUL D1 medio; MUL D2 |
| Meditación con instrucciones en texto | MUL D1 medio+; MUL D2–D12 y D21 medio+ |
| Anuncio de meditación sin guion | MUL D13–D20 medio+ |
| Escritura / preguntas | prácticas avanzadas y expertas; diarios |
| Observación a lo largo del día | Retos |
| Audio guiado | Anunciado en SVA medio+; archivo ausente |
| Vídeo | Solo fixture MUL D1 |

Distribución de bloques de práctica/meditación por modalidad (todo el corpus):

| Modalidad | `practice` | `meditation` |
|---|---|---|
| principiante | 28 | 0 |
| medio | 28 | 28 |
| avanzado | 28 | 28 |
| experto | 26 | 28 |

MUL D1 medio tiene `meditation` y no tiene `practice`. MUL D1 experto tiene dos `challenge` y no tiene `practice`. El resto de jornadas tiene una `practice` por modalidad y una `meditation` desde medio.

---

## 8. Análisis de recursos multimedia

### 8.1. Referencias en base

| ID | Bloque | Tipo | Ruta | Archivo en `apps/api/public/media` |
|---|---|---|---|---|
| `cmxxg80ng001e9b443l2f6w9j` | `cmxxg80ng001d9b442tu497t4` | image | `muladhara/01/principiante/image/v1/cover.jpg` | sí |
| `cmxxg80ng001f9b442fvvbhb7` | mismo | audio | `muladhara/01/principiante/audio/v1/intro.mp3` | sí |
| `cmxxg80ng001g9b448yk9ijf7` | mismo | video | `muladhara/01/principiante/video/v1/sample.mp4` | sí |

Las tres rutas resuelven a archivos publicados. No hay referencias rotas.

### 8.2. Función real de esos archivos

Los `label` son `cover`, `intro` y `sample`. El bloque anfitrión es la afirmación YO SOY. El cuerpo no menciona imagen, audio ni vídeo. **Hecho:** son recursos de demostración técnica. **Hipótesis razonable:** no forman parte del diseño pedagógico de MUL-D01.

### 8.3. Audio anunciado y no persistido

21 bloques `meditation` de Svadhisthana (7 días × 3 niveles) mencionan audio o «pendiente de entrega editorial». Ninguno tiene `mediaRefs`.

Las meditaciones de Muladhara 2–21 tampoco tienen audio. En los días 4–12 y 21 el cuerpo es la guía textual. En los días 2–3 el cuerpo es la instrucción compacta de la fuente. En los días 13–20 el cuerpo es solo la línea de duración y tema.

### 8.4. Cobertura

| Recurso | Jornadas con referencia válida | Jornadas que lo necesitarían según el texto |
|---|---|---|
| Imagen | 1/28 (demo) | no hay imagen pedagógica en el copy |
| Audio | 1/28 (demo, mal ubicado) | 27/28 (todas salvo, como mucho, prácticas sin meditación de principiante) |
| Vídeo | 1/28 (demo) | 0/28 según el copy editorial |

---

## 9. Bloques potencialmente reutilizables

### 9.1. Reutilización real (mismo texto, varios registros)

| Texto | Veces | Tipo |
|---|---|---|
| Afirmación MUL D1 «YO SOY presencia, estabilidad y confianza. Habito el momento presente…» | 2 | Mismo contenido en principiante y medio del día 1 |
| Placeholders de audio SVA 2/5 min | 13 | Aviso idéntico o casi idéntico |
| Cabecera «Programa 1 · Muladhara» | 20 | Cambia el número de día y la etapa |

No hay enseñanzas, prácticas ni diarios con el cuerpo copiado de una jornada a otra.

### 9.2. Misma estructura, contenido distinto

Estos bloques se repiten como **molde editorial**, no como texto reutilizable:

| Molde | Repeticiones | Qué cambia |
|---|---|---|
| Cabecera de programa | 20 MUL + 7 SVA | Día y etapa |
| Tema / objetivo / idea central | según día | Contenido del día |
| Introducción + enseñanzas filosóficas | 20 MUL | Tema y fuentes |
| Diario de conciencia | 20 MUL + 7 SVA | Preguntas del día |
| Reto de integración | 20 MUL + 7 SVA | Consigna del día |
| Cierre | 15 MUL + 7 SVA | Síntesis del día |
| Referencias y fuentes | 15 MUL + 7 SVA | Fuentes del día |
| Práctica N minutos | 1 por nivel y día | Objetivo y pasos |
| Meditación N minutos | 1 por nivel medio+ | Guía, instrucción compacta o línea de duración |

La cabecera de programa es el candidato más claro a componente compartido.

### 9.3. Específicos de una jornada o modalidad

- Todas las enseñanzas, diarios, retos y prácticas (salvo cabeceras y placeholders).
- Las cuatro enseñanzas de Muladhara día 1.
- El reto extra «Plantar un árbol» del día 21 experto.
- El ejercicio «volver al presente», el mapa de seguridad, el compromiso del día 1.

Similitud temática **no** es reutilización.

---

## 10. Anomalías y problemas detectados

### 10.1. Cobertura

- 119 jornadas de producto no están en base (Svadhisthana 8–21 y programas 3–7 completos).
- Muladhara está completo en base: 21/21.
- No hay jornadas sin contenido entre las 28 presentes.

### 10.2. Contenido duplicado o repetido

- Afirmación MUL D1 principiante = medio (duplicado intencional; en base son dos filas).
- Placeholders de audio SVA repetidos.
- Día 7 experto de Svadhisthana: la práctica incluye la meditación de 15 min y el bloque siguiente la repite.
- Muladhara 13–20: la línea de meditación aparece dentro de la práctica y otra vez como bloque `meditation`.

### 10.3. Multimedia

- 3 referencias válidas, las 3 en un bloque cuya función no es multimedia.
- 81 meditaciones de Muladhara 2–21 y Svadhisthana sin archivo (60 + 21).
- 0 audios de meditación reales.

### 10.4. Clasificación ambigua

- `kind = other` cubre diario, cierre, referencias, reflexión e indagación.
- `kind = teaching` cubre ficha, orientación, introducción y teoría.
- `kind = challenge` cubre reto cotidiano y, en MUL D1 experto, trabajo escrito.
- La app etiqueta todo `other` como «Reflexión», también cierre y referencias.
- El reto extra del día 21 experto no es `challenge`: está dentro de la práctica experta para que el layout compartido lo muestre.

### 10.5. Contenido mezclado en un solo campo

- Enseñanzas filosóficas: dos tradiciones + aplicación + a veces nota de rigor, en un solo `body`.
- Prácticas medio/avanzado: observación + anuncio de meditación + escritura en un solo `body`.
- Día 21 experto: práctica + compromiso + reto extra en un solo `body`.
- Diario: a veces instrucción de guardado + preguntas, copiadas de la fuente.

### 10.6. Orden

- Principiante de layout compartido: bloques comunes 0–n y práctica en `sortOrder` 20.
- La vista de la app hereda ese orden: diario, reto, cierre y referencias antes de la práctica.
- El orden de modalidades que devuelve la API es alfabético por `slug`; la app las reordena a principiante → experto.

### 10.7. Diferencia entre estructura almacenada y estructura presentada

| Aspecto | En base | En la app |
|---|---|---|
| Layout compartido medio/avanzado/experto | Solo 2 bloques | comunes + nivel |
| MUL D1 | 4 modalidades independientes | Se muestra solo la modalidad elegida |
| Diario | Texto en `other` | Formulario si el título contiene «diario de conciencia» |
| Home (teaser) | Primer `teaching` de principiante | En layout compartido ese bloque es la ficha de programa, no la enseñanza del día |

### 10.8. Contenido incompleto

- Audios de meditación pendientes.
- Muladhara 13–20: meditaciones sin guion en la fuente; en base solo está la línea de duración/tema.
- MUL D1 no incluye objetivo, idea central, diario, cierre ni referencias.
- MUL D2, D3, D6, D8 y D10 no incluyen idea central, cierre ni referencias, porque DOC-03.1 no los trae.
- Días 2–3 de Muladhara conservan en el diario frases de instrucción de la fuente («Incluir espacio para escribir…»).

### 10.9. Contenido que parezca de otra jornada

No se observó un día cargado con el texto de otro. El cierre del día 21 menciona Svadhisthana porque así lo dice la fuente, al cerrar el programa.

---

## 11. Ejemplos reales de contenido

### 11.1. THEORY (Muladhara día 1 principiante)

Bloque `cmxxg80ng001a9b440fbm1gsk`:

> La seguridad es una necesidad humana fundamental. A menudo buscamos sentirnos seguros intentando controlar lo que sucede a nuestro alrededor.

### 11.2. INTRODUCTION (Muladhara día 2)

Bloque `cmxxg80ax00079b44hqaxfk0z`:

> Vivimos gran parte del tiempo en nuestra mente: pensando, recordando, anticipando y preocupándonos. Mientras tanto, muchas veces olvidamos nuestro cuerpo.

### 11.3. PRACTICE breve (Muladhara día 2 principiante)

Bloque `cmxxg80ax000c9b44qku6wimb`: práctica compacta de 5 minutos, sin meditación formal.

### 11.4. MEDITATION con guion (Muladhara día 21 medio)

Bloque `cmxxg84qn00dk9b44jx15q6ju`: guía de 2 minutos con instrucciones de postura, respiración y cierre.

### 11.5. MEDITATION sin guion (Muladhara día 13 medio)

Bloque `cmxxg83f3008v9b4464l1dqsr`. Cuerpo: «2 minutos: meditación guiada sobre autonomía y responsabilidad.» Función prevista: meditación. Formato actual: anuncio. Guion: ausente en DOC-03.1.

### 11.6. JOURNAL

Bloque `cmxxg80ax000a9b44l81eq9mt`: pregunta principal del día 2. La app lo convierte en formulario por el título, no por el `kind`.

### 11.7. AFFIRMATION con media de demo

Bloque `cmxxg80ng001d9b442tu497t4`: texto YO SOY + imagen, audio y vídeo. El medio no ilustra la afirmación.

### 11.8. CONCLUSION (Muladhara día 21)

Bloque `cmxxg84qn00df9b4479hxw93q`: cierre del programa y paso a Svadhisthana.

### 11.9. INTEGRATION extra (Muladhara día 21 experto)

Práctica `cmxxg84qn00dp9b443zg61htd`: incluye «Plantar un árbol» al final del cuerpo.

### 11.10. MEDITATION sin recurso (Svadhisthana día 1 medio)

Bloque `cmxxg85iq00fq9b44ba4wiypw`: aviso de audio pendiente.

---

## 12. Conclusiones y recomendaciones

### 12.1. Respuestas con datos

1. **¿Qué partes diferenciables componen realmente las jornadas?**  
   En Muladhara D1: enseñanza, práctica o meditación, reflexión, integración (desde medio), afirmación; en experto, también indagación y trabajo escrito.  
   En Muladhara D2–D21: identificación, tema, objetivo, a veces idea central, introducción, enseñanzas, afirmación, diario, reto, a veces cierre y referencias, práctica del nivel y, desde medio, meditación.  
   En Svadhisthana D1–D7: identificación, orientación, dos enseñanzas, afirmación, diario, reto, cierre, referencias, práctica del nivel y, desde medio, meditación.

2. **¿Existe una estructura pedagógica común?**  
   Hay **tres** estructuras. La más repetida es la plantilla de contenido compartido (27 jornadas). Muladhara D1 sigue otra. Dentro de Muladhara 2–21 la forma es estable, con huecos cuando la fuente no trae idea, cierre o referencias, y con meditaciones sin guion en los días 13–20. No hay base para afirmar una estructura única de los 7 programas.

3. **¿Qué tipos de prácticas hay?**  
   Ejercicio breve de presencia, meditación en texto, meditación anunciada sin guion, meditación anunciada en audio, práctica temporizada por nivel, escritura reflexiva, diario, reto cotidiano, indagación experta, trabajo de registro a lo largo del día, y un reto extra de programa en el día 21 experto.

4. **¿Qué formatos se usan?**  
   Casi todo es texto plano con listas. El audio pedagógico está pendiente. Imagen y vídeo solo aparecen como demo.

5. **¿Qué bloques podrían ser componentes editoriales independientes?**  
   Moldes claros: cabecera de programa, tema/objetivo/idea, introducción, enseñanza, afirmación, diario, reto, cierre, referencias, práctica por nivel, meditación por nivel.

6. **¿Qué diferencias hay entre jornadas?**  
   Entre programas: Muladhara D1 es un caso aparte; Muladhara 2–21 y Svadhisthana comparten layout. Entre días de Muladhara 2–21: cambia el tema; la forma se mantiene, con las excepciones de fuente ya citadas. El día 21 añade cierre de programa y reto experto extra. El día 7 de Svadhisthana cierra la primera etapa.

7. **¿Qué modelo conceptual permitiría representarlo con flexibilidad?**  
   Separar **función pedagógica**, **formato** y **recurso**; permitir bloques compartidos por jornada y bloques propios de modalidad; tratar audio/vídeo como recursos asociados, no como tipo de bloque. Esto es una conclusión de análisis, no un diseño de tablas.

### 12.2. Estadísticas de cierre

| Métrica | Valor |
|---|---|
| Jornadas en base | 28 |
| Jornadas de producto previstas | 147 |
| Cobertura | 19,0 % |
| Muladhara en base | 21/21 |
| Jornadas con teoría | 100 % |
| Jornadas con ejemplo en bloque propio | 0 % |
| Jornadas con práctica | 100 % |
| Jornadas con meditación en algún nivel | 100 % |
| Bloques `practice` | 110 |
| Bloques `meditation` | 84 |
| Meditaciones con audio real | 0 |
| Meditaciones MUL 13–20 sin guion | 24 |
| Bloques con media | 1/498 |
| Secuencia más frecuente | Plantilla de contenido compartido (27/28) |

### 12.3. Recomendaciones (sin diseñar la solución)

- Tratar este informe como inventario del patrimonio **actual**, no del catálogo completo.
- En un diseño posterior, no usar `kind` como única taxonomía: hoy oculta diario, cierre, referencias y ficha.
- Resolver la ubicación de la práctica respecto al cierre antes de seguir escalando seeds.
- No interpretar los tres archivos de Muladhara como multimedia pedagógica.
- Cuando lleguen audios, asociarlos al bloque de meditación, no a la afirmación.
- Pedir a editorial el guion de las meditaciones de Muladhara 13–20; hoy la base no puede mostrar una guía que la fuente no trae.
- [`EDITORIAL-EXPERIENCE-MODEL.md`](EDITORIAL-EXPERIENCE-MODEL.md) clasifica las 28 jornadas actuales. Los IDs de ese modelo pueden diferir de esta auditoría si hubo un seed posterior; el contenido es el mismo.
- Volver a auditar cuando existan Svadhisthana 8–21 u otro programa.

### 12.4. Método y límites

- Lectura de las 28 jornadas y 498 bloques en la base de desarrollo, después de `pnpm db:seed`.
- Contraste con el esquema Prisma, la API de contenido y el layout de la pantalla de actividad, solo para explicar almacenamiento y presentación.
- Los seeds del repositorio coinciden con lo observado; la fuente de este informe es la base, no el seed.
- Los textos de Muladhara 2–21 proceden de DOC-03.1. No se inventaron cierres, ideas centrales ni guiones de meditación ausentes en esa fuente.
- Los IDs cambian en cada seed.

---

## Anexo A. Identificadores de programas y modalidades

| Programa | ID |
|---|---|
| muladhara | `cmxlyrwdg00009btk643pxx77` |
| svadhisthana | `cmxoxvqqs000u9btkyrt0ll6d` |

Modalidades Muladhara D1: principiante `cmxxg80ng00199b44p8b9hwz0`, medio `cmxxg80ng001h9b44x5twqpyv`, avanzado `cmxxg80nh001n9b44z0cgaohf`, experto `cmxxg80nh001t9b44615f1hxi`.

Modalidades Svadhisthana D1: principiante `cmxxg85ip00ez9b44dooz138c`, medio `cmxxg85iq00fo9b443x5aucqf`, avanzado `cmxxg85iq00fr9b44cwa9sl6b`, experto `cmxxg85iq00fv9b4417fb71gz`.

El resto de IDs de jornada está en §4. Cada bloque es verificable por `GET /content/programs/{slug}/days/{ordinal}` o por consulta de `EditorialContentBlock`.
