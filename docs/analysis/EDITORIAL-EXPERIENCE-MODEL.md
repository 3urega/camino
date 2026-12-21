# Modelo de experiencia secuencial de las jornadas

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Tipo** | Análisis y propuesta editorial (sin implementación) |
| **Fecha** | 2026-12-19 |
| **Fuentes** | [`CONTENT-DATABASE-AUDIT.md`](CONTENT-DATABASE-AUDIT.md); base de datos editorial (8 jornadas, 153 bloques); DOC-02 §4–§5 |
| **Estado** | Propuesta para validación humana |
| **Restricción** | No se modificó base de datos, esquema, seeds, API ni aplicación |

Este documento distingue tres planos:

- **Observado:** lo que hay hoy en base y cómo lo muestra la app.
- **Propuesto:** gramática, fases, descomposición y recorridos.
- **Pendiente:** decisiones que requieren validación humana.

No se inventa contenido. Cada paso propuesto apunta a un identificador original.

---

## 1. Resumen ejecutivo

Las jornadas actuales se presentan como una pila de bloques de texto. El contenido, en cambio, ya tiene intenciones pedagógicas distintas: orientar, enseñar, practicar, meditar, reflexionar, escribir, integrar y cerrar.

**Propuesta:** construir cada jornada como un recorrido de pasos independientes, usando un catálogo cerrado de **diez tipos** y **cinco fases**. Los diez tipos bastan para representar las 8 jornadas y las 4 modalidades si se cumplen estas condiciones:

1. La ficha de programa y etapa se trata como `ORIENTATION`, o como metadato de jornada (decisión humana).
2. Las referencias bibliográficas quedan como complemento de la enseñanza, no como tipo nuevo.
3. La indagación experta se expresa con `JOURNAL`, `REFLECTION` o `PRACTICE`, según pida escribir, pensar o actuar.
4. Audio, vídeo e imagen son formatos o recursos, no tipos.
5. Un ejemplo breve permanece dentro de `TEACHING`. Un ejemplo desarrollado puede ser `EXAMPLE`.

La atomicidad no depende de la longitud. Se divide un bloque cuando cambia la **intención**, la **actividad** o la **experiencia**. El caso más claro son las prácticas de Svadhisthana medio y avanzado: un solo texto contiene observación, meditación y escritura.

Hay **dos familias de recorrido**, no una plantilla única:

- **Muladhara día 1:** cada modalidad es un contenido distinto.
- **Svadhisthana días 1–7:** bloques compartidos + práctica y meditación del nivel.

La progresión de profundidad ya existe en el contenido. Principiante es breve y guiado. Medio añade observación y, desde Svadhisthana, meditación. Avanzado añade estudio y elaboración. Experto añade indagación y trabajo a lo largo del día.

La siguiente fase (editor visual y presentación progresiva) solo debería empezar cuando se validen esta gramática y las decisiones del §10.

---

## 2. Catálogo definitivo propuesto de tipos de bloques

### 2.1. Evaluación de los diez tipos iniciales

| Código | ¿Hace falta? | Evidencia en las 8 jornadas |
|---|---|---|
| `ORIENTATION` | Sí | Svadhisthana: tema, objetivo, idea central; también ficha de programa y etapa |
| `TEACHING` | Sí | Todas las jornadas |
| `EXAMPLE` | Sí, con uso restringido | Día 3: el mensaje sin respuesta es un ejemplo desarrollado. El resto son ilustraciones breves dentro de la enseñanza |
| `PRACTICE` | Sí | Todas las jornadas, en alguna modalidad |
| `MEDITATION` | Sí | Muladhara medio/avanzado/experto; Svadhisthana medio/avanzado/experto |
| `REFLECTION` | Sí | Muladhara; tramos de escritura breve dentro de prácticas |
| `JOURNAL` | Sí | Diario de 5 preguntas en Svadhisthana; indagación escrita experta |
| `INTEGRATION` | Sí | Retos, integración cotidiana, compromiso del día |
| `AFFIRMATION` | Sí | 11 bloques YO SOY |
| `CLOSING` | Sí | Cierre textual en las 7 jornadas de Svadhisthana. Muladhara no tiene cierre propio: no se inventa |

**Conclusión propuesta:** los diez tipos son suficientes. No se añade un undécimo tipo.

### 2.2. Contenidos que no se convierten en tipo

| Contenido observado | Tratamiento propuesto | Motivo |
|---|---|---|
| Ficha «Programa 2 · Svadhisthana» y «Etapa · Reconocer» | `ORIENTATION` o cromado de jornada | Sitúa el recorrido; no enseña el tema |
| Referencias y fuentes | Complemento de `TEACHING` | El usuario no necesita un paso obligatorio para leer la bibliografía |
| Audio, vídeo, imagen | Formato o recurso del bloque | La auditoría ya separó función y medio |
| Placeholder «audio pendiente» | Estado del recurso, no tipo | El bloque sigue siendo `MEDITATION` |
| Indagación / investigación personal | `JOURNAL` si hay escritura; `REFLECTION` si es pregunta; `PRACTICE` si es actividad guiada | La intención cabe en tipos existentes |
| Dos tradiciones en «Enseñanzas filosóficas» | Un `TEACHING`, o dos `TEACHING` si el editor quiere dos pasos | Sigue siendo enseñanza |

### 2.3. Correspondencia con el `kind` actual

| `kind` almacenado | Tipo propuesto habitual | Excepciones |
|---|---|---|
| `teaching` | `TEACHING` u `ORIENTATION` | Día 3 enseñanza central: `EXAMPLE` + `TEACHING` |
| `practice` | `PRACTICE` | Medio/avanzado SVA: dividir en `PRACTICE` + `MEDITATION` + `JOURNAL`/`REFLECTION` |
| `meditation` | `MEDITATION` | — |
| `affirmation` | `AFFIRMATION` | — |
| `challenge` | `INTEGRATION` | El mapa escrito de Muladhara experto puede ser `JOURNAL` de jornada (decisión) |
| `other` | `REFLECTION`, `JOURNAL` o `CLOSING` | Referencias: complemento, no paso |

---

## 3. Definición de las cinco fases

Las fases agrupan la experiencia. No son tipos de bloque.

| Fase | Propósito para la persona | Tipos que suelen habitarla | ¿Obligatoria? |
|---|---|---|---|
| `PREPARAR` | Situar el día y disponer la atención | `ORIENTATION` | No. Muladhara día 1 no tiene ficha propia |
| `COMPRENDER` | Entender el tema | `TEACHING`, `EXAMPLE` | Casi siempre presente en el corpus |
| `EXPERIMENTAR` | Hacer, contemplar, observar | `PRACTICE`, `MEDITATION`, `REFLECTION` | Casi siempre presente |
| `INTEGRAR` | Llevar el aprendizaje a la vida y a la palabra propia | `JOURNAL`, `INTEGRATION`, `AFFIRMATION` | Presente en las 8 jornadas, con formas distintas |
| `CERRAR` | Sintetizar y despedir | `CLOSING`; a veces `AFFIRMATION` si no hay cierre textual | No. Muladhara cierra con afirmación |

Reglas de fase:

- Una fase puede tener uno o varios bloques.
- Una jornada puede omitir fases.
- El orden propuesto de fases es PREPARAR → COMPRENDER → EXPERIMENTAR → INTEGRAR → CERRAR.
- Ese orden **reordena** Svadhisthana respecto a la app actual, donde la práctica aparece después del cierre. El reorden es propuesta, no un hecho observado.
- La persona avanza a su ritmo. Una fase no implica un temporizador obligatorio.

### 3.1. Orden propuesto frente a orden observado

**Observado en la app, Svadhisthana medio:**  
ficha → enseñanza → afirmación → diario → reto → cierre → referencias → práctica → meditación.

**Propuesto:**  
PREPARAR → COMPRENDER → EXPERIMENTAR (práctica, meditación, reflexión de la práctica) → INTEGRAR (diario, reto, afirmación) → CERRAR.  
Las referencias quedan como anexo consultable, no como paso del recorrido.

Motivo: la práctica y la meditación son la experiencia del día. El diario y el reto recogen lo vivido. El cierre despide. El orden actual interrumpe esa secuencia.

---

## 4. Características de cada tipo

Características **comunes a todos los bloques**:

- Identificador estable.
- Tipo del catálogo.
- Fase a la que pertenece.
- Orden dentro del recorrido.
- Título.
- Cuerpo o fragmentos del contenido original.
- Modalidad o marca de compartido.
- Trazabilidad al bloque original.
- Formato de presentación.
- Recursos asociados, si existen.
- Duración, si el original la indica.
- Si pide interacción.

Características **específicas**: las de cada ficha.

### 4.1. ORIENTATION

| Campo | Definición |
|---|---|
| Código | `ORIENTATION` |
| Nombre | Orientación |
| Propósito | Presentar tema, objetivo, idea central y, si se decide, el marco de programa y etapa |
| Usar cuando | El texto sitúa el día o declara qué se va a explorar |
| No usar cuando | El texto explica el concepto: eso es `TEACHING` |
| Características | Breve; una idea por paso o una ficha agrupada; sin actividad |
| Formatos | `TEXT`, `RICH_TEXT` |
| Interacción | No, salvo continuar |
| Duración | No suele tenerla |
| Multimedia | Posible imagen de programa; hoy no hay imagen pedagógica |
| Ejemplo real | `cmxp9sygv00119bakbyi9p9t2` — «Aprender a identificar las emociones que experimentamos…» |

### 4.2. TEACHING

| Campo | Definición |
|---|---|
| Código | `TEACHING` |
| Nombre | Enseñanza |
| Propósito | Explicar conceptos, fundamentos y perspectivas |
| Usar cuando | El texto desarrolla el tema, con o sin fuentes |
| No usar cuando | El texto pide hacer una actividad o solo ilustra con un caso desarrollado |
| Características | Una intención: comprender. Puede incluir un ejemplo breve. Las fuentes pueden ir al pie |
| Formatos | `TEXT`, `RICH_TEXT`; `AUDIO` futuro si se narra la enseñanza |
| Interacción | Lectura; continuar |
| Duración | Opcional |
| Multimedia | Imagen o audio de apoyo, no como función |
| Ejemplo real | `cmxp9sxus00049bakvfl03x7f` — enseñanza de seguridad y presencia |

### 4.3. EXAMPLE

| Campo | Definición |
|---|---|
| Código | `EXAMPLE` |
| Nombre | Ejemplo |
| Propósito | Ilustrar una enseñanza con una situación, analogía o caso |
| Usar cuando | El ejemplo está desarrollado y puede sostenerse solo, antes o después de la explicación |
| No usar cuando | Es una frase ilustrativa dentro de un párrafo («Por ejemplo, podemos sentir tristeza…») |
| Características | Situación reconocible; vínculo explícito con la enseñanza; sin pedir todavía la práctica del día |
| Formatos | `TEXT`, `RICH_TEXT`, `IMAGE` |
| Interacción | Lectura |
| Duración | No |
| Multimedia | Imagen posible; hoy no hay |
| Ejemplo real | `cmxp9sz3a002h9bak156c1s8t` — «Imagina que envías un mensaje…» (hoy embebido en la enseñanza) |

### 4.4. PRACTICE

| Campo | Definición |
|---|---|
| Código | `PRACTICE` |
| Nombre | Práctica |
| Propósito | Actividad guiada y participativa, distinta de la meditación formal |
| Usar cuando | Hay pasos, observación dirigida o un ejercicio con objetivo |
| No usar cuando | La actividad es contemplación sostenida (`MEDITATION`) o solo preguntas (`REFLECTION`/`JOURNAL`) |
| Características | Objetivo; pasos; duración si existe; resultado esperado si existe. Una práctica, una actividad principal |
| Formatos | `TEXT`, `INTERACTIVE` (pasos), `AUDIO` si la guía es hablada |
| Interacción | Sí: realizar los pasos |
| Duración | Frecuente (5, 10, 20, 25–30 min) |
| Multimedia | Audio o vídeo de guía |
| Ejemplo real | `cmxp9sxus00059bakhtmej16e` — «Ejercicio: volver al presente» |

### 4.5. MEDITATION

| Campo | Definición |
|---|---|
| Código | `MEDITATION` |
| Nombre | Meditación |
| Propósito | Experiencia contemplativa guiada |
| Usar cuando | El texto o el audio propone sostener la atención un tiempo |
| No usar cuando | Es un ejercicio breve de presencia mezclado con otras tareas; entonces puede seguir siendo `PRACTICE` o dividirse |
| Características | Duración; instrucciones o audio; aviso de cuidado si el original lo trae |
| Formatos | `TEXT`, `AUDIO`; `VIDEO` posible |
| Interacción | Reproducir, pausar, continuar; o seguir el texto |
| Duración | Sí: 2, 5, 15, 15–20 min en el corpus |
| Multimedia | El audio es el formato natural cuando exista |
| Ejemplo real | `cmxp9sxus000d9bakwou6a8r2` — práctica de presencia de 2 minutos, hoy solo texto |

### 4.6. REFLECTION

| Campo | Definición |
|---|---|
| Código | `REFLECTION` |
| Nombre | Reflexión |
| Propósito | Preguntas para observar y tomar conciencia |
| Usar cuando | Hay una o varias preguntas de toma de conciencia, sin diario persistente de cinco ítems |
| No usar cuando | El bloque es el diario de conciencia de la jornada (`JOURNAL`) |
| Características | Preguntas abiertas; sin respuesta correcta |
| Formatos | `TEXT`; `FORM` opcional si se quiere recoger la respuesta sin convertirlo en diario |
| Interacción | Pensar; opcionalmente escribir |
| Duración | A veces (p. ej. 4 min dentro de una práctica) |
| Multimedia | No necesaria |
| Ejemplo real | `cmxp9sxus00069bakcrz6os11` — «¿Estoy viviendo principalmente el momento presente…?» |

### 4.7. JOURNAL

| Campo | Definición |
|---|---|
| Código | `JOURNAL` |
| Nombre | Diario |
| Propósito | Escritura y registro personal |
| Usar cuando | El original pide escribir y, en Svadhisthana, guardar en el diario |
| No usar cuando | La pregunta es solo para pensar, sin registro |
| Características | Consignas de escritura; preguntas numeradas si las hay; persistencia local ya existente en la app para el diario SVA |
| Formatos | `FORM`, `TEXT` |
| Interacción | Sí: escribir y guardar |
| Duración | A veces |
| Multimedia | No |
| Ejemplo real | `cmxp9sygw00169bakkoe4c6cr` — Diario de conciencia, día 1 |

### 4.8. INTEGRATION

| Campo | Definición |
|---|---|
| Código | `INTEGRATION` |
| Nombre | Integración |
| Propósito | Aplicar el aprendizaje a la vida cotidiana |
| Usar cuando | Hay un reto, una pausa durante el día o un compromiso |
| No usar cuando | La actividad ocurre solo en el momento de la sesión (`PRACTICE`) |
| Características | Consigna para fuera de la pantalla; criterio de cierre del día si el original lo trae |
| Formatos | `TEXT`, `INTERACTIVE` (marcar reto) |
| Interacción | Realizar durante el día; la app ya permite marcar el reto |
| Duración | «Durante el día», no una sesión cerrada |
| Multimedia | No necesaria |
| Ejemplo real | `cmxp9sygw00179bakrxko1tn0` — «Tres pausas de conciencia emocional» |

### 4.9. AFFIRMATION

| Campo | Definición |
|---|---|
| Código | `AFFIRMATION` |
| Nombre | Afirmación |
| Propósito | Fórmula breve de integración personal, YO SOY |
| Usar cuando | El texto es la afirmación del día o de la modalidad |
| No usar cuando | El texto es una síntesis narrativa: eso es `CLOSING` |
| Características | Primera persona; breve; relacionada con el tema |
| Formatos | `TEXT`; `AUDIO` futuro |
| Interacción | Leer o repetir; continuar |
| Duración | No |
| Multimedia | Audio posible. Los tres archivos actuales de Muladhara principiante son demo y no deben viajar con la afirmación |
| Ejemplo real | `cmxp9sxus00079bakq6x59h7z` |

### 4.10. CLOSING

| Campo | Definición |
|---|---|
| Código | `CLOSING` |
| Nombre | Cierre |
| Propósito | Síntesis y conclusión de la jornada |
| Usar cuando | Existe un mensaje de cierre en el original |
| No usar cuando | No hay texto de cierre. No se redacta uno nuevo |
| Características | Recoge el sentido del día; no introduce práctica nueva |
| Formatos | `TEXT`, `RICH_TEXT` |
| Interacción | Lectura; marcar día completado puede vivir fuera del bloque |
| Duración | No |
| Multimedia | No necesaria |
| Ejemplo real | `cmxp9sygw00189bakqtrov4md` — «Hoy hemos iniciado el recorrido por nuestro mundo emocional.» |

---

## 5. Criterios de atomicidad y descomposición

### 5.1. Criterios

Un bloque original **se mantiene** si tiene una intención principal, aunque contenga listas, matices o un ejemplo breve.

Un bloque original **se divide** si reúne dos o más de estas intenciones:

- explicar
- ilustrar con un caso desarrollado
- hacer una actividad
- meditar
- preguntarse
- escribir y registrar
- comprometerse para el día
- cerrar

No se divide por número de caracteres. No se inventan frases para rellenar el hueco entre fragmentos.

Cada unidad resultante conserva el texto original que le corresponde. Si un encabezado («Duración total», «Resultado esperado») pertenece a todo el bloque compuesto, se asigna al primer paso o se repite solo como metadato de duración, sin reescribir el cuerpo.

### 5.2. Dependencias

- Un `EXAMPLE` depende de la `TEACHING` que ilustra.
- Una `MEDITATION` anunciada dentro de una práctica depende del bloque `MEDITATION` del mismo nivel, cuando ambos existen.
- Un `JOURNAL` de práctica depende de haber hecho la práctica.
- Los bloques compartidos de Svadhisthana se definen una vez y se reutilizan en las cuatro modalidades.

### 5.3. Inventario de atomicidad — Muladhara día 1

| ID original | Modalidad | ¿Mantener? | Unidades | Tipos resultantes | Texto asignado | Dependencias |
|---|---|---|---|---|---|---|
| `cmxp9sxus00049bakvfl03x7f` | principiante | Sí | 1 | `TEACHING` | Cuerpo completo | — |
| `cmxp9sxus00059bakhtmej16e` | principiante | Sí, con observación | 1 | `PRACTICE` | Pasos + «Pregúntate» | Las 3 preguntas cierran el mismo ejercicio; hay otra `REFLECTION` después |
| `cmxp9sxus00069bakcrz6os11` | principiante | Sí | 1 | `REFLECTION` | Pregunta única | — |
| `cmxp9sxus00079bakq6x59h7z` | principiante | Sí | 1 | `AFFIRMATION` | Texto YO SOY | Media demo: no forma parte del paso |
| `cmxp9sxus000c9bakg47ancm4` | medio | Sí | 1 | `TEACHING` | Cuerpo completo | — |
| `cmxp9sxus000d9bakwou6a8r2` | medio | Sí | 1 | `MEDITATION` | Guía de 2 min | Formato `TEXT` |
| `cmxp9sxut000e9bak0d9pqach` | medio | Sí | 1 | `REFLECTION` | 3 preguntas | — |
| `cmxp9sxut000f9bak5fd3ne6l` | medio | Sí | 1 | `INTEGRATION` | Pregunta cotidiana | — |
| `cmxp9sxut000g9bakerpe61de` | medio | Sí | 1 | `AFFIRMATION` | Mismo texto que principiante | Compartido de hecho, hoy duplicado |
| `cmxp9sxut000i9bakjrpqwq4f` | avanzado | Sí | 1 | `TEACHING` | Budismo + estoicismo | Dos perspectivas, una intención: enseñar |
| `cmxp9sxut000j9bakon0lbis3` | avanzado | Sí | 1 | `MEDITATION` | Guía de 5 min | — |
| `cmxp9sxut000k9bakwxb2k3es` | avanzado | Sí | 1 | `PRACTICE` | Ejercicio escrito de 3 situaciones | Podría verse como `JOURNAL`; se propone `PRACTICE` porque es un ejercicio guiado de la sesión |
| `cmxp9sxut000l9bakdx9p7cz3` | avanzado | Sí | 1 | `REFLECTION` | Una pregunta | — |
| `cmxp9sxut000m9bak7yfzrtxr` | avanzado | Sí | 1 | `AFFIRMATION` | Variante | — |
| `cmxp9sxut000o9bakgvcgpqhp` | experto | Sí | 1 | `TEACHING` | Marco de investigación + dos perspectivas | Las preguntas orientan; la escritura viene después |
| `cmxp9sxut000p9bakaksxhqmb` | experto | Sí | 1 | `MEDITATION` | 15–20 min con preguntas | — |
| `cmxp9sxut000q9bakw7gkx4h8` | experto | Decisión | 1 | `INTEGRATION` o `JOURNAL` | Mapa a lo largo del día | Ocurre fuera de la sesión |
| `cmxp9sxut000r9baknpu1i7zk` | experto | Sí | 1 | `JOURNAL` | Pregunta para escribir | — |
| `cmxp9sxut000s9bakz75ym27c` | experto | Sí | 1 | `INTEGRATION` | Compromiso del día | — |
| `cmxp9sxut000t9bakc75hwbts` | experto | Sí | 1 | `AFFIRMATION` | Variante | — |

### 5.4. Inventario de atomicidad — Svadhisthana, bloques compartidos

Patrón común a los días 1–7. Los IDs cambian; la decisión de atomicidad es la misma, salvo el día 3.

| Pieza compartida | ¿Mantener? | Unidades | Tipo | Notas |
|---|---|---|---|---|
| Programa 2 · Svadhisthana | Sí | 1 | `ORIENTATION` | O cromado; ver §10 |
| Etapa · Reconocer | Sí | 1 | `ORIENTATION` | En día 2–7 el texto hace de puente con el día anterior |
| Tema central | Sí | 1 | `ORIENTATION` | Puede agruparse con objetivo e idea |
| Objetivo del día | Sí | 1 | `ORIENTATION` | Igual |
| Idea central | Sí | 1 | `ORIENTATION` | Igual |
| Enseñanza central | Sí, salvo día 3 | 1 | `TEACHING` | Ejemplos breves de días 2 y 4 permanecen dentro |
| Enseñanza central día 3 `cmxp9sz3a002h9bak156c1s8t` | Dividir | 2 | `EXAMPLE` + `TEACHING` | Ejemplo: «Imagina que envías un mensaje…» hasta las emociones distintas. Enseñanza: desde «Esto nos permite comprender…» |
| Enseñanzas filosóficas | Sí | 1 | `TEACHING` | Analogía del agua del día 6 permanece dentro: es breve |
| Enseñanza central día 5 | Sí | 1 | `TEACHING` | Los cinco pasos se explican; la práctica del día los aplica después |
| Afirmación | Sí | 1 | `AFFIRMATION` | Compartida por las 4 modalidades |
| Diario de conciencia | Sí | 1 | `JOURNAL` | 5 preguntas + nota de guardado |
| Reto de integración | Sí | 1 | `INTEGRATION` | — |
| Cierre | Sí | 1 | `CLOSING` | — |
| Referencias y fuentes | No es paso | 0 pasos | Complemento de `TEACHING` | El texto se conserva como anexo |

IDs de enseñanza central por día:  
D1 `cmxp9sygw00139bak512pv02s` · D2 `cmxp9syt0001s9bakecdynt9c` · D3 `cmxp9sz3a002h9bak156c1s8t` · D4 `cmxp9szdf00369bak542stmn0` · D5 `cmxp9sznu003v9bak8cjbhzzu` · D6 `cmxp9szy5004k9bakquqh9qdu` · D7 `cmxp9t08h00599bak1gyvpa6x`.

### 5.5. Inventario de atomicidad — prácticas y meditaciones por nivel

**Principiante, práctica 5 min:** mantener como 1 `PRACTICE`. Los cuatro minutos son una sola actividad guiada. IDs: D1 `cmxp9sygw001a9bak2ekasn9r`, D2 `cmxp9syt0001z9bakzccczzjc`, D3 `cmxp9sz3a002o9bakyryyvet3`, D4 `cmxp9szdf003d9bak9cjv9z9p`, D5 `cmxp9sznu00429bakid1p70v0`, D6 `cmxp9szy5004r9bakzvkvek67`, D7 `cmxp9t08h005g9bak44iinimy`.

**Medio, práctica 10 min:** dividir en 3 unidades.

| Unidad | Fragmento original | Tipo |
|---|---|---|
| A | Observación + exploración (pasos 1–2) | `PRACTICE` |
| B | «Meditación guiada — 2 minutos. Escucha el audio…» | `MEDITATION` |
| C | Reflexión escrita (paso 4) | `JOURNAL` si se guarda; `REFLECTION` si solo se piensa. Propuesta: `JOURNAL` porque el original dice «Escribe» |

El bloque `meditation` del mismo nivel se mantiene como `MEDITATION`. Hay dependencia y posible duplicado con la unidad B. Decisión humana: fusionar o dejar la práctica apuntando al bloque de meditación.

IDs medio práctica / meditación:  
D1 `cmxp9sygw001c9bakh0mhw1lr` / `cmxp9sygw001d9bakp93uo9vg`  
D2 `cmxp9syt000219bakf2bn391a` / `cmxp9syt000229bakl0hve4m4`  
D3 `cmxp9sz3b002q9bakc47higpn` / `cmxp9sz3b002r9bakzzcdbmrq`  
D4 `cmxp9szdf003f9bak40khnc64` / `cmxp9szdf003g9baknksa32ub`  
D5 `cmxp9sznu00449bakkaio792w` / `cmxp9sznu00459bakjku6ufnz`  
D6 `cmxp9szy5004t9bakjez9rqkf` / `cmxp9szy5004u9bakpwqidj8g`  
D7 `cmxp9t08i005i9bakb8ie4heg` / `cmxp9t08i005j9bakr9og018n`

**Avanzado, práctica 20 min:** dividir en 3 unidades: autoobservación `PRACTICE` (8 min), meditación `MEDITATION` (5 min), integración escrita `JOURNAL` (7 min).

IDs:  
D1 `cmxp9sygw001f9bak4vb38214` / `cmxp9sygw001g9bakxi8xja4m`  
D2 `cmxp9syt000249baka71g8pkr` / `cmxp9syt000259bak0kkyua9y`  
D3 `cmxp9sz3b002t9bakjq3hn6ev` / `cmxp9sz3b002u9bakrzsvcrny`  
D4 `cmxp9szdg003i9bak48z2q5um` / `cmxp9szdg003j9bak4z9gznf9`  
D5 `cmxp9sznu00479bakctsx07o4` / `cmxp9sznu00489bakl8w9g9q1`  
D6 `cmxp9szy5004w9bakmifzpg7q` / `cmxp9szy5004x9bak31zztku6`  
D7 `cmxp9t08i005l9bakjiynimct` / `cmxp9t08i005m9bakhs2zet8d`

**Experto, práctica 25–30 min (días 1–6):** dividir en 2 unidades: comprensión filosófica `PRACTICE` (releer y considerar una pregunta) y autoindagación `JOURNAL` (preguntas + «escribe» / «anota»). La meditación de 15 min permanece en su bloque propio.

IDs práctica / meditación:  
D1 `cmxp9sygw001i9baksuz7wprw` / `cmxp9sygw001j9baksw8hzz3c`  
D2 `cmxp9syt000279bakko4nvl2o` / `cmxp9syt000289baktukolm1z`  
D3 `cmxp9sz3b002w9bak6bd1yec8` / `cmxp9sz3b002x9baki3tg3gdj`  
D4 `cmxp9szdg003l9bak1m3mq659` / `cmxp9szdg003m9bak1vwiep9n`  
D5 `cmxp9sznu004a9bak3ejmnkvm` / `cmxp9sznu004b9bak1jzjdcz6`  
D6 `cmxp9szy5004z9bakkp5pdvt1` / `cmxp9szy500509bakfcvg1eow`

**Experto día 7:** la práctica `cmxp9t08i005o9baka5yg2593` tiene 3 tramos. Dividir en `PRACTICE` + `JOURNAL` + `MEDITATION`. El tercer tramo duplica el bloque `cmxp9t08i005p9bakedzl9cbi`. Conservar ambos textos en la trazabilidad; en el recorrido mostrar una sola meditación (decisión).

**Meditaciones SVA:** mantener 1 `MEDITATION`. Formato actual `TEXT` (aviso de audio pendiente). Cuando exista archivo, formato `AUDIO` sin cambiar el tipo.

---

## 6. Clasificación de las ocho jornadas y sus modalidades

Leyenda de interacción: `no` = leer/continuar; `sí` = hacer, escribir, reproducir o marcar.

Los bloques compartidos de Svadhisthana se listan una vez por día. Las modalidades solo añaden o sustituyen los pasos de experiencia.

### 6.1. Muladhara día 1 — `cmxp9sxus00029bakc4kcl881`

Contenido **no compartido**: cada modalidad tiene su propio recorrido.

#### Principiante

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza | `cmxp9sxus00049bakvfl03x7f` | Leer la introducción al tema | Cuerpo completo | TEXT | — | no | Sin ORIENTATION en el original |
| EXPERIMENTAR | 2 | PRACTICE | Ejercicio: volver al presente | `cmxp9sxus00059bakhtmej16e` | Seguir 4 pasos y las 3 preguntas | Cuerpo completo | TEXT | — | sí | Preguntas internas al ejercicio |
| EXPERIMENTAR | 3 | REFLECTION | Reflexión | `cmxp9sxus00069bakcrz6os11` | Considerar una pregunta | Cuerpo completo | TEXT | — | sí (pensar) | — |
| CERRAR | 4 | AFFIRMATION | Afirmación | `cmxp9sxus00079bakq6x59h7z` | Leer la fórmula YO SOY | Solo el texto | TEXT | — | no | Sin CLOSING original. Media demo fuera del paso |

#### Medio

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza | `cmxp9sxus000c9bakg47ancm4` | Distinguir seguridad y control | Completo | TEXT | — | no | Texto distinto al de principiante |
| EXPERIMENTAR | 2 | MEDITATION | Práctica de presencia | `cmxp9sxus000d9bakwou6a8r2` | Atención a pies y respiración | Completo | TEXT | 2 min | sí | Sin audio |
| EXPERIMENTAR | 3 | REFLECTION | Reflexión personal | `cmxp9sxut000e9bak0d9pqach` | Tres preguntas | Completo | TEXT | — | sí | — |
| INTEGRAR | 4 | INTEGRATION | Integración en la vida cotidiana | `cmxp9sxut000f9bak5fd3ne6l` | Pregunta ante la preocupación | Completo | TEXT | durante el día | sí | — |
| CERRAR | 5 | AFFIRMATION | Afirmación | `cmxp9sxut000g9bakerpe61de` | YO SOY | Completo | TEXT | — | no | Igual que principiante |

#### Avanzado

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Enseñanza filosófica | `cmxp9sxut000i9bakjrpqwq4f` | Estudiar impermanencia y estoicismo | Completo | TEXT | — | no | Fuentes dentro del texto |
| EXPERIMENTAR | 2 | MEDITATION | Observar sin aferrarse | `cmxp9sxut000j9bakon0lbis3` | Meditación guiada en texto | Completo | TEXT | 5 min | sí | — |
| EXPERIMENTAR | 3 | PRACTICE | Ejercicio de autoconocimiento | `cmxp9sxut000k9bakwxb2k3es` | Escribir sobre 3 situaciones | Completo | TEXT | — | sí | — |
| EXPERIMENTAR | 4 | REFLECTION | Reflexión | `cmxp9sxut000l9bakdx9p7cz3` | Una pregunta | Completo | TEXT | — | sí | — |
| CERRAR | 5 | AFFIRMATION | Afirmación | `cmxp9sxut000m9bak7yfzrtxr` | Variante YO SOY | Completo | TEXT | — | no | — |

#### Experto

| Fase | Paso | Tipo | Título | ID original | Experiencia | Fragmento | Formato | Duración | Interacción | Observaciones |
|---|---|---|---|---|---|---|---|---|---|---|
| COMPRENDER | 1 | TEACHING | Investigación profunda | `cmxp9sxut000o9bakgvcgpqhp` | Leer el marco y las dos perspectivas | Completo | TEXT | — | no | Tono de indagación, función de enseñanza |
| EXPERIMENTAR | 2 | MEDITATION | Meditación de autoconocimiento | `cmxp9sxut000p9bakaksxhqmb` | Contemplar con preguntas | Completo | TEXT | 15–20 min | sí | — |
| INTEGRAR | 3 | INTEGRATION | Mapa de seguridad interior | `cmxp9sxut000q9bakw7gkx4h8` | Registrar 3 momentos del día | Completo | TEXT | a lo largo del día | sí | Alternativa: JOURNAL |
| INTEGRAR | 4 | JOURNAL | Investigación personal | `cmxp9sxut000r9baknpu1i7zk` | Escribir una respuesta sincera | Completo | TEXT | unos minutos | sí | — |
| INTEGRAR | 5 | INTEGRATION | Compromiso para el día | `cmxp9sxut000s9bakz75ym27c` | Pausa antes de actuar | Completo | TEXT | durante el día | sí | — |
| CERRAR | 6 | AFFIRMATION | Afirmación | `cmxp9sxut000t9bakc75hwbts` | Variante YO SOY | Completo | TEXT | — | no | Sin CLOSING original |

### 6.2. Svadhisthana — bloques compartidos por día

Estos pasos son comunes a las cuatro modalidades. En principiante la práctica de 5 min es propia del nivel. En medio, avanzado y experto la práctica y la meditación son propias del nivel.

Orden propuesto de compartidos: PREPARAR (5) → COMPRENDER (2 o 3) → INTEGRAR (diario, reto, afirmación) → CERRAR. La experiencia del nivel se inserta en EXPERIMENTAR, después de COMPRENDER y antes de INTEGRAR.

#### Día 1 — `cmxp9sygv000w9bakywaswowh`

| Fase | Tipo | Título | ID | Formato | Interacción |
|---|---|---|---|---|---|
| PREPARAR | ORIENTATION | Programa 2 · Svadhisthana | `cmxp9sygv000y9bakn9e6u09y` | TEXT | no |
| PREPARAR | ORIENTATION | Etapa · Reconocer | `cmxp9sygv000z9bakw0qydgcs` | TEXT | no |
| PREPARAR | ORIENTATION | Tema central | `cmxp9sygv00109bakr2qzh0nk` | TEXT | no |
| PREPARAR | ORIENTATION | Objetivo del día | `cmxp9sygv00119bakbyi9p9t2` | TEXT | no |
| PREPARAR | ORIENTATION | Idea central | `cmxp9sygv00129bakeio1vkkg` | TEXT | no |
| COMPRENDER | TEACHING | Enseñanza central | `cmxp9sygw00139bak512pv02s` | TEXT | no |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxp9sygw00149bak7yfqvxzx` | TEXT | no |
| INTEGRAR | JOURNAL | Diario de conciencia | `cmxp9sygw00169bakkoe4c6cr` | FORM | sí |
| INTEGRAR | INTEGRATION | Reto — Tres pausas… | `cmxp9sygw00179bakrxko1tn0` | TEXT | sí |
| INTEGRAR | AFFIRMATION | Afirmación diaria | `cmxp9sygw00159bak0kioq4qo` | TEXT | no |
| CERRAR | CLOSING | Integración y mensaje de cierre | `cmxp9sygw00189bakqtrov4md` | TEXT | no |
| Anexo | — | Referencias y fuentes | `cmxp9sygw00199bak2lydy7m2` | TEXT | no |

#### Día 2 — `cmxp9sysz001l9bakcs87q6q3`

| Fase | Tipo | Título | ID |
|---|---|---|---|
| PREPARAR | ORIENTATION | Programa / Etapa / Tema / Objetivo / Idea | `cmxp9syt0001n9bak3340qihl` · `cmxp9syt0001o9bakpga8kntr` · `cmxp9syt0001p9bak1vgi169h` · `cmxp9syt0001q9bak3xerqsvz` · `cmxp9syt0001r9baktopdgdpz` |
| COMPRENDER | TEACHING | Enseñanza central (ejemplo breve dentro) | `cmxp9syt0001s9bakecdynt9c` |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxp9syt0001t9bakczxctyzi` |
| INTEGRAR | JOURNAL / INTEGRATION / AFFIRMATION | Diario / Reto / Afirmación | `cmxp9syt0001v9bakaaiuc5ct` · `cmxp9syt0001w9bakicr2a3k1` · `cmxp9syt0001u9bakjvv1zf71` |
| CERRAR | CLOSING | Cierre | `cmxp9syt0001x9bakthbq44ml` |
| Anexo | — | Referencias | `cmxp9syt0001y9bakx8rymtz6` |

#### Día 3 — `cmxp9sz3a002a9bakl4zp9h8v`

Igual pauta, con esta diferencia en COMPRENDER:

| Fase | Tipo | Título | ID | Fragmento |
|---|---|---|---|---|
| PREPARAR | ORIENTATION ×5 | Programa… Idea | `cmxp9sz3a002c9bakzs7qpsug` … `cmxp9sz3a002g9bakcltxoy3i` |
| COMPRENDER | EXAMPLE | El mensaje sin respuesta | `cmxp9sz3a002h9bak156c1s8t` | Desde «Imagina que envías…» hasta «…tristeza o enfado.» |
| COMPRENDER | TEACHING | Enseñanza central | mismo ID | Desde «Esto nos permite comprender…» hasta el final |
| COMPRENDER | TEACHING | Enseñanzas filosóficas | `cmxp9sz3a002i9bak1ojhjx5n` | Completo |
| INTEGRAR | JOURNAL / INTEGRATION / AFFIRMATION | | `cmxp9sz3a002k9bak7afiwn5a` · `cmxp9sz3a002l9bakumkvga5q` · `cmxp9sz3a002j9bakvz0fotjq` |
| CERRAR | CLOSING | | `cmxp9sz3a002m9bakdx3wdxje` |
| Anexo | Referencias | | `cmxp9sz3a002n9bak7b1daund` |

#### Día 4 — `cmxp9szdf002z9baki5csstcw`

PREPARAR: `cmxp9szdf00319bakkw1qos8q` · `cmxp9szdf00329bak4vede192` · `cmxp9szdf00339bakg7udeadm` · `cmxp9szdf00349bak4c1r5of8` · `cmxp9szdf00359bakr7umrxle`  
COMPRENDER: `cmxp9szdf00369bak542stmn0` (ejemplos breves dentro) · `cmxp9szdf00379bako5qp3mbo`  
INTEGRAR: `cmxp9szdf00399bako08990cs` · `cmxp9szdf003a9bakzwz2qysg` · `cmxp9szdf00389bak4dyv51tg`  
CERRAR: `cmxp9szdf003b9bakv8ayvnsc`  
Anexo: `cmxp9szdf003c9bakwprmnt5w`

#### Día 5 — `cmxp9sznt003o9bakzsfaaxny`

PREPARAR: `cmxp9sznu003q9baki28hku79` · `cmxp9sznu003r9bak6fy9y0tk` · `cmxp9sznu003s9baknwec5qsy` · `cmxp9sznu003t9bakz1n3hu4d` · `cmxp9sznu003u9bakglgffrz2`  
COMPRENDER: `cmxp9sznu003v9bak8cjbhzzu` (cinco pasos dentro de la enseñanza) · `cmxp9sznu003w9bak7xgybp04`  
INTEGRAR: `cmxp9sznu003y9baksmqfd1ua` · `cmxp9sznu003z9bakaqfucj82` · `cmxp9sznu003x9bakd3mqevc4`  
CERRAR: `cmxp9sznu00409bak1gvxmofn`  
Anexo: `cmxp9sznu00419bakme79vlf5`

#### Día 6 — `cmxp9szy4004d9baks89oequj`

PREPARAR: `cmxp9szy5004f9bak7hbjwqdz` · `cmxp9szy5004g9bakq0fa0ks3` · `cmxp9szy5004h9bak4oh8aevc` · `cmxp9szy5004i9bak4j42kuyf` · `cmxp9szy5004j9baki9cu7i4m`  
COMPRENDER: `cmxp9szy5004k9bakquqh9qdu` · `cmxp9szy5004l9bakrrart7au` (analogía del agua dentro)  
INTEGRAR: `cmxp9szy5004n9bakn6q8idff` · `cmxp9szy5004o9bakk4btc53a` · `cmxp9szy5004m9bakwho9ruuq`  
CERRAR: `cmxp9szy5004p9bakvhr5szv3`  
Anexo: `cmxp9szy5004q9bakvr692uar`

#### Día 7 — `cmxp9t08h00529baktwuxnx2x`

PREPARAR: `cmxp9t08h00549baku1mg854q` · `cmxp9t08h00559bakqp651q7z` · `cmxp9t08h00569bako74kj27r` · `cmxp9t08h00579bakl90477rh` · `cmxp9t08h00589bakgf5np4mj`  
COMPRENDER: `cmxp9t08h00599bak1gyvpa6x` · `cmxp9t08h005a9bakik94alp9`  
INTEGRAR: `cmxp9t08h005c9bakbw04r5c9` · `cmxp9t08h005d9bakr5c7z5kn` · `cmxp9t08h005b9bakoylid8mf`  
CERRAR: `cmxp9t08h005e9bakyjsimubb`  
Anexo: `cmxp9t08h005f9bak7yjohskt`

### 6.3. Svadhisthana — pasos propios de cada modalidad

Tras COMPRENDER, cada modalidad inserta su experiencia. El resto del recorrido compartido continúa.

| Día | Principiante EXPERIMENTAR | Medio EXPERIMENTAR | Avanzado EXPERIMENTAR | Experto EXPERIMENTAR |
|---|---|---|---|---|
| 1 | PRACTICE 5 min `…001a9bak2ekasn9r` | PRACTICE obs. + MEDITATION 2 min + JOURNAL escrito, desde `…001c9bakh0mhw1lr`; MEDITATION `…001d9bakp93uo9vg` | PRACTICE + MEDITATION 5 + JOURNAL, desde `…001f9bak4vb38214`; MEDITATION `…001g9bakxi8xja4m` | PRACTICE releer + JOURNAL indagación, desde `…001i9baksuz7wprw`; MEDITATION 15 `…001j9baksw8hzz3c` |
| 2 | `…001z9bakzccczzjc` | `…0219bakf2bn391a` + `…0229bakl0hve4m4` | `…0249baka71g8pkr` + `…0259bak0kkyua9y` | `…0279bakko4nvl2o` + `…0289baktukolm1z` |
| 3 | `…002o9bakyryyvet3` | `…002q9bakc47higpn` + `…002r9bakzzcdbmrq` | `…002t9bakjq3hn6ev` + `…002u9bakrzsvcrny` | `…002w9bak6bd1yec8` + `…002x9baki3tg3gdj` |
| 4 | `…003d9bak9cjv9z9p` | `…003f9bak40khnc64` + `…003g9baknksa32ub` | `…003i9bak48z2q5um` + `…003j9bak4z9gznf9` | `…003l9bak1m3mq659` + `…003m9bak1vwiep9n` |
| 5 | `…00429bakid1p70v0` | `…00449bakkaio792w` + `…00459bakjku6ufnz` | `…00479bakctsx07o4` + `…00489bakl8w9g9q1` | `…004a9bak3ejmnkvm` + `…004b9bak1jzjdcz6` |
| 6 | `…004r9bakzvkvek67` | `…004t9bakjez9rqkf` + `…004u9bakpwqidj8g` | `…004w9bakmifzpg7q` + `…004x9bak31zztku6` | `…004z9bakkp5pdvt1` + `…00509bakfcvg1eow` |
| 7 | `…005g9bak44iinimy` | `…005i9bakb8ie4heg` + `…005j9bakr9og018n` | `…005l9bakjiynimct` + `…005m9bakhs2zet8d` | `…005o9baka5yg2593` (3 tramos) + `…005p9bakedzl9cbi` |

Duraciones observadas: principiante 5 min, sin meditación formal; medio 10 min + meditación 2 min; avanzado 20 min + 5 min; experto 25–30 min + 15 min.

Formato actual de todas estas prácticas: `TEXT`. Formato actual de meditaciones SVA: `TEXT` con aviso de audio pendiente. Interacción: sí.

### 6.4. Recuento propuesto de pasos (sin anexos)

| Recorrido | Pasos aproximados | Notas |
|---|---|---|
| MUL principiante | 4 | Sin PREPARAR ni CLOSING |
| MUL medio | 5 | — |
| MUL avanzado | 5 | — |
| MUL experto | 6 | — |
| SVA principiante | 13 | 5 orientación + 2 enseñanzas + 1 práctica + diario + reto + afirmación + cierre. Día 3: 14 si se separa el ejemplo |
| SVA medio | 16 | Práctica dividida en 3 + meditación propia; posible fusión de meditaciones |
| SVA avanzado | 16 | Igual esquema |
| SVA experto días 1–6 | 15 | Práctica dividida en 2 + meditación |
| SVA experto día 7 | 15 o 16 | Según se fusione la meditación duplicada |

---

## 7. Tres recorridos completos de ejemplo

### 7.1. Muladhara día 1, principiante

**Qué se mantiene:** los 4 bloques originales, cada uno como un paso.  
**Qué se divide:** nada.  
**Qué cambia de posición:** nada.  
**Qué no entra en el recorrido:** imagen, audio y vídeo de demo asociados a la afirmación.

**PREPARAR**  
No hay bloque original. No se inventa orientación.

**COMPRENDER**  
1. `TEACHING` — Enseñanza — `cmxp9sxus00049bakvfl03x7f`  
   Texto: seguridad, cambio, presencia, elemento tierra.

**EXPERIMENTAR**  
2. `PRACTICE` — Ejercicio: volver al presente — `cmxp9sxus00059bakhtmej16e`  
   Texto: cuatro pasos y las tres preguntas del mismo ejercicio.  
3. `REFLECTION` — Reflexión — `cmxp9sxus00069bakcrz6os11`  
   Texto: pregunta sobre presente, pasado y futuro.

**INTEGRAR**  
No hay diario ni reto en esta modalidad.

**CERRAR**  
4. `AFFIRMATION` — Afirmación — `cmxp9sxus00079bakq6x59h7z`  
   Texto: YO SOY presencia, estabilidad y confianza…  
   No hay `CLOSING` original.

La persona ve un paso cada vez y avanza cuando quiera.

### 7.2. Muladhara día 1, experto

**Qué se mantiene:** los 6 bloques.  
**Qué se divide:** nada en la propuesta base.  
**Qué cambia de posición:** nada.  
**Qué no se inventa:** cierre textual.

**PREPARAR**  
No hay ficha original.

**COMPRENDER**  
1. `TEACHING` — Investigación profunda — `cmxp9sxut000o9bakgvcgpqhp`  
   Texto completo: marco, pregunta central, impermanencia, libertad interior, referencias.

**EXPERIMENTAR**  
2. `MEDITATION` — Meditación de autoconocimiento — `cmxp9sxut000p9bakaksxhqmb`  
   15–20 min, formato texto, preguntas de orientación.

**INTEGRAR**  
3. `INTEGRATION` — Mapa de seguridad interior — `cmxp9sxut000q9bakw7gkx4h8`  
   Registro a lo largo del día.  
4. `JOURNAL` — Investigación personal — `cmxp9sxut000r9baknpu1i7zk`  
   Escritura sobre una pregunta.  
5. `INTEGRATION` — Compromiso para el día — `cmxp9sxut000s9bakz75ym27c`

**CERRAR**  
6. `AFFIRMATION` — `cmxp9sxut000t9bakc75hwbts`

Diferencia con principiante: enseñanza de investigación, meditación larga, trabajo escrito, registro diario y compromiso. No es el mismo texto alargado.

### 7.3. Svadhisthana día 1, medio

**Qué se mantiene:** ficha, enseñanzas, diario, reto, afirmación, cierre, bloque de meditación.  
**Qué se divide:** la práctica de 10 min `cmxp9sygw001c9bakh0mhw1lr` en tres pasos.  
**Qué cambia de posición:** la experiencia pasa a EXPERIMENTAR, antes del diario y del cierre. Las referencias salen del recorrido y quedan como anexo.  
**Compartido:** todos los pasos salvo la experiencia del nivel.

**PREPARAR** (compartido)  
1. `ORIENTATION` — Programa — `cmxp9sygv000y9bakn9e6u09y`  
2. `ORIENTATION` — Etapa — `cmxp9sygv000z9bakw0qydgcs`  
3. `ORIENTATION` — Tema central — `cmxp9sygv00109bakr2qzh0nk`  
4. `ORIENTATION` — Objetivo — `cmxp9sygv00119bakbyi9p9t2`  
5. `ORIENTATION` — Idea central — `cmxp9sygv00129bakeio1vkkg`

**COMPRENDER** (compartido)  
6. `TEACHING` — Enseñanza central — `cmxp9sygw00139bak512pv02s`  
7. `TEACHING` — Enseñanzas filosóficas — `cmxp9sygw00149bak7yfqvxzx`  
   Anexo consultable: referencias `cmxp9sygw00199bak2lydy7m2`

**EXPERIMENTAR** (propio de medio)  
8. `PRACTICE` — Observación y exploración — fragmento de `cmxp9sygw001c9bakh0mhw1lr`  
   Texto: duración total, objetivo, pasos 1 y 2.  
9. `MEDITATION` — Meditación 2 min — fragmento del paso 3 de `cmxp9sygw001c9bakh0mhw1lr` **y** bloque `cmxp9sygw001d9bakp93uo9vg`  
   Dependencia: ambos hablan de la misma meditación. Propuesta de recorrido: un solo paso `MEDITATION` que conserve las dos redacciones originales, sin reescribirlas. Si se prefiere no fusionar, serían dos pasos seguidos.  
10. `JOURNAL` — Reflexión escrita de la práctica — paso 4 y resultado esperado de `cmxp9sygw001c9bakh0mhw1lr`

**INTEGRAR** (compartido)  
11. `JOURNAL` — Diario de conciencia — `cmxp9sygw00169bakkoe4c6cr`  
12. `INTEGRATION` — Reto — `cmxp9sygw00179bakrxko1tn0`  
13. `AFFIRMATION` — `cmxp9sygw00159bak0kioq4qo`

**CERRAR** (compartido)  
14. `CLOSING` — `cmxp9sygw00189bakqtrov4md`

Ningún párrafo original se elimina. El cambio es de unidad, orden y visibilidad progresiva.

---

## 8. Comparativa entre modalidades

### 8.1. Criterio

La profundidad no se expresa solo con más texto. Se expresa con **tipos distintos**, **duración**, **escritura** y **trabajo fuera de la sesión**.

### 8.2. Muladhara día 1 — observado y propuesto

| Dimensión | Principiante | Medio | Avanzado | Experto |
|---|---|---|---|---|
| Enseñanza | Breve, introductoria | Distingue seguridad y control | Filosófica, dos tradiciones | Marco de investigación personal |
| Experiencia | Ejercicio de 4 pasos | Meditación 2 min | Meditación 5 min + ejercicio escrito | Meditación 15–20 min |
| Reflexión | 1 pregunta | 3 preguntas | 1 pregunta | Escritura de investigación |
| Integración | No hay bloque | Pregunta cotidiana | No hay reto aparte | Mapa del día + compromiso |
| Afirmación | Compartida con medio | Igual | Variante | Variante |
| Fases usadas | COMPRENDER, EXPERIMENTAR, CERRAR | + INTEGRAR | COMPRENDER, EXPERIMENTAR, CERRAR | + INTEGRAR |

### 8.3. Svadhisthana — observado y propuesto

| Dimensión | Principiante | Medio | Avanzado | Experto |
|---|---|---|---|---|
| Comprensión | Compartida | Compartida | Compartida | Compartida |
| Práctica | 5 min, una actividad | Observación + cuerpo | Autoobservación 8 min | Relectura filosófica + indagación |
| Meditación | No formal | 2 min | 5 min | 15 min |
| Escritura de la práctica | No | Sí, 4 min | Sí, 7 min | Sí, anotar descubrimientos |
| Diario y reto | Compartidos | Compartidos | Compartidos | Compartidos |

**Límite observado:** en Svadhisthana la enseñanza no cambia con la modalidad. La profundidad está en la experiencia. Eso respeta el contenido actual. No se propone reescribir enseñanzas por nivel.

**Muladhara** sí cambia la enseñanza por modalidad. El modelo debe permitir ambos casos: recorrido propio por modalidad, o núcleo compartido + experiencia del nivel.

### 8.4. Qué no hacer

- No clonar la jornada principiante y solo alargar párrafos.
- No obligar a principiante a tener meditación: el original dice que no es formal.
- No ocultar el diario compartido en niveles altos: el original lo declara común.

---

## 9. Reglas editoriales

1. Un bloque tiene una intención pedagógica principal.
2. No se crea un tipo nuevo por una diferencia visual o de formato.
3. Un ejemplo breve permanece dentro de `TEACHING`.
4. Un ejemplo desarrollado puede ser un bloque `EXAMPLE`.
5. Una práctica compuesta se puede dividir en actividades diferenciadas.
6. Audio y vídeo son formatos o recursos, no funciones.
7. Las referencias bibliográficas no son necesariamente pasos del recorrido.
8. Una fase puede contener uno o varios bloques.
9. Una jornada no está obligada a usar todas las fases.
10. La persona avanza a su propio ritmo.
11. No se inventa contenido para completar una fase ausente.
12. Todo paso conserva trazabilidad al identificador original.
13. Los bloques compartidos se definen una vez por jornada.
14. La meditación es `MEDITATION` aunque hoy solo exista el texto.
15. El diario de cinco preguntas es `JOURNAL`; una pregunta suelta de Muladhara es `REFLECTION`.
16. El orden de fases propuesto puede diferir del `sortOrder` actual; el cambio de orden es editorial, no una reescritura.
17. Si dos originales describen la misma meditación, el recorrido muestra una experiencia y conserva ambas fuentes.
18. Los diez tipos forman el catálogo cerrado mientras no aparezca una intención que no quepa en ellos.

---

## 10. Casos que requieren decisión humana

| ID | Caso | Opciones | Recomendación de este análisis |
|---|---|---|---|
| D1 | Ficha de programa y etapa | `ORIENTATION` en PREPARAR, o cromado fijo de la jornada | `ORIENTATION` en PREPARAR, para no perder el texto en el recorrido |
| D2 | Tema, objetivo e idea | 3 pasos o 1 `ORIENTATION` agrupado | 1 paso agrupado, tres campos; menos fatiga |
| D3 | Referencias | Anexo o último paso opcional | Anexo ligado a las enseñanzas |
| D4 | Reordenar Svadhisthana | Mantener orden actual o pasar experiencia antes de integrar/cerrar | Reordenar: práctica y meditación antes de diario, reto y cierre |
| D5 | Práctica medio/avanzado | Un `PRACTICE` con secciones o 3 pasos | 3 pasos: cambia la actividad |
| D6 | Meditación duplicada en práctica y bloque propio | Fusionar, o dos pasos | Un paso `MEDITATION` con las dos fuentes |
| D7 | Día 7 experto, meditación repetida | Igual que D6 | Un paso |
| D8 | Mapa escrito Muladhara experto | `INTEGRATION` o `JOURNAL` | `INTEGRATION`, porque ocurre a lo largo del día |
| D9 | Escritura al final de prácticas SVA | `JOURNAL` o `REFLECTION` | `JOURNAL` si se guarda; si no, `REFLECTION` |
| D10 | Afirmación | Fase INTEGRAR o CERRAR | INTEGRAR si hay `CLOSING`; CERRAR si no lo hay |
| D11 | Ejemplo día 3 | Separar `EXAMPLE` o dejarlo en la enseñanza | Separar: el caso está desarrollado |
| D12 | Cinco pasos del día 5 | Dejarlos en `TEACHING` o crear `PRACTICE` | Dejarlos en `TEACHING`: la práctica del día ya los aplica |
| D13 | Media demo de Muladhara | Dejarla en la afirmación o retirarla del recorrido | Fuera del paso de afirmación |
| D14 | Preguntas dentro del ejercicio principiante MUL | Dejarlas en `PRACTICE` o crear `REFLECTION` | Dejarlas en `PRACTICE`; ya hay una reflexión después |

---

## 11. Recomendaciones para la siguiente fase de diseño

1. Validar con una persona el catálogo de diez tipos y las decisiones D1–D14.
2. No diseñar todavía el editor ni la UI de pasos hasta cerrar esa validación.
3. En la fase siguiente, el editor debería ofrecer una ficha distinta por tipo (pasos de práctica, preguntas de diario, duración de meditación, fórmula de afirmación).
4. El reproductor de jornada debería mostrar un paso cada vez, con avance libre y visión de la fase actual.
5. Representar por separado: tipo, fase, formato, recurso, modalidad y marca de compartido.
6. Conservar los identificadores actuales como origen de cada paso, aunque el almacenamiento futuro cambie.
7. Cuando existan audios de meditación, asociarlos al paso `MEDITATION`, no a la afirmación.
8. Volver a pasar este modelo cuando entren Muladhara días 2–21 u otro programa: el corpus actual cubre 8 de 147 jornadas.
9. No asumir que todos los programas usarán el layout compartido de Svadhisthana ni el layout por modalidad de Muladhara.

---

## Anexo. Trazabilidad mínima

| Jornada | ID |
|---|---|
| Muladhara día 1 | `cmxp9sxus00029bakc4kcl881` |
| Svadhisthana día 1 | `cmxp9sygv000w9bakywaswowh` |
| Svadhisthana día 2 | `cmxp9sysz001l9bakcs87q6q3` |
| Svadhisthana día 3 | `cmxp9sz3a002a9bakl4zp9h8v` |
| Svadhisthana día 4 | `cmxp9szdf002z9baki5csstcw` |
| Svadhisthana día 5 | `cmxp9sznt003o9bakzsfaaxny` |
| Svadhisthana día 6 | `cmxp9szy4004d9baks89oequj` |
| Svadhisthana día 7 | `cmxp9t08h00529baktwuxnx2x` |

Los 153 bloques originales siguen en base. Esta propuesta no los altera.
