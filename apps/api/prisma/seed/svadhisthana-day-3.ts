/**
 * Svadhisthana (programa 2) — día 3 editorial seed.
 * Ficha técnica cliente · etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_3_TITLE =
  'Comprender nuestras emociones: observar qué despierta lo que sentimos';

export const SVADHISTHANA_DAY_3_ORDINAL = 3;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONOCIMIENTO Y COMPRENSIÓN DE MI MUNDO INTERIOR.

Observo lo que sucede en mi vida y reconozco cómo interpreto mis experiencias. Me permito comprender mis emociones con paciencia y honestidad.

Distingo los hechos de mis pensamientos y aprendo a mirar las situaciones desde diferentes perspectivas. Cultivo el discernimiento y desarrollo una relación más consciente con lo que siento.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 3 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `En los dos primeros días hemos aprendido a identificar nuestras emociones y a reconocerlas sin rechazarlas. Hoy damos un paso más: comenzamos a observar qué situaciones y pensamientos pueden estar relacionados con lo que sentimos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La relación entre las situaciones que vivimos, nuestras interpretaciones y las emociones que experimentamos.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Aprender a observar qué sucede antes de una emoción, identificar los pensamientos o interpretaciones que pueden acompañarla y reconocer que nuestra experiencia emocional no depende únicamente de los acontecimientos externos.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `No siempre reaccionamos emocionalmente solo ante lo que sucede, sino también ante el significado que damos a lo que sucede.

Observar esa relación nos ayuda a comprender mejor nuestro mundo emocional y a dejar de reaccionar de manera automática.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Imagina que envías un mensaje a alguien importante para ti y no recibes respuesta.

Ante una misma situación pueden aparecer interpretaciones diferentes:

- «Quizá está ocupado».
- «Tal vez le ha sucedido algo».
- «Seguramente está enfadado conmigo».
- «Ya no le intereso».

La situación inicial es la misma: no hemos recibido respuesta. Sin embargo, las interpretaciones pueden ser diferentes y acompañarse de emociones distintas, como tranquilidad, preocupación, miedo, tristeza o enfado.

Esto nos permite comprender que entre lo que sucede y lo que sentimos pueden intervenir nuestros pensamientos, expectativas y experiencias anteriores.

Podemos distinguir tres elementos:

- Situación: el acontecimiento que vivimos.
- Interpretación: el significado que damos a ese acontecimiento.
- Emoción: la respuesta emocional que experimentamos.

Estos elementos están relacionados, pero no son idénticos. Además, las emociones también pueden estar influidas por sensaciones corporales, necesidades, recuerdos, factores biológicos y circunstancias que no siempre identificamos conscientemente.

Por eso, no debemos asumir que todas nuestras emociones tienen una explicación sencilla ni que podemos elegir voluntariamente lo que sentimos.

El propósito de hoy es aprender a observar la relación entre estos elementos sin juzgarnos y sin dar por ciertas todas nuestras interpretaciones.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Aristóteles — La relación entre nuestras interpretaciones y las emociones.

En la Ética a Nicómaco, libro II, capítulo 6, Aristóteles explica que la virtud se relaciona con nuestras emociones y acciones, y que estas deben comprenderse atendiendo a las circunstancias y a la razón.

Su reflexión permite reconocer que las emociones forman parte de la experiencia humana y que nuestra manera de relacionarnos con ellas importa.

No debemos atribuir a Aristóteles una teoría psicológica moderna de la interpretación emocional. La conexión que establecemos hoy es una aplicación pedagógica de su reflexión ética.

Aplicación al día de hoy: podemos observar nuestras reacciones emocionales y reflexionar sobre cómo queremos responder ante las circunstancias.

Segunda enseñanza: Psicología — La valoración de las situaciones y las emociones.

El psicólogo Richard S. Lazarus desarrolló en Emotion and Adaptation (1991) una teoría de la valoración cognitiva de las emociones.

Según este enfoque, la emoción está relacionada con la manera en que una persona evalúa la relevancia de una situación para su bienestar y sus objetivos.

No se trata de afirmar que todas las emociones sean producto de pensamientos conscientes. La valoración puede ser rápida, automática y estar influida por distintos factores.

Aplicación al día de hoy: observar qué significado damos a una situación puede ayudarnos a comprender mejor por qué experimentamos determinadas emociones.`,
    },
    {
      kind: EditorialBlockKind.affirmation,
      sortOrder: 7,
      title: 'Afirmación diaria — YO SOY',
      body: AFFIRMATION_YO_SOY,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 8,
      title: 'Diario de conciencia',
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 3).

1. ¿Qué situación ha despertado una emoción significativa en mí?
2. ¿Qué ha sucedido realmente, sin añadir interpretaciones?
3. ¿Qué he pensado o supuesto sobre esa situación?
4. ¿Qué emoción he experimentado?
5. ¿Qué otras interpretaciones podrían ayudarme a comprender lo sucedido de una manera más amplia?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Distinguir los hechos de nuestras interpretaciones',
      body: `Durante el día, cuando una situación despierte una emoción significativa:

1. Detente unos instantes.
2. Identifica qué ha sucedido realmente.
3. Reconoce qué interpretación has realizado.
4. Pon nombre a la emoción que estás experimentando.
5. Pregúntate si existen otras explicaciones posibles.

No se trata de negar tu intuición ni de pensar siempre positivamente. Se trata de no confundir automáticamente una interpretación con un hecho.

Al terminar el día, observa si has conseguido comprender alguna situación desde una perspectiva diferente.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `En los primeros días hemos comenzado a reconocer nuestras emociones y a permitirnos sentirlas sin rechazarlas.

Hoy hemos descubierto que, para comprender mejor nuestro mundo emocional, también necesitamos observar cómo interpretamos aquello que vivimos.

A veces no podemos cambiar inmediatamente lo que sucede, pero sí podemos aprender a revisar las conclusiones que construimos sobre ello.

Esta capacidad de observación nos permite desarrollar discernimiento y relacionarnos con nuestra experiencia de una manera más consciente.

No siempre podemos elegir lo que sentimos, pero podemos aprender a observar cómo interpretamos lo que vivimos.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Filosofía griega — Aristóteles. Ética a Nicómaco, libro II, capítulo 6. Reflexión sobre la virtud, las emociones y las acciones.

Psicología y autoconocimiento — Lazarus, R. S. (1991). Emotion and Adaptation. Oxford University Press.

Nota de rigor: Aristóteles no formuló una teoría cognitiva de las emociones equivalente a la psicología contemporánea. Su obra se utiliza como referencia ética y filosófica. La relación entre valoración e interpretación emocional se fundamenta específicamente en el trabajo de Lazarus. La práctica propuesta es una adaptación pedagógica y no constituye un procedimiento de diagnóstico psicológico.`,
    },
  ];
}

export function buildSvadhisthanaDay3ModalitiesCreate(): ModalityCreate[] {
  return [principiante(), medio(), avanzado(), experto()];
}

function principiante(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.principiante,
    title: 'Principiante',
    blocks: {
      create: [
        ...sharedBlocks(),
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 20,
          title: 'Práctica — 5 minutos',
          body: `Duración total: 5 minutos.

Objetivo: comenzar a reconocer la relación entre una situación y la emoción que experimentamos.

1. Dedica un minuto a recordar una situación cotidiana reciente.
2. Durante dos minutos, identifica qué sucedió y qué emoción experimentaste.
3. Durante un minuto, pregúntate qué pensaste en aquel momento.
4. Dedica el último minuto a reconocer la relación entre lo sucedido, lo que pensaste y lo que sentiste.

No necesitas encontrar una explicación perfecta. Basta con observar.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer que una emoción puede estar relacionada tanto con una situación como con la interpretación que hacemos de ella.`,
        },
      ],
    },
  };
}

function medio(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.medio,
    title: 'Medio',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 10 minutos',
          body: `Duración total: 10 minutos.

Objetivo: identificar los tres elementos de una experiencia emocional: situación, interpretación y emoción.

1. Observación — 2 minutos. Elige una situación cotidiana que haya despertado una emoción.
2. Exploración — 2 minutos. Distingue qué sucedió, qué pensaste y qué sentiste.
3. Meditación guiada — 2 minutos. Escucha el audio y observa con atención los pensamientos y emociones que aparecen, sin intentar modificarlos.
4. Reflexión — 4 minutos. Escribe:
   - ¿Qué ocurrió realmente?
   - ¿Qué interpretación hice?
   - ¿Qué emoción experimenté?
   - ¿Podría existir otra interpretación posible?

Resultado esperado: aprender a distinguir los hechos de las interpretaciones personales y reconocer cómo se relacionan con las emociones.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 2 minutos',
          body: `Audio de meditación (2 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function avanzado(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.avanzado,
    title: 'Avanzado',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 20 minutos',
          body: `Duración total: 20 minutos.

Objetivo: investigar cómo las interpretaciones personales pueden influir en la experiencia emocional.

1. Autoobservación — 8 minutos.

Elige una situación reciente que haya despertado una emoción significativa.

Investiga:

- ¿Qué sucedió objetivamente?
- ¿Qué significado atribuí a lo ocurrido?
- ¿Qué emoción apareció?
- ¿Qué expectativas o suposiciones pudieron influir en mi interpretación?
- ¿Estoy confundiendo lo que sé con lo que imagino?
- ¿Qué otras explicaciones podrían ser posibles?

No intentes convencerte de que tu interpretación es incorrecta. Busca distinguir los hechos de las hipótesis.

2. Meditación guiada — 5 minutos.

Escucha el audio y observa cómo aparecen pensamientos, interpretaciones y emociones.

Reconoce cada experiencia sin intentar detenerla. Cuando notes que estás dando por cierta una interpretación, vuelve suavemente a la observación.

3. Integración escrita — 7 minutos.

Reflexiona:

- ¿Qué he descubierto sobre mi manera de interpretar las situaciones?
- ¿Qué diferencia existe entre un hecho y una suposición?
- ¿Cómo puede ayudarme esta observación a responder con mayor conciencia?

Resultado esperado: desarrollar mayor claridad para reconocer la influencia de las interpretaciones en la experiencia emocional.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 5 minutos',
          body: `Audio de meditación (5 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function experto(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.experto,
    title: 'Experto',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 25–30 minutos',
          body: `Duración total: 25–30 minutos.

Objetivo: investigar profundamente la relación entre realidad, interpretación y experiencia emocional, desarrollando discernimiento y una observación menos condicionada.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas de Aristóteles y Lazarus.

Reflexiona sobre la diferencia entre el acontecimiento y la valoración que hacemos de él.

Considera esta pregunta:

¿Estoy respondiendo a lo que realmente sucede o, en parte, a lo que interpreto que está sucediendo?

2. Autoindagación — 5–10 minutos.

Elige una experiencia emocional que puedas observar con tranquilidad.

Investiga:

- ¿Qué acontecimiento puedo describir sin añadir interpretaciones?
- ¿Qué significado he atribuido a ese acontecimiento?
- ¿Qué emoción ha aparecido?
- ¿Qué expectativas, temores o suposiciones pueden estar influyendo?
- ¿Qué aspectos de la situación desconozco?
- ¿Qué otras interpretaciones serían razonables?
- ¿Puedo reconocer mi emoción sin considerar automáticamente verdadera la historia que la acompaña?

Anota tus descubrimientos. No busques eliminar la emoción ni sustituir una interpretación por otra más agradable.

Resultado esperado: desarrollar una comprensión más profunda de la relación entre acontecimientos, interpretaciones y emociones, fortaleciendo la capacidad de observar antes de dar por cierta una interpretación.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y observa la aparición de pensamientos, interpretaciones, emociones y sensaciones corporales.

Permite que cada experiencia aparezca sin intentar controlarla. Observa cómo la mente construye significados y cómo estos pueden relacionarse con las emociones.

No busques alcanzar un estado especial ni encontrar una respuesta definitiva.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}