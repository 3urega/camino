/**
 * Svadhisthana (programa 2) — día 2 editorial seed.
 * Ficha técnica cliente · etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_2_TITLE =
  'Aceptar lo que sentimos: dejar de luchar contra nuestras emociones';

export const SVADHISTHANA_DAY_2_ORDINAL = 2;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY ACEPTACIÓN Y LIBERTAD INTERIOR.

Me permito sentir sin juzgarme ni rechazar mi experiencia. Acepto las emociones que aparecen y aprendo a observarlas con paciencia y comprensión.

No necesito luchar contra lo que siento ni dejarme llevar automáticamente por ello. Puedo escuchar mi mundo interior y elegir cómo responder con conciencia, respeto y equilibrio.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 2 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Después de comenzar a identificar nuestras emociones en el Día 1, hoy damos un paso más: aprender a permitirnos sentirlas sin rechazarlas, ocultarlas o luchar automáticamente contra ellas.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La aceptación de las emociones: reconocer y permitir nuestra experiencia emocional sin juzgarla ni intentar eliminarla inmediatamente.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Aprender a aceptar las emociones que aparecen, incluso cuando resultan incómodas, comprendiendo que aceptar lo que sentimos no significa resignarnos, justificar cualquier comportamiento ni actuar siguiendo todos nuestros impulsos.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `Aceptar una emoción significa reconocer que está presente y permitirnos experimentarla sin añadir una lucha innecesaria contra ella.

No siempre podemos elegir lo que sentimos, pero podemos aprender a relacionarnos con ello de una manera más consciente.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Cuando aparece una emoción desagradable, nuestra primera reacción puede ser intentar evitarla.

Podemos distraernos, negarla, reprimirla o preguntarnos por qué nos sentimos así. En ocasiones, incluso nos juzgamos por experimentar determinadas emociones: creemos que no deberíamos sentir miedo, tristeza, enfado o inseguridad.

Esta resistencia puede añadir sufrimiento a una experiencia que ya resulta difícil.

Aceptar una emoción no significa disfrutar de ella ni estar de acuerdo con lo que la ha provocado. Significa reconocer honestamente que está presente.

Por ejemplo, podemos sentir tristeza sin considerarnos débiles, experimentar miedo sin avergonzarnos y reconocer el enfado sin permitir que nos lleve a actuar de manera perjudicial.

Es importante distinguir tres aspectos:

- Aceptar: reconocer lo que sentimos sin negarlo ni juzgarnos.
- Resignarse: abandonar la posibilidad de actuar o cambiar aquello que sí podemos modificar.
- Actuar impulsivamente: dejar que la emoción determine automáticamente nuestro comportamiento.

La aceptación no exige ninguna de estas dos últimas cosas.

Podemos aceptar que sentimos enfado y, al mismo tiempo, decidir no responder agresivamente. Podemos aceptar el miedo y actuar con prudencia. Podemos reconocer la tristeza y permitirnos buscar apoyo.

La aceptación es una forma de relacionarnos con nuestra experiencia, no una obligación de permanecer en situaciones que nos hacen daño.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Budismo — Observar las sensaciones sin aferrarnos ni rechazar.

En el Satipaṭṭhāna Sutta (Majjhima Nikāya 10), dentro de la contemplación de las sensaciones (vedanānupassanā), se propone observar las sensaciones agradables, desagradables y neutras reconociendo su naturaleza.

En este contexto, vedanā no significa exactamente emoción en el sentido psicológico actual. Se refiere al tono afectivo de la experiencia: agradable, desagradable o neutro.

Esta enseñanza nos permite investigar cómo reaccionamos ante lo que experimentamos: buscando prolongar lo agradable, rechazando lo desagradable o ignorando lo neutro.

Aplicación al día de hoy: podemos aprender a reconocer una experiencia desagradable sin reaccionar inmediatamente contra ella. Observarla no significa resignarnos ante el sufrimiento ni dejar de actuar cuando una situación requiere un cambio.

Segunda enseñanza: Estoicismo — Distinguir la primera impresión de nuestra respuesta.

Séneca, en De ira (Sobre la ira), libro II, capítulos 1–4, analiza cómo la ira se desarrolla a partir de las primeras impresiones y del asentimiento que damos a determinados juicios.

No todas las reacciones iniciales aparecen por decisión consciente. Sin embargo, podemos aprender a observarlas y a no convertir automáticamente cada impresión en una acción.

Aplicación al día de hoy: cuando aparece una emoción intensa, podemos detenernos, reconocerla y dejar un espacio antes de decidir cómo responder.

Aceptar lo que sentimos y elegir cómo actuar son dos capacidades que pueden desarrollarse conjuntamente.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 2).

1. ¿Qué emoción me ha resultado más difícil aceptar?
2. ¿Cómo suelo reaccionar cuando aparece una emoción incómoda?
3. ¿Qué pensamientos o juicios aparecen cuando siento algo que no me gusta?
4. ¿Qué diferencia encuentro entre aceptar una emoción y resignarme ante una situación?
5. ¿Cómo podría relacionarme con mis emociones de una manera más consciente y respetuosa?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Una pausa antes de rechazar lo que sentimos',
      body: `Durante el día, cuando aparezca una emoción incómoda que puedas observar con tranquilidad:

1. Detente unos instantes.
2. Reconoce qué emoción estás experimentando.
3. Observa si aparece el deseo de rechazarla, evitarla o cambiarla inmediatamente.
4. Permítete reconocer lo que sientes sin juzgarte.
5. Pregúntate: «¿Cómo puedo responder a esta situación de una manera consciente y respetuosa?».

No tienes que permanecer en una situación perjudicial ni renunciar a poner límites. Aceptar una emoción no significa aceptar cualquier circunstancia.

Al terminar el día, reflexiona sobre lo que has descubierto.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Ayer comenzamos aprendiendo a reconocer nuestras emociones.

Hoy hemos dado un paso más: comprender que podemos permitirnos sentir sin convertir cada emoción en un problema que debemos eliminar inmediatamente.

Aceptar no significa que todo nos parezca bien, que debamos resignarnos o que no podamos cambiar nuestras circunstancias.

Significa dejar de negar nuestra experiencia y empezar a relacionarnos con ella desde una mayor conciencia.

Cuando dejamos de luchar automáticamente contra lo que sentimos, podemos disponer de más espacio para comprenderlo y elegir cómo actuar.

No necesitas rechazar lo que sientes para aprender a vivirlo con conciencia.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Tradición budista — Satipaṭṭhāna Sutta, Majjhima Nikāya 10. Especialmente la sección dedicada a la contemplación de las sensaciones (vedanānupassanā).

Filosofía estoica — Séneca. De ira (Sobre la ira), libro II, capítulos 1–4.

Nota de rigor: vedanā se refiere al tono afectivo agradable, desagradable o neutro de la experiencia; no equivale a todas las emociones complejas. La aplicación de esta enseñanza a la aceptación emocional cotidiana es una adaptación pedagógica. La reflexión de Séneca sobre la primera impresión y el asentimiento se aplica aquí al desarrollo de una respuesta consciente, sin afirmar que podamos controlar voluntariamente todas nuestras reacciones iniciales.`,
    },
  ];
}

export function buildSvadhisthanaDay2ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: reconocer una emoción incómoda sin intentar rechazarla.

1. Dedica un minuto a observar cómo te encuentras.
2. Durante dos minutos, identifica una emoción que hayas experimentado recientemente o que esté presente ahora.
3. Durante un minuto, reconoce que puedes sentir esa emoción sin juzgarte por ello.
4. Dedica el último minuto a preguntarte: «¿Qué cambiaría si dejara de luchar durante unos instantes contra lo que estoy sintiendo?».

No necesitas resolver el origen de la emoción ni cambiarla.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: comenzar a diferenciar entre sentir una emoción y juzgarse por sentirla.`,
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

Objetivo: practicar la aceptación consciente de una emoción y observar la diferencia entre sentir y reaccionar.

1. Reconocimiento — 2 minutos. Identifica una emoción presente o reciente que te haya resultado incómoda.
2. Observación — 2 minutos. Reconoce dónde la percibes en el cuerpo y observa si aparece resistencia, rechazo o deseo de evitarla.
3. Meditación guiada — 2 minutos. Escucha el audio y practica reconocer la emoción sin intentar eliminarla.
4. Reflexión — 4 minutos. Escribe:
   - ¿Qué emoción he observado?
   - ¿He intentado evitarla o cambiarla inmediatamente?
   - ¿Qué diferencia encuentro entre aceptar lo que siento y dejarme llevar por ello?

Resultado esperado: reconocer que es posible permitir una emoción sin convertirla automáticamente en una reacción.`,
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

Objetivo: investigar los mecanismos personales de rechazo emocional y desarrollar una actitud de aceptación consciente.

1. Autoobservación — 8 minutos.

Elige una emoción incómoda que puedas observar con tranquilidad.

Investiga:

- ¿Qué emoción aparece?
- ¿Qué pensamientos surgen cuando la experimento?
- ¿Qué hago habitualmente para evitarla o reducirla?
- ¿Qué juicio realizo sobre mí mismo por sentirla?
- ¿Puedo reconocer la emoción sin añadir una segunda reacción de rechazo?

No es necesario buscar experiencias traumáticas ni intensificar la emoción.

2. Meditación guiada — 5 minutos.

Escucha el audio y permite que tu experiencia esté presente.

Si aparece una emoción, reconócela con suavidad. Si cambia, observa el cambio. Si desaparece, reconoce también su desaparición.

No intentes conseguir un estado emocional concreto.

3. Integración escrita — 7 minutos.

Reflexiona y escribe:

- ¿Qué he descubierto sobre mi manera de rechazar las emociones?
- ¿Qué diferencia existe entre aceptar una emoción y resignarme?
- ¿Cómo podría responder de manera más consciente cuando vuelva a aparecer?

Resultado esperado: desarrollar una relación menos reactiva con las emociones y mayor libertad para elegir cómo responder.`,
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

Objetivo: profundizar en la aceptación emocional mediante la observación contemplativa, el análisis de la resistencia y la comprensión de la diferencia entre experiencia y reacción.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas del budismo y del estoicismo.

Investiga la diferencia entre la experiencia inicial y la reacción que puede aparecer ante ella.

Reflexiona sobre esta cuestión:

¿Cuánto del malestar que experimento procede de la situación y cuánto puede estar relacionado con mi resistencia, mis juicios o mis reacciones?

No presupongas que todo sufrimiento es consecuencia de una actitud mental. Existen circunstancias externas y sufrimientos reales que requieren atención, protección o cambios concretos.

2. Autoindagación — 5–10 minutos.

Elige una emoción que puedas observar sin generar un malestar intenso.

Investiga:

- ¿Qué estoy sintiendo?
- ¿Qué parte de mi experiencia intento rechazar?
- ¿Qué pensamientos aparecen cuando no quiero sentir esta emoción?
- ¿Qué expectativas tengo sobre cómo debería sentirme?
- ¿Puedo permitir que la emoción esté presente sin identificarme completamente con ella?
- ¿Qué respuesta consciente y respetuosa podría elegir?

Anota tus descubrimientos. No busques forzar una conclusión ni eliminar la emoción.

Resultado esperado: comprender experiencialmente que aceptar una emoción no significa obedecerla, justificarla ni permanecer pasivamente ante aquello que necesita cambiar.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y practica una observación abierta de tu experiencia.

Reconoce las sensaciones, emociones y pensamientos que aparezcan. Permite que estén presentes sin perseguirlos ni rechazarlos.

Cuando notes resistencia, observa también esa resistencia.

No intentes alcanzar un estado de serenidad ni convertir la aceptación en una obligación. Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}