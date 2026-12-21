/**
 * Svadhisthana (programa 2) — día 11 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_11_TITLE =
  'Despertar nuestra creatividad: explorar y crear sin miedo';

export const SVADHISTHANA_DAY_11_ORDINAL = 11;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CREATIVIDAD, LIBERTAD Y EXPRESIÓN.

Me permito explorar, imaginar y crear sin miedo a equivocarme. No necesito hacerlo perfectamente ni demostrar nada a nadie. Reconozco la creatividad como una capacidad que puedo cultivar en mi vida cotidiana. Me abro a nuevas posibilidades y disfruto del proceso de descubrir y expresar.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 11 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `En la etapa Comprender y transformar (días 8–14) hoy despertamos la creatividad cotidiana: explorar, imaginar y crear sin exigirnos un resultado perfecto.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La creatividad y la expresión espontánea: recuperar la capacidad de explorar, imaginar y crear sin depender del resultado ni del juicio externo.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Reconocer la creatividad como una capacidad presente en la vida cotidiana y experimentar una forma sencilla de expresión libre, sin exigirnos hacerlo bien ni producir algo perfecto.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'La creatividad no consiste únicamente en producir obras artísticas. También aparece cuando exploramos, jugamos, imaginamos y encontramos nuevas maneras de relacionarnos con el mundo.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `A menudo asociamos la creatividad con personas que saben pintar, escribir, bailar, componer música o realizar actividades artísticas.

Sin embargo, la creatividad también está presente en acciones cotidianas: encontrar una solución diferente, improvisar, cocinar de otra manera, inventar un juego o expresar una idea nueva.

Crear implica explorar posibilidades sin conocer necesariamente el resultado desde el principio.

En ocasiones, nuestra creatividad queda limitada por el miedo a equivocarnos, la comparación o la necesidad de hacerlo bien.

Cuando pensamos demasiado en el resultado, podemos perder la espontaneidad y dejar de experimentar.

Por eso, recuperar la creatividad requiere permitirnos jugar, probar y explorar sin convertir cada experiencia en una evaluación.

No necesitamos tener talento artístico ni producir algo valioso para los demás.

El propósito de este día es experimentar la libertad de crear por el simple hecho de explorar y expresarnos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Taoísmo — Zhuangzi.

En el capítulo 1 del Zhuangzi, conocido como «El viaje feliz» o «Free and Easy Wandering» según la traducción, encontramos una reflexión sobre la libertad de perspectiva y las limitaciones de nuestros puntos de vista habituales.

El texto no es un tratado sobre creatividad artística, pero nos invita a cuestionar las perspectivas rígidas y a abrirnos a otras maneras de contemplar la realidad.

Esta enseñanza puede inspirarnos a explorar sin quedar encerrados en una única forma de hacer o comprender las cosas.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 11).

1. ¿Qué actividad creativa he elegido experimentar hoy?
2. ¿Cómo me he sentido mientras exploraba y creaba?
3. ¿He notado miedo al error, comparación o necesidad de aprobación?
4. ¿Qué he descubierto cuando he dejado de buscar un resultado perfecto?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Una pequeña acción creativa',
      body: `Realiza hoy una pequeña acción creativa que normalmente no harías.

Puede ser cocinar algo diferente, dibujar, escribir, bailar, inventar un juego o buscar una solución nueva a una tarea cotidiana.

Dedica un momento a explorar sin preocuparte por el resultado.

El reto no consiste en crear algo extraordinario, sino en permitirte experimentar y salir de la rutina.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `La creatividad no pertenece únicamente a quienes se dedican al arte.

Está presente en nuestra capacidad de imaginar, explorar, jugar y descubrir nuevas posibilidades.

Cuando dejamos de exigirnos resultados perfectos, recuperamos el espacio necesario para experimentar y expresarnos con mayor libertad.

No necesitas demostrar que eres creativo. Puedes empezar simplemente permitiéndote crear.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Zhuangzi: Zhuangzi, capítulo 1, «El viaje feliz» / «Free and Easy Wandering», según la traducción. Texto clásico taoísta sobre la libertad de perspectiva.
- Donald W. Winnicott: Playing and Reality (1971), capítulos 4 y 5. Obra sobre el juego, la creatividad y la experiencia personal.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. La práctica creativa no tiene finalidad terapéutica ni requiere habilidades artísticas.`,
    },
  ];
}

export function buildSvadhisthanaDay11ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Reconocer la creatividad como una capacidad presente en la vida cotidiana y experimentar una forma sencilla de expresión libre, sin exigirnos hacerlo bien ni producir algo perfecto.

Escoge una actividad creativa sencilla:

- Haz un dibujo libre.
- Inventa una pequeña historia.
- Escribe unas frases espontáneas.
- Muévete al ritmo de una canción.
- Imagina una forma diferente de utilizar un objeto cotidiano.

Dedica cinco minutos a explorar.

No busques hacerlo bien. No borres, no corrijas y no te compares.

Simplemente juega y experimenta.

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

Objetivo: Reconocer la creatividad como una capacidad presente en la vida cotidiana y experimentar una forma sencilla de expresión libre, sin exigirnos hacerlo bien ni producir algo perfecto.

Comprensión · 3 minutos

Lee la enseñanza central y reflexiona sobre la diferencia entre crear libremente y crear buscando aprobación o un resultado perfecto.

Ejercicio creativo · 5 minutos

Escoge una forma de expresión: dibujo, escritura, movimiento, música o imaginación.

Durante cinco minutos, crea algo espontáneamente.

Puedes comenzar con una pregunta, una palabra, una forma o una sensación. Deja que la actividad evolucione sin planificar demasiado.

Meditación · 2 minutos

Cierra los ojos y observa cómo te has sentido durante la experiencia creativa. Reconoce las sensaciones de libertad, vergüenza, inseguridad, curiosidad o disfrute, sin juzgarlas.`,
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

Objetivo: Reconocer la creatividad como una capacidad presente en la vida cotidiana y experimentar una forma sencilla de expresión libre, sin exigirnos hacerlo bien ni producir algo perfecto.

Enseñanza · 5 minutos

Profundiza en la relación entre creatividad, juego, espontaneidad y libertad de expresión. Reflexiona sobre cómo el miedo al error y la necesidad de aprobación pueden limitar la exploración.

Ejercicio creativo · 8 minutos

Elige una actividad que normalmente no realices o que hayas dejado de practicar.

Durante ocho minutos, explora sin buscar un resultado concreto.

Después, observa:

- ¿Qué me ha resultado fácil?
- ¿En qué momento he empezado a juzgar lo que hacía?
- ¿He intentado controlar el resultado?
- ¿Qué ha ocurrido cuando me he permitido improvisar?

Meditación · 5 minutos

Permanece en silencio y observa los pensamientos relacionados con la capacidad, el juicio y la comparación. Permite que aparezcan sin darles más importancia de la necesaria.

Integración escrita · 2 minutos

Escribe qué has descubierto sobre tu manera de crear y experimentar.`,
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

Objetivo: Reconocer la creatividad como una capacidad presente en la vida cotidiana y experimentar una forma sencilla de expresión libre, sin exigirnos hacerlo bien ni producir algo perfecto.

Estudio y contemplación filosófica · 5 minutos

Estudia las reflexiones de Zhuangzi sobre la libertad de perspectiva y las aportaciones de Winnicott sobre el juego y la creatividad.

Contempla esta pregunta: ¿Qué posibilidades podrían aparecer si dejara de exigirme un resultado antes de comenzar?

Autoindagación e integración escrita · 5–10 minutos

Investiga tu relación con la creatividad:

- ¿Qué significaba para mí crear cuando era niño?
- ¿Qué lugar ocupa actualmente la exploración espontánea en mi vida?
- ¿Qué juicios o expectativas aparecen cuando intento crear?
- ¿En qué ámbitos necesito tener el control del resultado?
- ¿Qué actividades despiertan mi curiosidad?
- ¿Cómo puedo dar más espacio al juego y a la expresión libre en mi vida cotidiana?

No es necesario recuperar recuerdos dolorosos ni encontrar una explicación profunda. El propósito es reconocer qué lugar ocupa actualmente la creatividad en tu vida.

Registra tus descubrimientos y una pequeña forma de dar más espacio a la exploración.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio y permite que pensamientos, imágenes y sensaciones aparezcan libremente. No intentes dirigirlos ni construir nada con ellos. Observa el movimiento natural de la experiencia y descansa en la apertura del momento presente.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
