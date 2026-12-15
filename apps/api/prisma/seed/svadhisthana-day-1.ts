/**
 * Svadhisthana (programa 2) — día 1 editorial seed.
 * Source: ficha técnica cliente (etapa Reconocer, días 1–7); DOC-03.2 §4.1.
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_1_TITLE =
  'Reconocer nuestro mundo emocional: aprender a escuchar lo que sentimos';

export const SVADHISTHANA_DAY_1_ORDINAL = 1;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY PRESENCIA Y CONCIENCIA DE MI MUNDO EMOCIONAL.

Me permito reconocer lo que siento sin juzgarme. Escucho mis emociones con atención y respeto, y aprendo a comprender mi experiencia interior.

No necesito rechazar lo que siento ni reaccionar automáticamente. Cultivo una relación más consciente, honesta y equilibrada conmigo mismo.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 1 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Comenzamos observando nuestro mundo emocional. Antes de comprender por qué sentimos determinadas emociones o aprender a relacionarnos con ellas, necesitamos reconocerlas y prestarles atención.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'El reconocimiento de las emociones y el desarrollo de la conciencia emocional.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Aprender a identificar las emociones que experimentamos, observar cómo se manifiestan en nuestro cuerpo y reconocerlas sin juzgarlas ni reaccionar automáticamente.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'No podemos relacionarnos conscientemente con aquello que no reconocemos. Escuchar nuestras emociones es el primer paso para comprender nuestro mundo interior.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `A lo largo del día experimentamos diferentes emociones: alegría, tristeza, miedo, enfado, tranquilidad, frustración, ilusión o preocupación.

Muchas veces estas emociones aparecen y desaparecen sin que les prestemos verdadera atención. Podemos reaccionar impulsivamente, intentar ignorarlas o distraernos para no sentirlas.

Sin embargo, reconocer una emoción no significa obedecerla ni dejar que dirija nuestro comportamiento. Significa detenernos y observar qué estamos experimentando.

Podemos comenzar con tres preguntas sencillas:

- ¿Qué estoy sintiendo?
- ¿Cómo se manifiesta esta emoción en mi cuerpo?
- ¿Puedo reconocerla sin juzgarme por sentirla?

También es importante distinguir tres aspectos de nuestra experiencia:

- La situación: aquello que sucede.
- El pensamiento o interpretación: lo que pensamos sobre lo que sucede.
- La emoción: lo que sentimos ante esa experiencia.

Estos elementos pueden relacionarse entre sí, pero no son lo mismo.

El objetivo de hoy no es cambiar nuestras emociones ni intentar sentirnos mejor. Es aprender a reconocerlas con honestidad y atención.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Bhagavad Gita — La naturaleza cambiante de la experiencia.

En el capítulo 2, verso 14, Krishna explica a Arjuna que las experiencias de placer y dolor vinculadas al contacto de los sentidos son transitorias y aparecen y desaparecen.

Este pasaje no presenta una teoría psicológica moderna de las emociones. Nos ofrece una reflexión contemplativa sobre la naturaleza cambiante de la experiencia humana.

Aplicación al día de hoy: podemos observar lo que sentimos sin asumir que una emoción define permanentemente quiénes somos o cómo será nuestra vida.

Segunda enseñanza: Psicología — La inteligencia emocional.

Peter Salovey y John D. Mayer, en su trabajo de 1990 sobre inteligencia emocional, plantearon la importancia de percibir, comprender y utilizar la información emocional.

La percepción de las emociones es una capacidad fundamental: reconocer lo que sentimos y detectar las emociones que pueden estar presentes en otras personas.

Aplicación al día de hoy: desarrollar conciencia emocional comienza por aprender a identificar con mayor precisión lo que estamos sintiendo.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 1).

1. ¿Qué emoción he identificado hoy con mayor claridad?
2. ¿Cómo se ha manifestado en mi cuerpo?
3. ¿Qué pensamientos han acompañado a esa emoción?
4. ¿Me ha resultado fácil reconocer lo que sentía o he tendido a ignorarlo, evitarlo o confundirlo?
5. ¿Qué he descubierto hoy sobre mi mundo emocional?

Las preguntas son comunes a todos los niveles. Responde con la profundidad que corresponda a tu experiencia.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Tres pausas de conciencia emocional',
      body: `Durante el día, realiza tres pausas breves en momentos diferentes.

En cada pausa:

1. Detente durante unos instantes.
2. Pregúntate qué estás sintiendo.
3. Identifica la emoción con una palabra, si es posible.
4. Observa qué sensación corporal la acompaña.
5. Continúa con tu actividad sin exigirte cambiar lo que sientes.

Al terminar el día, observa si has conseguido reconocer tus emociones con mayor facilidad.

No es necesario compartirlas con nadie ni actuar en función de ellas.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Hoy hemos iniciado el recorrido por nuestro mundo emocional.

El primer paso no consiste en controlar las emociones, comprender todas sus causas o intentar transformarlas. Consiste en aprender a escucharlas.

Cuando reconocemos lo que sentimos, comenzamos a disponer de un espacio para observar nuestra experiencia antes de reaccionar.

Durante los próximos días seguiremos profundizando en esta relación con nuestras emociones.

No podemos comprender aquello que todavía no nos hemos permitido reconocer.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Tradición filosófica hindú — Bhagavad Gita, capítulo 2, verso 14. Enseñanza sobre la naturaleza transitoria de las experiencias agradables y desagradables.

Psicología y autoconocimiento — Salovey, P. y Mayer, J. D. (1990). «Emotional Intelligence». Imagination, Cognition and Personality, 9(3), 185–211. DOI: 10.2190/DUGG-P24E-52WK-6CDG.

Nota de rigor: la aplicación de estas fuentes al reconocimiento cotidiano de las emociones es una adaptación pedagógica. No se atribuyen a la Bhagavad Gita conceptos de psicología contemporánea ni se presenta el artículo de Salovey y Mayer como una enseñanza espiritual.`,
    },
  ];
}

export function buildSvadhisthanaDay1ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: identificar una emoción presente de manera sencilla.

1. Dedica un minuto a detenerte y prestar atención a cómo te encuentras.
2. Durante dos minutos, intenta poner nombre a la emoción que estás experimentando. Si aparecen varias, identifica la que percibas con mayor claridad.
3. Durante un minuto, observa si esa emoción se manifiesta en alguna zona del cuerpo.
4. Dedica el último minuto a reconocer lo que has descubierto, sin intentar cambiarlo.

No necesitas cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer al menos una emoción y comenzar a observar cómo se manifiesta.`,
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

Objetivo: ampliar la capacidad de reconocer emociones y observar sus manifestaciones corporales.

1. Observación inicial — 2 minutos. Identifica cómo te encuentras emocionalmente y qué emoción destaca en este momento.
2. Exploración — 2 minutos. Observa dónde percibes esa emoción en el cuerpo y qué sensaciones la acompañan.
3. Meditación guiada — 2 minutos. Escucha el audio y dirige suavemente la atención hacia tu experiencia emocional, sin intentar modificarla.
4. Reflexión — 4 minutos. Escribe qué emoción has reconocido, cómo se ha manifestado y qué te ha resultado más fácil o difícil de identificar.

Resultado esperado: reconocer la relación entre emoción y experiencia corporal, sin confundirlas.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 2 minutos',
          body: `Audio de meditación (2 min) — pendiente de entrega editorial. Cuando esté disponible, reproducirá una guía breve para sostener la atención en la experiencia emocional sin modificarla.`,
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

Objetivo: observar con mayor profundidad el propio mundo emocional y distinguir emoción, pensamiento y sensación corporal.

1. Autoobservación — 8 minutos.

- Identifica las emociones presentes.
- Elige una que tenga especial relevancia para ti.
- Observa las sensaciones corporales que la acompañan.
- Identifica qué pensamientos aparecen junto a ella.
- Distingue lo que sientes de lo que piensas sobre lo que estás viviendo.

2. Meditación guiada — 5 minutos. Escucha el audio y observa las emociones, los pensamientos y las sensaciones corporales a medida que aparecen.

3. Integración escrita — 7 minutos. Anota qué has observado, qué diferencias has descubierto entre pensamiento, emoción y sensación corporal, y qué aspecto de tu experiencia emocional te gustaría seguir conociendo.

Resultado esperado: desarrollar una observación más precisa y menos automática de la experiencia emocional.`,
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

Objetivo: investigar la propia experiencia emocional desde una perspectiva contemplativa y filosófica.

1. Comprensión filosófica — 5 minutos.

Relee las dos enseñanzas del día. Reflexiona sobre la naturaleza cambiante de la experiencia y sobre la importancia de reconocer las emociones como información que podemos observar.

2. Autoindagación — 5–10 minutos.

Investiga una emoción significativa que estés experimentando actualmente, sin necesidad de buscar recuerdos dolorosos ni situaciones especialmente intensas.

Pregúntate:

- ¿Qué emoción reconozco realmente?
- ¿Qué situación o experiencia parece acompañarla?
- ¿Qué pensamientos aparecen junto a ella?
- ¿Qué sensaciones físicas puedo identificar?
- ¿Puedo observar esta experiencia sin juzgarme ni reaccionar inmediatamente?

Escribe brevemente tus descubrimientos.

Resultado esperado: desarrollar una observación contemplativa más profunda y una relación consciente con la propia experiencia emocional.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio de meditación y permanece atento a tu experiencia interior. Observa las emociones que aparecen, sus cambios y las sensaciones que las acompañan.

No intentes provocar emociones, eliminarlas ni encontrar una conclusión. Si aparece malestar intenso, interrumpe la práctica y vuelve tranquilamente a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}