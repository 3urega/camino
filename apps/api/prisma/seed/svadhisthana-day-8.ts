/**
 * Svadhisthana (programa 2) — día 8 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_8_TITLE =
  'Descubrir nuestros patrones emocionales: reconocer lo que se repite en nosotros';

export const SVADHISTHANA_DAY_8_ORDINAL = 8;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONCIENCIA Y LIBERTAD INTERIOR.

Reconozco mis patrones emocionales y observo las formas en las que suelo reaccionar. Comprendo que mis experiencias y expectativas pueden influir en mi manera de sentir y relacionarme. Me permito conocerme sin juzgarme y descubrir nuevas formas de responder. No estoy obligado a repetir siempre las mismas respuestas. Puedo comprender mi mundo interior y vivir con mayor libertad y conciencia.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 8 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `A partir de hoy entramos en la segunda etapa del programa: Comprender y transformar (días 8–14). Tras reconocer nuestro mundo emocional en la etapa anterior, comenzamos a observar patrones, deseos y formas habituales de relacionarnos con la vida.

Hoy nos centramos en reconocer patrones emocionales: respuestas que se repiten en situaciones distintas.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Reconocer nuestros patrones emocionales: identificar formas habituales de interpretar, sentir y reaccionar que pueden repetirse en diferentes situaciones.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Identificar algunas respuestas emocionales que se repiten en nuestra vida y comenzar a comprender qué interpretaciones, expectativas, temores o necesidades pueden estar relacionadas con ellas.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'A veces vivimos situaciones diferentes, pero reaccionamos de una manera parecida. Reconocer esos patrones nos permite conocernos mejor y descubrir que podemos responder de formas nuevas.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Un patrón emocional es una forma relativamente habitual de interpretar determinadas situaciones, experimentar emociones y responder ante ellas.

Por ejemplo, una persona puede sentir frustración cuando alguien no responde a sus expectativas. Esa misma reacción puede aparecer en situaciones distintas: una conversación, un compromiso o una relación.

Reconocer un patrón no significa encontrar una explicación definitiva ni buscar un problema en nosotros. Significa observar con curiosidad qué se repite y qué elementos pueden estar influyendo.

Para comprenderlo podemos observar cinco aspectos:

- Situación: ¿Qué ocurrió?
- Emoción: ¿Qué sentí?
- Interpretación: ¿Qué significado le di?
- Expectativa, temor o necesidad: ¿Qué podía estar esperando o necesitando?
- Respuesta: ¿Cómo actué?

No todas nuestras emociones dependen exclusivamente de nuestros pensamientos. También influyen el cuerpo, las circunstancias, nuestra historia y otros factores.

El propósito no es juzgarnos ni cambiar inmediatamente nuestra manera de reaccionar, sino empezar a reconocerla.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Estoicismo — Epicteto.

En el capítulo 5 del Enquiridión, Epicteto distingue entre los acontecimientos y los juicios que hacemos sobre ellos. Esta perspectiva nos invita a observar cómo interpretamos lo que sucede antes de reaccionar.

No significa que todas las emociones sean voluntarias ni que podamos controlar siempre lo que sentimos.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 8).

1. ¿Qué patrón emocional he reconocido hoy?
2. ¿En qué situaciones diferentes aparece?
3. ¿Qué emociones, expectativas o temores pueden estar relacionados?
4. ¿Cómo influye este patrón en mi comportamiento o en mis relaciones?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Reconocer un patrón antes de responder',
      body: `Durante el día, observa si aparece una reacción emocional que hayas reconocido como habitual.

Cuando la identifiques:

- Detente un instante.
- Reconoce qué estás sintiendo.
- Observa qué interpretación estás haciendo.
- Considera si existe otra manera de comprender la situación.

No tienes que cambiar tu reacción inmediatamente. El reto consiste en reconocerla y abrir un pequeño espacio de conciencia antes de responder.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Reconocer nuestros patrones emocionales es un paso importante para comprendernos mejor.

No somos únicamente nuestras reacciones habituales. Podemos observarlas, aprender de ellas y descubrir nuevas maneras de relacionarnos con lo que sentimos.

El autoconocimiento no consiste en juzgar lo que somos, sino en comprendernos con honestidad y apertura.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Epicteto: Enquiridión, capítulo 5. Fuente filosófica estoica.
- Aaron T. Beck: Cognitive Therapy and the Emotional Disorders (1976). Obra de referencia en el desarrollo de la terapia cognitiva.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. Este ejercicio no constituye un diagnóstico ni una intervención psicológica.`,
    },
  ];
}

export function buildSvadhisthanaDay8ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Identificar algunas respuestas emocionales que se repiten en nuestra vida y comenzar a comprender qué interpretaciones, expectativas, temores o necesidades pueden estar relacionadas con ellas.

Piensa en dos situaciones diferentes de tu vida en las que hayas sentido una emoción parecida.

Por ejemplo:

- Alguien no respondió a un mensaje y sentiste frustración.
- Otra persona no cumplió un compromiso y volviste a sentir frustración.

Pregúntate: ¿Hay algo parecido en mi manera de vivir estas situaciones?

No necesitas encontrar una explicación. Simplemente reconoce qué emoción se repite y observa tu experiencia sin juzgarla.

No es necesario cerrar los ojos ni realizar una meditación formal.`,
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

Objetivo: Identificar algunas respuestas emocionales que se repiten en nuestra vida y comenzar a comprender qué interpretaciones, expectativas, temores o necesidades pueden estar relacionadas con ellas.

Comprensión · 3 minutos

Lee la enseñanza central y comprende qué es un patrón emocional.

Ejercicio · 5 minutos

Recuerda tres situaciones diferentes en las que hayas experimentado una emoción parecida.

Anota qué ocurrió, qué sentiste y cómo respondiste. Después, observa si encuentras algún elemento común.

Meditación · 2 minutos

Cierra los ojos y observa tranquilamente tu mundo emocional. Permite que aparezcan recuerdos o sensaciones sin intentar modificarlos. Reconoce lo que sientes y vuelve a la respiración.`,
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

Objetivo: Identificar algunas respuestas emocionales que se repiten en nuestra vida y comenzar a comprender qué interpretaciones, expectativas, temores o necesidades pueden estar relacionadas con ellas.

Enseñanza · 5 minutos

Profundiza en la relación entre acontecimientos, interpretaciones, expectativas y respuestas emocionales.

Investigación personal · 8 minutos

Escoge un patrón que hayas reconocido y examínalo con mayor atención:

- ¿En qué situaciones aparece?
- ¿Qué interpretación suele acompañarlo?
- ¿Qué expectativa, temor o necesidad podría estar relacionado?
- ¿Cómo influye en tus decisiones o relaciones?
- ¿Qué otras interpretaciones podrían ser posibles?

No presupongas que existe una única causa.

Meditación · 5 minutos

Observa las emociones que aparecen cuando reconoces ese patrón. Permite que estén presentes sin rechazarlas ni identificarte completamente con ellas.

Integración escrita · 2 minutos

Escribe una conclusión breve sobre lo que has descubierto.`,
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

Objetivo: Identificar algunas respuestas emocionales que se repiten en nuestra vida y comenzar a comprender qué interpretaciones, expectativas, temores o necesidades pueden estar relacionadas con ellas.

Estudio y contemplación filosófica · 5 minutos

Estudia las aportaciones de Epicteto y Aaron T. Beck. Reflexiona sobre la diferencia entre lo que sucede, la interpretación que construyes y la respuesta que surge.

Autoindagación e integración escrita · 5–10 minutos

Investiga con profundidad, pero sin forzar recuerdos ni buscar explicaciones ocultas:

- ¿Qué patrones reconozco en mi manera de sentir y reaccionar?
- ¿Qué interpretaciones aparecen habitualmente?
- ¿Qué expectativas o temores podrían estar influyendo?
- ¿Qué parte de mi respuesta puedo observar y comprender con mayor claridad?
- ¿Qué posibilidades nuevas se abren cuando dejo de considerar mi reacción habitual como la única posible?

Registra por escrito los descubrimientos más importantes.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio, observando los pensamientos, las emociones y las reacciones que aparecen. No intentes analizarlos ni cambiarlos. Reconoce que puedes observar tu experiencia sin tener que repetir automáticamente cada respuesta.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
