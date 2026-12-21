# Auditoría del contenido editorial en base de datos

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Tipo** | Investigación y documentación (solo lectura) |
| **Fecha de consulta** | 2026-12-19 |
| **Fuente primaria** | Base de datos Prisma Postgres del proyecto `camino` (consultas de lectura vía Prisma Client) |
| **Alcance** | Todo el contenido editorial persistido en el momento de la consulta |
| **Estado** | Informe de hechos observados + taxonomía propuesta |
| **Restricción** | No se modificó base de datos, esquema, seeds, API ni aplicación |

Este documento distingue **hechos observados** (conteos, identificadores, textos, orden) de **hipótesis** (funciones pedagógicas inferidas a partir del significado del contenido). Cuando la evidencia no basta, se deja constancia.

---

## 1. Resumen ejecutivo

La base de datos contiene **2 programas**, **8 jornadas**, **32 instancias de modalidad**, **153 bloques** y **3 referencias multimedia**. El catálogo de producto prevé 7 programas × 21 jornadas = **147 jornadas**. La cobertura actual es **8/147 (5,4 %)**.

Hay **dos estructuras editoriales distintas** en los datos, no una sola:

1. **Muladhara, jornada 1** — cada modalidad tiene su propio recorrido completo (enseñanza, práctica o meditación, reflexión, afirmación). 20 bloques en total.
2. **Svadhisthana, jornadas 1–7** — el contenido común vive solo en `principiante`; `medio`, `avanzado` y `experto` guardan únicamente práctica y meditación. 19 bloques por jornada.

La hipótesis inicial (introducción teórica → ejemplo → práctica) **no describe el contenido almacenado**. Lo que sí se observa de forma reiterada es:

- Enseñanza teórica (a menudo con fuentes filosóficas o psicológicas).
- Práctica guiada, cuya forma cambia con la modalidad.
- Reflexión o diario.
- Integración cotidiana o reto.
- Afirmación YO SOY.
- En Svadhisthana, además: ficha de identificación, cierre y referencias.

Los **ejemplos** existen, pero casi siempre van **dentro** de un bloque de enseñanza, no como bloque independiente. No hay bloques de narrativa o historia como unidad autónoma.

El campo `kind` del modelo (`teaching`, `practice`, `affirmation`, `challenge`, `meditation`, `other`) mezcla función pedagógica con tipo de actividad. `other` agrupa reflexión, diario, cierre y referencias. AUDIO y VIDEO no son `kind`: son referencias de medio asociadas a un bloque.

**Hecho crítico de multimedia:** las 21 meditaciones de Svadhisthana no tienen `mediaRefs`. El texto dice que el audio está pendiente. Los tres archivos reales (imagen, audio, vídeo) están colgados del bloque de afirmación de Muladhara principiante y son fixtures de demostración, no recursos pedagógicos de esa afirmación.

**Hecho crítico de orden:** en Svadhisthana la práctica de principiante tiene `sortOrder = 20`, después del cierre y las referencias. La app recompone la vista, pero sigue mostrando la práctica **después** del cierre.

---

## 2. Inventario de entidades y tablas implicadas

### 2.1. Tablas presentes en la base

Consulta de esquema en vivo. Tablas de dominio editorial:

| Tabla | Rol | Filas observadas |
|---|---|---|
| `EditorialProgram` | Programa / chakra del catálogo | 2 |
| `EditorialDay` | Jornada dentro de un programa | 8 |
| `EditorialDayModality` | Nivel de profundidad de una jornada | 32 |
| `EditorialContentBlock` | Bloque de contenido que consume la app | 153 |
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
- No hay entidad `Etapa`. En Svadhisthana la etapa «Reconocer» aparece como texto dentro de bloques.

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
| Muladhara | sí (`cmxlyrwdg00009btk643pxx77`) | 1 | 21 |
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

No se observó Markdown con encabezados `#`, ni HTML, ni JSON dentro de `body`. Sí hay listas numeradas (47 bloques), viñetas (32) y preguntas (40).

Longitud de `body`: mínimo 61, máximo 2001, media 566, mediana 480 caracteres.

### 3.2. Qué consume realmente la aplicación

La API expone:

- `GET /content/programs`
- `GET /content/programs/:slug`
- `GET /content/programs/:slug/days/:ordinal`

El detalle de jornada devuelve modalidades y bloques ordenados por `sortOrder`, con `mediaRefs`.

La pantalla de actividad (`ActivityDayBody`) aplica dos layouts:

- **Layout por modalidad** (Muladhara): muestra los bloques de la modalidad elegida, en `sortOrder`.
- **Layout compartido** (Svadhisthana): si `medio` no tiene `teaching`, `affirmation` ni `challenge`, toma los bloques comunes de `principiante` (excepto `practice` y `meditation`) y añade la práctica/meditación del nivel elegido.

El diario se detecta por el título que contiene «diario de conciencia», no por `kind`. El reto se detecta por `kind === 'challenge'`. El resto se pinta como tarjeta editorial; `kind === 'other'` se etiqueta en la app como «Reflexión».

### 3.3. Lo que el modelo no representa

- Función pedagógica distinta del `kind`.
- Formato de presentación (texto, lista, audio, vídeo).
- Bloques compartidos entre modalidades (se simula duplicando o anclando en `principiante`).
- Etapa como entidad.
- Ejemplo, historia, cierre o referencias como tipos propios.
- Estado de publicación o «pendiente de audio».

---

## 4. Inventario de jornadas analizadas

Se analizaron **las 8 jornadas** y **los 153 bloques**. No se usó una muestra.

| Programa | Ordinal | ID jornada | Título | Modalidades | Bloques |
|---|---|---|---|---|---|
| muladhara | 1 | `cmxp9sxus00029bakc4kcl881` | Habitar el presente y reconocer nuestra seguridad interior | 4 | 20 |
| svadhisthana | 1 | `cmxp9sygv000w9bakywaswowh` | Reconocer nuestro mundo emocional: aprender a escuchar lo que sentimos | 4 | 19 |
| svadhisthana | 2 | `cmxp9sysz001l9bakcs87q6q3` | Aceptar lo que sentimos: dejar de luchar contra nuestras emociones | 4 | 19 |
| svadhisthana | 3 | `cmxp9sz3a002a9bakl4zp9h8v` | Comprender nuestras emociones: observar qué despierta lo que sentimos | 4 | 19 |
| svadhisthana | 4 | `cmxp9szdf002z9baki5csstcw` | Expresar nuestras emociones: aprender a comunicar lo que sentimos | 4 | 19 |
| svadhisthana | 5 | `cmxp9sznt003o9bakzsfaaxny` | Regular nuestras emociones: aprender a responder con equilibrio | 4 | 19 |
| svadhisthana | 6 | `cmxp9szy4004d9baks89oequj` | Reconocer nuestra vulnerabilidad: aprender a cuidarnos sin cerrarnos | 4 | 19 |
| svadhisthana | 7 | `cmxp9t08h00529baktwuxnx2x` | Integrar nuestro mundo emocional: reconocer y comprender nuestra experiencia interior | 4 | 19 |

Todas las jornadas tienen las cuatro modalidades. Ninguna jornada está vacía.

### 4.1. Recuento por `kind` (etiqueta almacenada)

| `kind` | Bloques | % de 153 |
|---|---|---|
| `teaching` | 53 | 34,6 % |
| `practice` | 30 | 19,6 % |
| `other` | 25 | 16,3 % |
| `meditation` | 24 | 15,7 % |
| `affirmation` | 11 | 7,2 % |
| `challenge` | 10 | 6,5 % |

`teaching` no equivale a «solo teoría de la jornada»: en Svadhisthana incluye ficha de programa, etapa, tema, objetivo e idea central.

---

## 5. Taxonomía propuesta de bloques

### 5.1. Tres dimensiones, no una lista plana

La evidencia muestra que mezclar función, formato y recurso produce clasificaciones falsas. Ejemplo observado:

- Bloque `cmxp9sygw001d9bakp93uo9vg` (Svadhisthana día 1, medio): `kind = meditation`. Función: práctica contemplativa. Formato actual: texto de aviso. Recurso de audio: **ausente**.
- Bloque `cmxp9sxus00079bakq6x59h7z` (Muladhara día 1, principiante): `kind = affirmation`. Función: afirmación. Formato: texto. Recursos: imagen + audio + vídeo de demostración, sin relación pedagógica con el texto YO SOY.

Propuesta conceptual (no es un diseño técnico):

| Dimensión | Pregunta | Valores observados o inferidos |
|---|---|---|
| **Función pedagógica** | ¿Para qué sirve esta unidad en la jornada? | Identificación, orientación, teoría, ejemplo ilustrativo, práctica, meditación, reflexión, diario, integración, afirmación, cierre, referencia |
| **Formato** | ¿Cómo se presenta el contenido? | Texto corrido, lista de pasos, lista de preguntas, aviso de pendiente |
| **Recurso** | ¿Hay un archivo asociado? | Ninguno, imagen, audio, vídeo |

Una meditación guiada podría describirse como función `MEDITATION`/`PRACTICE`, formato texto y/o audio, recurso archivo. Hoy el modelo solo guarda `kind` + `body` + `mediaRefs` opcionales.

### 5.2. Funciones observadas en el contenido real

Estas categorías salen del significado de los textos, no solo del `kind`.

| Código propuesto | Función | Evidencia | ¿Bloque propio hoy? |
|---|---|---|---|
| `IDENTIFICATION` | Situar programa, chakra, día, etapa | Svadhisthana, títulos «Programa 2 · Svadhisthana» y «Etapa · Reconocer» | Sí, pero etiquetado `teaching` |
| `ORIENTATION` | Tema, objetivo, idea central | Svadhisthana, 3 bloques por jornada | Sí, etiquetado `teaching` |
| `THEORY` | Explicar el concepto del día | Enseñanza / enseñanza central / enseñanza filosófica / investigación profunda | Sí |
| `EXAMPLE` | Situación cotidiana o analogía | Día 3: «Imagina que envías un mensaje…»; día 6: imagen del agua | Casi nunca; va dentro de `THEORY` |
| `PRACTICE` | Ejercicio guiado de duración acotada | «Práctica — N minutos», «Ejercicio: volver al presente» | Sí |
| `MEDITATION` | Atención sostenida o contemplación | Bloques `meditation`; en Muladhara el texto es la guía completa | Sí |
| `REFLECTION` | Pregunta breve para pensar | Muladhara, `kind = other`, título «Reflexión» | Sí en Muladhara |
| `JOURNAL` | Cinco preguntas para escribir y guardar | Svadhisthana, título «Diario de conciencia» | Sí, `kind = other` |
| `INQUIRY` | Investigación personal escrita | Muladhara experto «Investigación personal»; también dentro de prácticas expertas | A veces sí |
| `INTEGRATION` | Llevar el aprendizaje al día | Retos e «Integración en la vida cotidiana» | Sí, `kind = challenge` |
| `AFFIRMATION` | Fórmula YO SOY | 11 bloques | Sí |
| `CONCLUSION` | Síntesis y cierre | «Integración y mensaje de cierre» | Sí en Svadhisthana; ausente en Muladhara |
| `REFERENCE` | Fuentes y nota de rigor | «Referencias y fuentes» | Sí en Svadhisthana |
| `RESOURCE` | Material complementario | Solo fixtures de Muladhara | No como bloque; va en `mediaRefs` |
| `STORY` | Narrativa o historia | No hay bloque de historia. «historia» aparece una vez, en una pregunta de práctica (día 3 experto) | No observado |
| `VIDEO` / `AUDIO` | Recurso audiovisual | 1 audio y 1 vídeo de demo; meditaciones sin archivo | El medio no es función |

`INTRODUCTION` como bloque único de apertura **no** aparece en Muladhara. En Svadhisthana la apertura está repartida en identificación + orientación + enseñanza.

`CONCLUSION` sí aparece en las 7 jornadas de Svadhisthana. En Muladhara el cierre de cada modalidad es la afirmación.

### 5.3. Correspondencia entre `kind` almacenado y función observada

| `kind` | Funciones reales encontradas | Confianza |
|---|---|---|
| `teaching` | `IDENTIFICATION`, `ORIENTATION`, `THEORY`; a veces `EXAMPLE` embebido | Alta |
| `practice` | `PRACTICE`; en niveles medio+ incluye un tramo de meditación y otro de escritura | Alta |
| `meditation` | `MEDITATION`; en Muladhara el cuerpo es la guía; en Svadhisthana suele ser aviso de audio pendiente | Alta |
| `affirmation` | `AFFIRMATION` | Alta |
| `challenge` | `INTEGRATION`; en Muladhara experto también trabajo escrito a lo largo del día | Alta |
| `other` | `REFLECTION`, `JOURNAL`, `CONCLUSION`, `REFERENCE`, `INQUIRY` | Alta: el `kind` no discrimina |

### 5.4. Categorías de la hipótesis inicial

| Categoría inicial | Resultado |
|---|---|
| THEORY | Confirmada, muy frecuente |
| EXAMPLE | Existe como fragmento interno; no como bloque habitual |
| PRACTICE | Confirmada |
| AUDIO / VIDEO | Son recursos, no funciones. Casi no hay archivos reales |
| MEDITATION | Confirmada como práctica específica |
| REFLECTION | Confirmada; en Svadhisthana se materializa sobre todo como diario |
| EXERCISE | Solapa con PRACTICE; el contenido usa ambos nombres |
| STORY | No observada como unidad |
| INTRODUCTION | Parcial: ficha + orientación en Svadhisthana |
| CONCLUSION | Confirmada solo en Svadhisthana |
| RESOURCE | Referencias bibliográficas sí; multimedia pedagógica casi ausente |

---

## 6. Clasificación individual de todas las jornadas

Criterio de «bloques identificados»: unidades almacenadas. En Svadhisthana se indica también cuántos ve la app según modalidad.

Nivel de confianza: **alta** cuando título, `kind` y cuerpo coinciden; **media** cuando un mismo cuerpo mezcla funciones.

### 6.1. Tabla resumen por jornada

| ID | Jornada | Programa / etapa | Bloques almacenados | Secuencia observada | Prácticas presentes | Multimedia | Confianza | Observaciones |
|---|---|---|---|---|---|---|---|---|
| `cmxp9sxus00029bakc4kcl881` | MUL D1 — Habitar el presente… | Muladhara / sin etapa en BD | 20 (4+5+5+6 por modalidad) | Ver §6.2 | Ejercicio corporal breve; presencia 2 min; meditación 5 min; escritura; mapa diario; compromiso | 3 refs de demo en afirmación principiante | Alta | Cada modalidad es un recorrido autónomo. Sin diario, sin cierre, sin referencias |
| `cmxp9sygv000w9bakywaswowh` | SVA D1 — Reconocer el mundo emocional | Svadhisthana / Reconocer | 19 | Ver §6.3 | Práctica 5/10/20/25–30 min; meditación 2/5/15 min | 0 archivos; 3 avisos de audio pendiente | Alta | Plantilla común de 7 días |
| `cmxp9sysz001l9bakcs87q6q3` | SVA D2 — Aceptar lo que sentimos | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia de prácticas | 0 archivos; audios pendientes | Alta | Ejemplo breve dentro de enseñanza central |
| `cmxp9sz3a002a9bakl4zp9h8v` | SVA D3 — Comprender las emociones | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia | 0 archivos | Alta | Único caso claro de EXAMPLE desarrollado (mensaje sin respuesta) dentro de THEORY |
| `cmxp9szdf002z9baki5csstcw` | SVA D4 — Expresar las emociones | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia; reto con fórmula «Me siento…» | 0 archivos | Alta | Ejemplo de tres reacciones dentro de THEORY; práctica de comunicación |
| `cmxp9sznt003o9bakzsfaaxny` | SVA D5 — Regular las emociones | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia; herramienta de 5 pasos | 0 archivos | Alta | La enseñanza central incluye un procedimiento práctico |
| `cmxp9szy4004d9baks89oequj` | SVA D6 — Reconocer la vulnerabilidad | Svadhisthana / Reconocer | 19 | Igual que D1 | Igual familia; autocuidado y límites | 0 archivos | Alta | Analogía del agua dentro de enseñanza filosófica |
| `cmxp9t08h00529baktwuxnx2x` | SVA D7 — Integrar el mundo emocional | Svadhisthana / Reconocer (cierre) | 19 | Igual que D1 | Recapitulación; práctica experta incluye ya la meditación de 15 min | 0 archivos | Alta | Cierre de etapa. El bloque de práctica experta duplica el texto de la meditación de 15 min |

### 6.2. Muladhara día 1 — secuencia por modalidad

La jornada no tiene una sola secuencia: cada modalidad es un contenido distinto.

**Principiante** (`cmxp9sxus00039bak814xiarv`) — 4 bloques  
`THEORY → PRACTICE → REFLECTION → AFFIRMATION`  
(+ recursos de demo en la afirmación)

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxp9sxus00049bakvfl03x7f` | teaching | Enseñanza | THEORY (seguridad, presente, tierra/Muladhara) |
| 1 | `cmxp9sxus00059bakhtmej16e` | practice | Ejercicio: volver al presente | PRACTICE (pasos + 3 preguntas) |
| 2 | `cmxp9sxus00069bakcrz6os11` | other | Reflexión | REFLECTION |
| 3 | `cmxp9sxus00079bakq6x59h7z` | affirmation | Afirmación | AFFIRMATION |

**Medio** (`cmxp9sxus000b9bakhchsxbxz`) — 5 bloques  
`THEORY → MEDITATION → REFLECTION → INTEGRATION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxp9sxus000c9bakg47ancm4` | teaching | Enseñanza | THEORY (seguridad ≠ control) |
| 1 | `cmxp9sxus000d9bakwou6a8r2` | meditation | Práctica de presencia | MEDITATION en texto, 2 min, sin audio |
| 2 | `cmxp9sxut000e9bak0d9pqach` | other | Reflexión personal | REFLECTION (3 preguntas) |
| 3 | `cmxp9sxut000f9bak5fd3ne6l` | challenge | Integración en la vida cotidiana | INTEGRATION |
| 4 | `cmxp9sxut000g9bakerpe61de` | affirmation | Afirmación | AFFIRMATION (mismo texto que principiante) |

**Avanzado** (`cmxp9sxut000h9bakl9x8q9en`) — 5 bloques  
`THEORY → MEDITATION → PRACTICE → REFLECTION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxp9sxut000i9bakjrpqwq4f` | teaching | Enseñanza filosófica | THEORY (budismo + estoicismo) |
| 1 | `cmxp9sxut000j9bakon0lbis3` | meditation | Práctica de meditación: observar sin aferrarse | MEDITATION en texto, 5 min |
| 2 | `cmxp9sxut000k9bakwxb2k3es` | practice | Ejercicio de autoconocimiento | PRACTICE escrita |
| 3 | `cmxp9sxut000l9bakdx9p7cz3` | other | Reflexión | REFLECTION |
| 4 | `cmxp9sxut000m9bak7yfzrtxr` | affirmation | Afirmación | AFFIRMATION (variante) |

**Experto** (`cmxp9sxut000n9baknbf9ykbf`) — 6 bloques  
`THEORY → MEDITATION → INTEGRATION → INQUIRY → INTEGRATION → AFFIRMATION`

| Orden | ID | `kind` | Título | Función observada |
|---|---|---|---|---|
| 0 | `cmxp9sxut000o9bakgvcgpqhp` | teaching | Investigación profunda… | THEORY + INQUIRY (confianza media: el título ya es investigación) |
| 1 | `cmxp9sxut000p9bakaksxhqmb` | meditation | Meditación de autoconocimiento | MEDITATION 15–20 min, guiada por preguntas |
| 2 | `cmxp9sxut000q9bakw7gkx4h8` | challenge | Trabajo escrito: mi mapa… | INTEGRATION / escritura a lo largo del día |
| 3 | `cmxp9sxut000r9baknpu1i7zk` | other | Investigación personal | INQUIRY |
| 4 | `cmxp9sxut000s9bakz75ym27c` | challenge | Compromiso para el día | INTEGRATION |
| 5 | `cmxp9sxut000t9bakc75hwbts` | affirmation | Afirmación | AFFIRMATION (variante) |

### 6.3. Svadhisthana — secuencia común (días 1–7)

**Almacenado en `principiante`:**  
`IDENTIFICATION → IDENTIFICATION → ORIENTATION → ORIENTATION → ORIENTATION → THEORY → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE`

**Almacenado en medio / avanzado / experto:**  
`PRACTICE → MEDITATION`

**Vista de la app (layout compartido):**  
bloques comunes de principiante (sin la práctica) + práctica y meditación del nivel. Resultado típico para medio/avanzado/experto:

`IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE → MEDITATION`

La práctica queda **después** del cierre y de las referencias. DOC-03.2 describe otro orden (práctica antes de afirmación). Aquí se documenta lo que hay en base y lo que presenta la app, no se corrige.

Bloques vistos por la app:

| Modalidad | Bloques presentados |
|---|---|
| Principiante | 13 (12 comunes + práctica 5 min; sin meditación) |
| Medio / avanzado / experto | 14 (12 comunes + práctica + meditación) |

#### IDs de la plantilla — día 1 (los días 2–7 repiten títulos y `kind`; cambian IDs y textos)

Principiante `cmxp9sygv000x9bakyq1jh577`:

| Orden | ID | `kind` | Título | Función |
|---|---|---|---|---|
| 0 | `cmxp9sygv000y9bakn9e6u09y` | teaching | Programa 2 · Svadhisthana | IDENTIFICATION |
| 1 | `cmxp9sygv000z9bakw0qydgcs` | teaching | Etapa · Reconocer | IDENTIFICATION / puente de etapa |
| 2 | `cmxp9sygv00109bakr2qzh0nk` | teaching | Tema central | ORIENTATION |
| 3 | `cmxp9sygv00119bakbyi9p9t2` | teaching | Objetivo del día | ORIENTATION |
| 4 | `cmxp9sygv00129bakeio1vkkg` | teaching | Idea central | ORIENTATION |
| 5 | `cmxp9sygw00139bak512pv02s` | teaching | Enseñanza central | THEORY |
| 6 | `cmxp9sygw00149bak7yfqvxzx` | teaching | Enseñanzas filosóficas | THEORY (dos fuentes) |
| 7 | `cmxp9sygw00159bak0kioq4qo` | affirmation | Afirmación diaria — YO SOY | AFFIRMATION |
| 8 | `cmxp9sygw00169bakkoe4c6cr` | other | Diario de conciencia | JOURNAL |
| 9 | `cmxp9sygw00179bakrxko1tn0` | challenge | Reto de integración — … | INTEGRATION |
| 10 | `cmxp9sygw00189bakqtrov4md` | other | Integración y mensaje de cierre | CONCLUSION |
| 11 | `cmxp9sygw00199bak2lydy7m2` | other | Referencias y fuentes | REFERENCE |
| 20 | `cmxp9sygw001a9bak2ekasn9r` | practice | Práctica — 5 minutos | PRACTICE |

Medio: práctica `cmxp9sygw001c9bakh0mhw1lr`, meditación `cmxp9sygw001d9bakp93uo9vg`  
Avanzado: práctica `cmxp9sygw001f9bak4vb38214`, meditación `cmxp9sygw001g9bakxi8xja4m`  
Experto: práctica `cmxp9sygw001i9baksuz7wprw`, meditación `cmxp9sygw001j9baksw8hzz3c`

Los IDs de días 2–7 están en la base con la misma pauta de títulos. Ejemplos de ancla: día 2 jornada `cmxp9sysz001l9bakcs87q6q3`; día 7 jornada `cmxp9t08h00529baktwuxnx2x`.

### 6.4. Secuencias por jornada (vista de consumo)

| Jornada | Secuencia identificada (consumo) |
|---|---|
| MUL D1 principiante | THEORY → PRACTICE → REFLECTION → AFFIRMATION |
| MUL D1 medio | THEORY → MEDITATION → REFLECTION → INTEGRATION → AFFIRMATION |
| MUL D1 avanzado | THEORY → MEDITATION → PRACTICE → REFLECTION → AFFIRMATION |
| MUL D1 experto | THEORY → MEDITATION → INTEGRATION → INQUIRY → INTEGRATION → AFFIRMATION |
| SVA D1–D7 principiante | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE |
| SVA D1–D7 medio/avanzado/experto | IDENTIFICATION → ORIENTATION → THEORY → AFFIRMATION → JOURNAL → INTEGRATION → CONCLUSION → REFERENCE → PRACTICE → MEDITATION |

---

## 7. Patrones y estructuras recurrentes

### 7.1. Qué aparece casi siempre (sobre 8 jornadas)

| Elemento | Jornadas | % |
|---|---|---|
| Enseñanza teórica | 8/8 | 100 % |
| Práctica o ejercicio | 8/8 | 100 % |
| Afirmación YO SOY | 8/8 | 100 % |
| Reflexión o diario | 8/8 | 100 % |
| Integración / reto / compromiso | 8/8 | 100 % |
| Meditación en al menos una modalidad | 8/8 | 100 % (en MUL principiante no hay meditación formal) |
| Ficha de programa/etapa/objetivo | 7/8 | 87,5 % (solo Svadhisthana) |
| Cierre textual | 7/8 | 87,5 % |
| Referencias | 7/8 | 87,5 % |
| Diario de 5 preguntas | 7/8 | 87,5 % |
| Ejemplo como bloque propio | 0/8 | 0 % |
| Historia como bloque propio | 0/8 | 0 % |
| Audio de meditación real | 0/8 | 0 % |

### 7.2. Frecuencia de funciones (conteo de bloques, no de jornadas)

Conteo aproximado por función observada sobre 153 bloques:

| Función | Bloques | Notas |
|---|---|---|
| THEORY | 18 | 4 en MUL + 14 en SVA (enseñanza central + filosófica × 7) |
| IDENTIFICATION | 14 | 2 × 7 días SVA |
| ORIENTATION | 21 | 3 × 7 días SVA |
| PRACTICE | 30 | coincide con `kind = practice` |
| MEDITATION | 24 | coincide con `kind = meditation` |
| AFFIRMATION | 11 | 4 MUL + 7 SVA |
| JOURNAL | 7 | SVA |
| REFLECTION | 3 | MUL principiante, medio, avanzado |
| INQUIRY | 1 | MUL experto; además va embebida en prácticas expertas SVA |
| INTEGRATION | 10 | coincide con `kind = challenge` |
| CONCLUSION | 7 | SVA |
| REFERENCE | 7 | SVA |

Los 53 `teaching` se descomponen en 14 + 21 + 18.

### 7.3. Secuencias más habituales

1. **Plantilla Svadhisthana** — 7/7 jornadas de ese programa, 7/8 del total en base (87,5 %).
2. **Recorrido Muladhara por modalidad** — 1/8 jornadas; internamente 4 secuencias distintas.

No hay una tercera familia en los datos actuales.

### 7.4. Diferencias entre programas

| Rasgo | Muladhara D1 | Svadhisthana D1–D7 |
|---|---|---|
| Contenido por modalidad | Completo y distinto | Común + práctica/meditación del nivel |
| Profundidad de la enseñanza | Crece con la modalidad | La misma enseñanza para todos los niveles |
| Diario | No | Sí, 5 preguntas |
| Cierre y referencias | No | Sí |
| Meditación principiante | No formal | No (la práctica de 5 min lo dice expresamente) |
| Audio | Fixture en afirmación | Mencionado, no entregado |
| Afirmación | Cambia en avanzado y experto | Una sola, compartida |

No se pueden comparar etapas pedagógicas distintas: solo hay «Reconocer» (Svadhisthana días 1–7) y una jornada de Muladhara sin etapa persistida.

### 7.5. Prácticas asociadas a temas

En Svadhisthana la **forma** de la práctica es estable (duración por nivel, mismos tramos) y el **tema** cambia con el día:

| Día | Tema | Color de la práctica |
|---|---|---|
| 1 | Reconocer | Nombrar emoción y cuerpo |
| 2 | Aceptar | Permitir emoción incómoda sin luchar |
| 3 | Comprender | Distinguir situación, interpretación, emoción |
| 4 | Expresar | Observar cómo se expresó; fórmula de comunicación |
| 5 | Regular | Introducir pausa antes de responder |
| 6 | Vulnerabilidad | Reconocer necesidad y autocuidado |
| 7 | Integrar | Recapitular aprendizajes de la semana |

En medio y avanzado, la práctica **incluye** un tramo «Meditación guiada — escuchar el audio» y, además, existe un bloque `meditation` aparte. Hay por tanto dos sitios que hablan de la misma meditación.

En experto, la práctica es indagación escrita; la meditación de 15 min va en bloque propio. En el día 7 experto, la práctica `cmxp9t08i005o9baka5yg2593` ya incluye el paso 3 de meditación de 15 min, y el bloque `cmxp9t08i005p9bakedzl9cbi` repite esa guía.

### 7.6. Formatos de práctica observados

| Formato | Dónde |
|---|---|
| Pasos numerados breves | MUL principiante; prácticas SVA 5 min |
| Atención corporal / presencia | MUL medio |
| Meditación con instrucciones en texto | MUL medio, avanzado, experto |
| Escritura / preguntas | MUL avanzado y experto; diario SVA; tramo final de prácticas SVA medio/avanzado |
| Observación a lo largo del día | Retos SVA; integración MUL |
| Audio guiado | Anunciado en SVA medio+; archivo ausente |
| Vídeo | Solo fixture MUL |

Distribución de bloques de práctica/meditación por modalidad (todo el corpus):

| Modalidad | `practice` | `meditation` |
|---|---|---|
| principiante | 8 | 0 |
| medio | 8 | 8 |
| avanzado | 8 | 8 |
| experto | 6 | 8 |

MUL principiante no tiene `meditation`. MUL medio tiene `meditation` y no tiene `practice`. MUL experto tiene dos `challenge` y no tiene `practice`.

---

## 8. Análisis de recursos multimedia

### 8.1. Referencias en base

| ID | Bloque | Tipo | Ruta | Archivo en `apps/api/public/media` |
|---|---|---|---|---|
| `cmxp9sxus00089bak1tg4029e` | `cmxp9sxus00079bakq6x59h7z` | image | `muladhara/01/principiante/image/v1/cover.jpg` | sí (18 122 bytes) |
| `cmxp9sxus00099bak4ipzdcr2` | mismo | audio | `muladhara/01/principiante/audio/v1/intro.mp3` | sí (39 868 bytes) |
| `cmxp9sxus000a9bak99gnm0ua` | mismo | video | `muladhara/01/principiante/video/v1/sample.mp4` | sí (1 128 375 bytes) |

Las tres rutas resuelven a archivos publicados. No hay referencias rotas.

### 8.2. Función real de esos archivos

Los `label` son `cover`, `intro` y `sample`. El bloque anfitrión es la afirmación YO SOY. El cuerpo no menciona imagen, audio ni vídeo. **Hecho:** son recursos de demostración técnica. **Hipótesis razonable:** no forman parte del diseño pedagógico de MUL-D01.

### 8.3. Audio anunciado y no persistido

21 bloques `meditation` de Svadhisthana (7 días × 3 niveles) mencionan audio o «pendiente de entrega editorial». Ninguno tiene `mediaRefs`.

Además, 21 bloques `practice` de medio y avanzado (7×2) y la práctica experta del día 7 piden «escucha el audio».

Placeholders literales repetidos:

- «Audio de meditación (2 min) — pendiente de entrega editorial.» — 6 veces (días 2–7 medio). El día 1 medio (`cmxp9sygw001d9bakp93uo9vg`) tiene un aviso más largo, también pendiente.
- «Audio de meditación (5 min) — pendiente de entrega editorial.» — 7 veces (días 1–7 avanzado).

Las meditaciones de 15 min sí traen instrucciones textuales y cierran con «Audio (15 min) — pendiente de entrega editorial.»

### 8.4. Cobertura

| Recurso | Jornadas con referencia válida | Jornadas que lo necesitarían según el texto |
|---|---|---|
| Imagen | 1/8 (demo) | no hay imagen pedagógica en el copy |
| Audio | 1/8 (demo, mal ubicado) | 7/8 (todas las de Svadhisthana, niveles medio+) |
| Vídeo | 1/8 (demo) | 0/8 según el copy editorial |

---

## 9. Bloques potencialmente reutilizables

### 9.1. Reutilización real (mismo texto, varios registros)

| Texto | Veces | IDs / alcance | Tipo |
|---|---|---|---|
| Afirmación MUL «YO SOY presencia, estabilidad y confianza. Habito el momento presente…» | 2 | `cmxp9sxus00079bakq6x59h7z`, `cmxp9sxut000g9bakerpe61de` | Mismo contenido en principiante y medio |
| «Audio de meditación (5 min) — pendiente de entrega editorial.» | 7 | meditaciones avanzado días 1–7 | Placeholder idéntico |
| «Audio de meditación (2 min) — pendiente de entrega editorial.» | 6 | meditaciones medio días 2–7 | Placeholder idéntico |

No hay enseñanzas, prácticas ni diarios con el cuerpo copiado de una jornada a otra.

### 9.2. Misma estructura, contenido distinto

Estos bloques se repiten como **molde editorial**, no como texto reutilizable:

| Molde | Repeticiones | Qué cambia |
|---|---|---|
| Cabecera «Programa 2 · Svadhisthana» | 7 | Solo el número de día (y en D7, «cierre de la primera etapa») |
| «Etapa · Reconocer» | 7 | Párrafo de avance del día |
| Tema / objetivo / idea central | 7 cada uno | Contenido del día |
| Enseñanza central + enseñanzas filosóficas | 7 + 7 | Tema y fuentes |
| Diario de conciencia (5 preguntas) | 7 | Preguntas del día; misma envoltura |
| Reto de integración | 7 | Consigna del día |
| Cierre | 7 | Síntesis del día |
| Referencias y fuentes | 7 | Fuentes del día + nota de rigor |
| Práctica N minutos | 7 por nivel | Objetivo y pasos del día; misma osamenta (duración, objetivo, pasos, resultado esperado) |
| Meditación guiada N minutos | 7 por nivel medio+ | En 2 y 5 min, casi solo el placeholder |

La cabecera de programa es el candidato más claro a componente compartido: el cuerpo es casi idéntico.

### 9.3. Específicos de una jornada o modalidad

- Todas las enseñanzas, diarios, retos y prácticas de Svadhisthana (salvo placeholders).
- Las cuatro enseñanzas de Muladhara.
- Las afirmaciones de Svadhisthana (una por día) y las variantes avanzado/experto de Muladhara.
- El ejercicio «volver al presente», el mapa de seguridad, el compromiso del día.

Similitud temática (todas hablan de emociones o de seguridad) **no** es reutilización.

---

## 10. Anomalías y problemas detectados

### 10.1. Cobertura

- 139 jornadas de producto no están en base (Muladhara 2–21, Svadhisthana 8–21, programas 3–7 completos).
- No hay jornadas sin contenido entre las 8 presentes.

### 10.2. Contenido duplicado o repetido

- Afirmación MUL principiante = medio (duplicado intencional según el seed; en base son dos filas).
- Placeholders de audio repetidos (ver §9.1).
- Día 7 experto: la práctica incluye la meditación de 15 min y el bloque siguiente la repite.

### 10.3. Multimedia

- 3 referencias válidas, las 3 en un bloque cuya función no es multimedia.
- 21 meditaciones sin archivo.
- 0 audios de meditación reales.

### 10.4. Clasificación ambigua

- `kind = other` cubre 4 funciones distintas.
- `kind = teaching` cubre ficha, orientación y teoría.
- `kind = challenge` cubre reto cotidiano y, en MUL experto, trabajo escrito.
- La app etiqueta todo `other` como «Reflexión», también cierre y referencias.

### 10.5. Contenido mezclado en un solo campo

- Enseñanzas filosóficas: dos tradiciones + aplicación + a veces nota de rigor, en un solo `body`.
- Prácticas medio/avanzado: observación + meditación + escritura en un solo `body`.
- Enseñanza central día 3: teoría + ejemplo desarrollado.
- Enseñanza central día 5: teoría + procedimiento de 5 pasos.
- Diario: instrucción de guardado + 5 preguntas + nota de niveles.

### 10.6. Orden

- SVA principiante: `sortOrder` 0–11 y luego 20. El salto es deliberado en el seed para dejar la práctica al final.
- La vista de la app hereda ese orden: cierre y referencias antes de la práctica.
- El orden de modalidades que devuelve la API es alfabético por `slug` (`avanzado`, `experto`, `medio`, `principiante`); la app las reordena a principiante → experto.

### 10.7. Diferencia entre estructura almacenada y estructura presentada

| Aspecto | En base | En la app |
|---|---|---|
| SVA medio/avanzado/experto | Solo 2 bloques | 14 bloques (comunes + nivel) |
| SVA principiante | 13 bloques, práctica al final | 13 bloques, mismo orden relativo |
| MUL | 4 modalidades independientes | Se muestra solo la modalidad elegida |
| Diario | Texto en `other` | Formulario si el título contiene «diario de conciencia» |
| Home (teaser) | Primer `teaching` de principiante | En SVA ese bloque es la ficha «Programa 2 · Svadhisthana», no la enseñanza del día |

### 10.8. Contenido incompleto

- Audios de meditación pendientes (declarado en el propio texto).
- MUL D1 no incluye objetivo, idea central, diario, cierre ni referencias, aunque DOC-02 los propone como estructura común. **Hecho:** no están en base. **Hipótesis:** el seed siguió DOC-03.1 §4.1, no la plantilla posterior de DOC-03.2.

### 10.9. Contenido que parezca de otra jornada

No se observó. Los cierres de Svadhisthana aluden al día anterior o a la semana, de forma coherente con el ordinal.

---

## 11. Ejemplos reales de contenido

### 11.1. THEORY (Muladhara principiante)

Bloque `cmxp9sxus00049bakvfl03x7f`:

> La seguridad es una necesidad humana fundamental. A menudo buscamos sentirnos seguros intentando controlar lo que sucede a nuestro alrededor.

### 11.2. PRACTICE breve (Muladhara principiante)

Bloque `cmxp9sxus00059bakhtmej16e`: cuatro pasos corporales y tres preguntas. Función práctica; formato lista.

### 11.3. EXAMPLE embebido (Svadhisthana día 3)

Bloque `cmxp9sz3a002h9bak156c1s8t`, `kind = teaching`:

> Imagina que envías un mensaje a alguien importante para ti y no recibes respuesta.  
> Ante una misma situación pueden aparecer interpretaciones diferentes…

Es un ejemplo ilustrativo dentro de la enseñanza, no un bloque `EXAMPLE`.

### 11.4. PRACTICE compuesta (Svadhisthana día 1 medio)

Bloque `cmxp9sygw001c9bakh0mhw1lr`: observación, exploración corporal, «escucha el audio», reflexión escrita. Un solo registro mezcla tres formatos de práctica.

### 11.5. MEDITATION sin recurso (Svadhisthana día 2 medio)

Bloque `cmxp9syt000229bakl0hve4m4`:

> Audio de meditación (2 min) — pendiente de entrega editorial.

Función prevista: meditación. Formato actual: aviso. Recurso: ninguno.

### 11.6. JOURNAL

Bloque `cmxp9sygw00169bakkoe4c6cr`: cinco preguntas numeradas. La app lo convierte en formulario por el título, no por el `kind`.

### 11.7. AFFIRMATION con media de demo

Bloque `cmxp9sxus00079bakq6x59h7z`: texto YO SOY + imagen, audio y vídeo. El medio no ilustra la afirmación.

### 11.8. CONCLUSION

Bloque `cmxp9sygw00189bakqtrov4md`: síntesis del día 1 y frase de cierre. `kind = other`.

### 11.9. REFERENCE

Bloque `cmxp9sygw00199bak2lydy7m2`: Bhagavad Gita + Salovey y Mayer + nota de rigor.

---

## 12. Conclusiones y recomendaciones

### 12.1. Respuestas con datos

1. **¿Qué partes diferenciables componen realmente las jornadas?**  
   En Muladhara D1: enseñanza, práctica o meditación, reflexión, integración (desde medio), afirmación; en experto, también indagación y trabajo escrito.  
   En Svadhisthana D1–D7: identificación, orientación (tema, objetivo, idea), dos enseñanzas, afirmación, diario, reto, cierre, referencias, práctica del nivel y, desde medio, meditación.

2. **¿Existe una estructura pedagógica común?**  
   Hay **dos** estructuras. La más repetida es la plantilla Svadhisthana (7 jornadas idénticas en forma). Muladhara D1 sigue otra. No hay base para afirmar una estructura única de los 7 programas.

3. **¿Qué tipos de prácticas hay?**  
   Ejercicio breve de presencia, meditación en texto, meditación anunciada en audio, práctica temporizada por nivel, escritura reflexiva, diario, reto cotidiano, indagación experta, trabajo de registro a lo largo del día.

4. **¿Qué formatos se usan?**  
   Casi todo es texto plano con listas. El audio pedagógico está pendiente. Imagen y vídeo solo aparecen como demo.

5. **¿Qué bloques podrían ser componentes editoriales independientes?**  
   Moldes claros: cabecera de programa, ficha de etapa, tema/objetivo/idea, enseñanza, enseñanza con fuentes, afirmación, diario, reto, cierre, referencias, práctica por nivel, meditación por nivel. Reutilización literal hoy: casi solo placeholders y una afirmación duplicada.

6. **¿Qué diferencias hay entre jornadas?**  
   Entre programas: layout, profundidad por modalidad, diario, cierre, multimedia. Entre días de Svadhisthana: cambia el tema y el texto; la forma se mantiene. El día 7 añade cierre de etapa y una práctica experta que incorpora la meditación.

7. **¿Qué modelo conceptual permitiría representarlo con flexibilidad?**  
   Separar **función pedagógica**, **formato** y **recurso**; permitir bloques compartidos por jornada y bloques propios de modalidad; tratar audio/vídeo como recursos asociados, no como tipo de bloque. Esto es una conclusión de análisis, no un diseño de tablas.

### 12.2. Estadísticas de cierre

| Métrica | Valor |
|---|---|
| Jornadas en base | 8 |
| Jornadas de producto previstas | 147 |
| Cobertura | 5,4 % |
| Jornadas con teoría | 100 % |
| Jornadas con ejemplo en bloque propio | 0 % |
| Jornadas con ejemplo embebido detectable | 4/8 (días SVA 2, 3, 4 y 6) = 50 % |
| Jornadas con práctica | 100 % |
| Jornadas con meditación en algún nivel | 100 % |
| Bloques `practice` | 30 |
| Bloques `meditation` | 24 |
| Meditaciones con audio real | 0 |
| Bloques con media | 1/153 (0,7 %) |
| Secuencia más frecuente | Plantilla Svadhisthana (7/8 jornadas) |

### 12.3. Recomendaciones (sin diseñar la solución)

- Tratar este informe como inventario del patrimonio **actual**, no del catálogo completo.
- En un diseño posterior, no usar `kind` como única taxonomía: hoy oculta diario, cierre, referencias y ficha.
- Resolver la ubicación de la práctica respecto al cierre antes de escalar seeds.
- No interpretar los tres archivos de Muladhara como multimedia pedagógica.
- Cuando lleguen audios, asociarlos al bloque de meditación, no a la afirmación.
- Volver a auditar cuando existan Muladhara días 2–21 u otro programa: la estructura común aún no está demostrada fuera de estas 8 jornadas.

### 12.4. Método y límites

- Lectura de las 8 jornadas y 153 bloques en la base de desarrollo.
- Contraste con el esquema Prisma, la API de contenido y el layout de la pantalla de actividad, solo para explicar almacenamiento y presentación.
- Los seeds del repositorio coinciden con lo observado; la fuente de este informe es la base, no el seed.
- No se modificó ningún dato.

---

## Anexo A. Identificadores de programas y modalidades

| Programa | ID |
|---|---|
| muladhara | `cmxlyrwdg00009btk643pxx77` |
| svadhisthana | `cmxoxvqqs000u9btkyrt0ll6d` |

Modalidades Muladhara D1: principiante `cmxp9sxus00039bak814xiarv`, medio `cmxp9sxus000b9bakhchsxbxz`, avanzado `cmxp9sxut000h9bakl9x8q9en`, experto `cmxp9sxut000n9baknbf9ykbf`.

Modalidades Svadhisthana D1: principiante `cmxp9sygv000x9bakyq1jh577`, medio `cmxp9sygw001b9bak91oqx3iu`, avanzado `cmxp9sygw001e9bak8kjn6sh1`, experto `cmxp9sygw001h9bakgq0kukdo`.

El resto de IDs de jornada está en §4. Cada bloque es verificable por `GET /content/programs/{slug}/days/{ordinal}` o por consulta de `EditorialContentBlock`.
