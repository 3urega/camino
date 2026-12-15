/**
 * Svadhisthana (programa 2) — día 4 editorial seed.
 * Ficha técnica cliente · etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_4_TITLE =
  'Expresar nuestras emociones: aprender a comunicar lo que sentimos';

export const SVADHISTHANA_DAY_4_ORDINAL = 4;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY EXPRESIÓN Y COMUNICACIÓN CONSCIENTE.

Me permito reconocer y expresar lo que siento con honestidad y respeto. Escucho mi mundo interior y aprendo a comunicar mis emociones sin ocultarlas ni dejarme llevar por impulsos.

Respeto mi experiencia y la de los demás. Cultivo una comunicación auténtica, consciente y equilibrada.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 4 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Después de aprender a identificar nuestras emociones, aceptarlas y observar qué puede despertar lo que sentimos, hoy abordamos otro aspecto fundamental: reconocer cómo expresamos nuestras emociones y qué sucede cuando las comunicamos o las ocultamos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La expresión emocional consciente: aprender a reconocer y comunicar lo que sentimos de manera honesta, respetuosa y adecuada a cada situación.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Tomar conciencia de nuestra manera habitual de expresar las emociones, identificar cuándo tendemos a ocultarlas, reprimirlas o manifestarlas impulsivamente y comenzar a desarrollar una comunicación emocional más consciente.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `Lo que sentimos merece ser reconocido, pero no toda forma de expresarlo es beneficiosa.

Expresar nuestras emociones no significa decir o hacer todo lo que sentimos en cada momento. Significa aprender a comunicar nuestra experiencia interior con honestidad, respeto y responsabilidad.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Cada persona desarrolla diferentes maneras de relacionarse con sus emociones.

Algunas personas expresan fácilmente lo que sienten. Otras prefieren guardárselo, evitar conversaciones difíciles o aparentar que todo está bien. También podemos pasar de contener demasiado nuestras emociones a expresarlas de manera impulsiva cuando la tensión se acumula.

Estas formas de reaccionar pueden estar relacionadas con nuestra educación, nuestras experiencias, el miedo al rechazo, la necesidad de aceptación o la manera en que hemos aprendido a relacionarnos con los demás.

Sin embargo, expresar nuestras emociones no consiste simplemente en decir todo lo que pensamos.

Podemos distinguir tres formas de relacionarnos con lo que sentimos:

- Reprimir: ocultar o negar una emoción, evitando reconocerla o comunicarla.
- Descargar impulsivamente: expresar una emoción sin considerar cómo nuestras palabras o acciones pueden afectar a los demás.
- Expresar conscientemente: reconocer lo que sentimos y buscar una forma honesta y respetuosa de comunicarlo.

Por ejemplo, ante una situación que nos ha molestado podemos reaccionar de diferentes maneras:

- Guardar silencio y fingir que no nos ha afectado.
- Responder con enfado y acusaciones.
- Explicar tranquilamente qué hemos sentido y qué nos gustaría que cambiara.

La tercera opción no siempre será posible ni adecuada en cualquier contexto. A veces necesitaremos tiempo, distancia o un entorno seguro antes de comunicar lo que sentimos.

También debemos recordar que expresar una emoción no obliga a los demás a compartir nuestra interpretación ni a satisfacer todas nuestras necesidades.

La comunicación emocional consciente implica responsabilizarnos de nuestra manera de expresarnos, respetando tanto nuestra experiencia como la de los demás.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Cristianismo contemplativo — La escucha antes de hablar.

En la carta de Santiago 1:19 encontramos una recomendación dirigida a la comunidad: ser prontos para escuchar, lentos para hablar y lentos para la ira.

Este pasaje pertenece a una enseñanza moral y espiritual sobre la manera de relacionarnos con los demás. No es una técnica psicológica de comunicación, pero ofrece una orientación valiosa para nuestra práctica.

Aplicación al día de hoy: antes de expresar una emoción, podemos detenernos, escuchar y considerar cómo comunicarla sin dejarnos llevar por la reacción inmediata.

Expresarnos conscientemente también implica aprender a escuchar.

Segunda enseñanza: Psicología — La regulación emocional y la expresión.

James J. Gross, en su investigación sobre regulación emocional, estudia cómo las personas influyen en las emociones que experimentan, cuándo las experimentan y cómo las expresan.

En su artículo de 2002 analiza las consecuencias afectivas, cognitivas y sociales de diferentes procesos de regulación emocional.

Su trabajo distingue, entre otros aspectos, la modificación de la experiencia emocional y la modulación de su expresión.

Esto permite comprender que lo que sentimos y lo que mostramos no siempre coinciden.

Aplicación al día de hoy: podemos observar cómo expresamos nuestras emociones y aprender a elegir formas de comunicación que sean más conscientes y adecuadas a cada situación.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 4).

1. ¿Qué emociones me resulta más fácil expresar y cuáles tiendo a ocultar?
2. ¿Qué suelo hacer cuando una emoción me resulta difícil de comunicar?
3. ¿Qué miedo, pensamiento o expectativa puede influir en mi manera de expresarme?
4. ¿He confundido alguna vez expresar lo que siento con reaccionar impulsivamente?
5. ¿Cómo puedo comunicar mis emociones con mayor honestidad y respeto?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Expresar una emoción de manera consciente',
      body: `Durante el día, identifica una emoción que normalmente te cueste comunicar.

Si existe un contexto seguro y adecuado, intenta expresarla utilizando esta estructura:

«Me siento... cuando... y me gustaría...».

Por ejemplo:

«Me siento preocupado cuando no sé qué está sucediendo y me gustaría que pudiéramos hablarlo con tranquilidad».

Ten en cuenta:

- Habla desde tu experiencia, sin presentar tus interpretaciones como hechos.
- Evita acusaciones y generalizaciones.
- Escucha también la respuesta de la otra persona.
- Respeta los límites y el momento adecuado para conversar.

Si no existe un contexto seguro o apropiado, escribe lo que te gustaría expresar y reflexiona sobre ello. No tienes que compartirlo obligatoriamente.

Al finalizar el día, observa cómo te has sentido al reconocer y expresar tu experiencia.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `En los últimos días hemos aprendido a reconocer nuestras emociones, aceptarlas y observar qué puede influir en ellas.

Hoy hemos descubierto que nuestra relación con las emociones también se manifiesta en la manera en que nos comunicamos.

Podemos sentir algo y no expresarlo. Podemos expresarlo de forma impulsiva o podemos aprender a comunicarlo con honestidad y respeto.

No se trata de decir siempre todo lo que sentimos, sino de desarrollar la capacidad de expresarnos de manera consciente, sin traicionarnos ni perjudicar innecesariamente a los demás.

Expresar lo que sentimos con conciencia es aprender a ser honestos con nosotros mismos y respetuosos con los demás.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Cristianismo contemplativo — Nuevo Testamento. Carta de Santiago 1:19. Recomendación sobre la escucha, la palabra y la ira.

Psicología y autoconocimiento — Gross, J. J. (2002). «Emotion Regulation: Affective, Cognitive, and Social Consequences». Psychophysiology, 39(3), 281–291. DOI: 10.1017/S0048577201393198.

Nota de rigor: Santiago 1:19 se utiliza como orientación ética y espiritual, no como técnica psicológica. Gross estudia los procesos de regulación emocional y sus consecuencias; no propone en este artículo la fórmula de comunicación interpersonal utilizada en el reto. Esta fórmula es un recurso pedagógico del programa.`,
    },
  ];
}

export function buildSvadhisthanaDay4ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: reconocer nuestra forma habitual de expresar las emociones.

1. Dedica un minuto a recordar una situación reciente en la que hayas sentido una emoción significativa.
2. Durante dos minutos, observa cómo reaccionaste: ¿expresaste lo que sentías, lo ocultaste o reaccionaste impulsivamente?
3. Durante un minuto, pregúntate cómo te habría gustado expresar esa emoción.
4. Dedica el último minuto a reconocer una pequeña mejora que podrías poner en práctica.

No necesitas hablar con nadie ni revivir una situación incómoda.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer la propia forma habitual de expresar las emociones y descubrir que existen diferentes maneras de hacerlo.`,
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

Objetivo: practicar una expresión emocional sencilla, honesta y respetuosa.

1. Observación — 2 minutos. Identifica una emoción que hayas experimentado recientemente y que te haya resultado difícil expresar.
2. Preparación — 2 minutos. Formula una frase que describa tu experiencia sin acusar ni juzgar a otra persona. Puedes utilizar esta estructura: «Me he sentido... cuando... y me gustaría...».
3. Meditación guiada — 2 minutos. Escucha el audio y observa qué ocurre en tu interior cuando imaginas expresar lo que sientes con calma.
4. Reflexión — 4 minutos. Escribe:
   - ¿Me resulta fácil expresar lo que siento?
   - ¿Qué temo que pueda suceder si lo comunico?
   - ¿Cómo podría expresarlo con mayor claridad y respeto?

No es necesario enviar el mensaje ni mantener una conversación real durante esta práctica.

Resultado esperado: identificar las dificultades personales para expresar emociones y practicar una forma de comunicación más consciente.`,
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

Objetivo: investigar los patrones personales de expresión emocional y desarrollar una comunicación más coherente con la propia experiencia.

1. Autoobservación — 8 minutos.

Elige una situación cotidiana en la que hayas tenido dificultades para expresar una emoción.

Investiga:

- ¿Qué sentí realmente?
- ¿Qué mostré a los demás?
- ¿Qué parte de mi experiencia decidí ocultar?
- ¿Qué temía que sucediera si expresaba lo que sentía?
- ¿He expresado mi emoción de una manera que después no me ha gustado?
- ¿Qué habría necesitado para comunicarme de una forma más consciente?

Distingue entre reconocer una emoción, comunicarla y actuar impulsivamente.

2. Meditación guiada — 5 minutos.

Escucha el audio y observa tu relación con la expresión emocional.

Reconoce las sensaciones, pensamientos y emociones que aparecen al imaginar que comunicas algo importante para ti.

No necesitas forzarte a expresar nada. Limítate a observar.

3. Integración escrita — 7 minutos.

Reflexiona:

- ¿Qué patrón de expresión emocional he identificado?
- ¿Qué me impide comunicarme con autenticidad?
- ¿Qué diferencia existe entre expresarme honestamente y descargar mi emoción sobre otra persona?
- ¿Qué puedo hacer para comunicarme con mayor respeto?

Resultado esperado: reconocer los propios patrones de expresión y desarrollar mayor responsabilidad sobre la manera de comunicar las emociones.`,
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

Objetivo: investigar profundamente la relación entre experiencia emocional, expresión y comunicación, desarrollando autenticidad, escucha y responsabilidad interpersonal.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas de Santiago y de James Gross.

Reflexiona sobre la diferencia entre sentir, expresar y comunicar.

Considera esta pregunta:

¿Mi manera de expresar las emociones refleja realmente lo que estoy experimentando o está condicionada por el miedo, la necesidad de aceptación o la reacción impulsiva?

2. Autoindagación — 5–10 minutos.

Investiga un patrón personal de comunicación emocional.

Pregúntate:

- ¿Qué emociones me cuesta más expresar?
- ¿En qué situaciones suelo ocultar lo que siento?
- ¿Cuándo he confundido sinceridad con impulsividad?
- ¿Qué papel tiene el miedo al rechazo o al juicio de los demás?
- ¿Soy capaz de expresar mis necesidades sin convertirlas en exigencias?
- ¿Puedo escuchar la experiencia de otra persona sin abandonar la mía?
- ¿Qué significa para mí comunicarme con autenticidad y respeto?

Escribe brevemente tus descubrimientos. No busques una respuesta perfecta ni te obligues a mantener conversaciones difíciles.

Resultado esperado: desarrollar una relación más consciente entre lo que sentimos, lo que expresamos y la manera en que nos comunicamos con los demás.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y dirige la atención hacia tu experiencia interior.

Observa las emociones que aparecen al pensar en expresar lo que sientes. Reconoce las sensaciones corporales, los pensamientos y las posibles resistencias.

Permítete observar sin juzgarte y sin forzar ninguna expresión.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}