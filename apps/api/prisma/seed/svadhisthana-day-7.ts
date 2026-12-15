/**
 * Svadhisthana (programa 2) — día 7 editorial seed.
 * Ficha técnica cliente · cierre etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_7_TITLE =
  'Integrar nuestro mundo emocional: reconocer y comprender nuestra experiencia interior';

export const SVADHISTHANA_DAY_7_ORDINAL = 7;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONCIENCIA, ACEPTACIÓN Y EQUILIBRIO EMOCIONAL.

Reconozco mi mundo interior y me permito sentir con honestidad y respeto. Acepto mis emociones, observo mis pensamientos y aprendo a comprender mis reacciones.

Me permito expresar lo que siento, regular mis respuestas y reconocer mis necesidades. Cultivo una relación más consciente conmigo mismo y avanzo con paciencia, respeto y libertad interior.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 7 de 21 · Etapa Reconocer (días 1–7) · Cierre de la primera etapa.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Hoy cerramos la primera etapa del programa. Durante los seis días anteriores hemos comenzado a reconocer nuestras emociones, aceptarlas, comprenderlas, expresarlas, regularlas y reconocer nuestra vulnerabilidad.

El propósito de hoy es integrar estos aprendizajes y observar cómo nos relacionamos actualmente con nuestro mundo emocional.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La integración de la conciencia emocional: reconocer, aceptar y comprender nuestra experiencia interior.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Integrar los aprendizajes de los seis primeros días, identificar los aspectos de nuestra relación con las emociones que hemos comenzado a comprender y reconocer qué necesitamos seguir desarrollando.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'El conocimiento emocional no consiste únicamente en aprender conceptos o realizar ejercicios. Consiste en desarrollar una relación más consciente con lo que sentimos y llevar ese aprendizaje a nuestra vida cotidiana.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Durante esta primera semana hemos iniciado un recorrido de reconocimiento emocional.

Hemos trabajado seis capacidades que se complementan:

1. Reconocer: identificar qué emociones experimentamos.
2. Aceptar: permitirnos sentir sin rechazarnos ni juzgarnos.
3. Comprender: observar qué situaciones e interpretaciones pueden relacionarse con nuestras emociones.
4. Expresar: aprender a comunicar lo que sentimos de manera consciente.
5. Regular: desarrollar recursos para responder sin dejarnos llevar automáticamente por nuestras emociones.
6. Reconocer nuestra vulnerabilidad: identificar necesidades, aceptar que podemos necesitar apoyo y respetar nuestros límites.

Estas capacidades no funcionan como pasos rígidos ni como una fórmula que debamos aplicar siempre en el mismo orden.

En la vida cotidiana pueden aparecer simultáneamente. A veces necesitaremos aceptar una emoción; otras, comprenderla, expresarla, regular nuestra respuesta o reconocer que necesitamos apoyo.

El objetivo no es alcanzar un estado emocional perfecto ni dejar de experimentar emociones difíciles.

El objetivo es desarrollar una mayor conciencia de nuestra experiencia interior y aprender a relacionarnos con ella de una manera más honesta, respetuosa y equilibrada.

Hoy no incorporaremos una nueva técnica. Nos detendremos para observar lo aprendido y reconocer qué aspectos podemos llevar a nuestra vida.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Budismo — Observar la experiencia interior.

En el Satipaṭṭhāna Sutta (Majjhima Nikāya 10) se presenta una enseñanza contemplativa basada en cuatro fundamentos de atención:

- Contemplación del cuerpo.
- Contemplación de las sensaciones (vedanā).
- Contemplación de la mente.
- Contemplación de los fenómenos o contenidos mentales.

En la contemplación de las sensaciones se reconocen los tonos agradables, desagradables y neutros de la experiencia. Esto no equivale a identificar todas las emociones complejas de la psicología actual.

La enseñanza nos invita a desarrollar una observación consciente de nuestra experiencia, reconociendo lo que aparece sin quedar completamente condicionados por ello.

Aplicación al día de hoy: podemos observar el cuerpo, las sensaciones, los estados mentales y nuestra experiencia emocional como dimensiones relacionadas de la vida interior.

Segunda enseñanza: Psicología — Comprender la inteligencia emocional.

John D. Mayer, Peter Salovey y David R. Caruso, en su trabajo de 2004 sobre inteligencia emocional, desarrollan un modelo que contempla cuatro capacidades:

1. Percibir las emociones.
2. Utilizar las emociones para facilitar el pensamiento.
3. Comprender las emociones.
4. Regular las emociones para favorecer el crecimiento emocional e intelectual.

Este modelo nos ayuda a comprender que la inteligencia emocional no consiste únicamente en reconocer lo que sentimos. También implica comprender la información emocional y desarrollar una relación más consciente con ella.

Aplicación al día de hoy: integrar lo aprendido significa avanzar desde la identificación de nuestras emociones hacia una mayor comprensión y capacidad de respuesta.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 7).

1. ¿Qué he descubierto sobre mi mundo emocional durante esta primera semana?
2. ¿Qué emoción o patrón personal he comenzado a reconocer?
3. ¿Qué aspecto de mi relación con las emociones ha cambiado o se ha hecho más consciente?
4. ¿Qué necesito seguir aprendiendo sobre mi manera de sentir, expresar y responder?
5. ¿Qué compromiso concreto quiero mantener a partir de ahora?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Aplicar conscientemente un aprendizaje de la semana',
      body: `Durante el día, elige una situación cotidiana en la que puedas poner en práctica uno de los seis aprendizajes:

- Reconocer una emoción.
- Aceptar lo que sientes sin juzgarte.
- Observar una interpretación.
- Expresar una emoción con respeto.
- Introducir una pausa antes de responder.
- Reconocer una necesidad y respetar un límite.

Realiza la acción elegida y observa qué sucede.

Al terminar el día, escribe qué aprendizaje has aplicado y cómo te has sentido.

El objetivo no es hacerlo todo, sino trasladar un aprendizaje a una experiencia real.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Hoy concluimos la primera etapa de nuestro recorrido por Svadhisthana.

Durante estos siete días hemos comenzado a reconocer nuestro mundo emocional y a desarrollar una relación más consciente con aquello que sentimos.

Hemos aprendido que las emociones no necesitan ser rechazadas, que podemos observarlas antes de reaccionar y que reconocer nuestras necesidades y vulnerabilidad también forma parte de nuestro crecimiento.

Este recorrido no busca convertirnos en personas que nunca sienten miedo, tristeza, enfado o inseguridad. Busca ayudarnos a comprender mejor nuestra experiencia y desarrollar una mayor libertad para relacionarnos con ella.

A partir del próximo día profundizaremos en los condicionamientos, las necesidades y los patrones que influyen en nuestra vida emocional.

Conocer nuestro mundo emocional es comenzar a conocernos de una manera más profunda.

Has terminado la primera etapa: Reconocer.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Tradición budista — Satipaṭṭhāna Sutta, Majjhima Nikāya 10. Enseñanza sobre los cuatro fundamentos de la atención: cuerpo, sensaciones, mente y fenómenos mentales.

Psicología y autoconocimiento — Mayer, J. D., Salovey, P. y Caruso, D. R. (2004). «Emotional Intelligence: Theory, Findings, and Implications». Psychological Inquiry, 15(3), 197–215. DOI: 10.1207/s15327965pli1503_02.

Nota de rigor: en el budismo, vedanā se refiere al tono afectivo agradable, desagradable o neutro de la experiencia, no a todas las emociones complejas. El modelo de Mayer, Salovey y Caruso es una propuesta psicológica de inteligencia emocional. La integración de ambos enfoques en esta lección es una adaptación pedagógica, no una equivalencia entre sus tradiciones.`,
    },
  ];
}

export function buildSvadhisthanaDay7ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: reconocer los principales aprendizajes de la semana.

1. Dedica un minuto a recordar cómo te has sentido durante estos primeros seis días.
2. Durante dos minutos, identifica qué aprendizaje te ha resultado más útil.
3. Durante un minuto, reconoce qué aspecto de tu mundo emocional todavía te cuesta comprender.
4. Dedica el último minuto a elegir una pequeña acción que quieras mantener en tu vida cotidiana.

No necesitas haber completado perfectamente todos los ejercicios para realizar esta práctica.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer un aprendizaje importante y una oportunidad de mejora.`,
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

Objetivo: revisar la propia experiencia emocional e identificar los aprendizajes más significativos.

1. Recapitulación — 2 minutos. Recuerda los seis temas trabajados durante la semana.
2. Autoobservación — 2 minutos. Identifica cuál de ellos ha tenido mayor significado para ti.
3. Meditación guiada — 2 minutos. Escucha el audio y observa tu experiencia emocional actual sin intentar modificarla.
4. Integración — 4 minutos. Escribe:
   - ¿Qué he descubierto sobre mi mundo emocional?
   - ¿Qué me resulta más fácil ahora?
   - ¿Qué aspecto necesito seguir trabajando?

Resultado esperado: reconocer los aprendizajes personales y comprender que el desarrollo de la conciencia emocional es un proceso continuo.`,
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

Objetivo: integrar los seis aprendizajes y reconocer los patrones personales de relación con las emociones.

1. Autoobservación — 8 minutos.

Revisa los seis temas de la semana.

Investiga:

- ¿Qué emociones me cuesta más reconocer?
- ¿Qué suelo rechazar o evitar?
- ¿Qué interpretaciones influyen en mi experiencia emocional?
- ¿Cómo expreso lo que siento?
- ¿Qué respuestas necesito aprender a regular?
- ¿Qué necesidades o límites me cuesta reconocer?

Identifica qué aspecto ha experimentado un cambio y cuál necesita más atención.

2. Meditación guiada — 5 minutos.

Escucha el audio y observa tu experiencia interior.

Reconoce las sensaciones, emociones y pensamientos que aparecen. Permite que estén presentes sin juzgarlos y vuelve suavemente a la atención cuando te distraigas.

3. Integración escrita — 7 minutos.

Escribe:

- ¿Cuál ha sido mi descubrimiento más importante?
- ¿Qué patrón emocional he comenzado a reconocer?
- ¿Qué capacidad necesito seguir desarrollando?
- ¿Qué acción concreta puedo incorporar a mi vida cotidiana?

Resultado esperado: integrar los aprendizajes y reconocer de manera más clara las propias necesidades de desarrollo emocional.`,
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

Objetivo: realizar una revisión contemplativa y filosófica del recorrido, reconocer los condicionamientos personales y establecer una dirección consciente para la siguiente etapa.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas del budismo y del modelo de inteligencia emocional de Mayer, Salovey y Caruso.

Reflexiona sobre la diferencia entre observar una emoción, comprenderla y responder conscientemente.

Considera esta pregunta:

¿Estoy desarrollando una relación más consciente con mi mundo emocional o simplemente estoy intentando controlar lo que siento?

2. Autoindagación — 5–10 minutos.

Recorre mentalmente los seis días anteriores.

Pregúntate:

- ¿Qué he descubierto sobre mi manera de experimentar las emociones?
- ¿Qué emociones tiendo a evitar?
- ¿Qué pensamientos o interpretaciones condicionan mi experiencia?
- ¿Soy capaz de expresar lo que siento con honestidad y respeto?
- ¿Qué respuestas emocionales necesito aprender a transformar?
- ¿Reconozco mis necesidades y respeto mis límites?
- ¿Qué ha cambiado en mi manera de observarme?
- ¿Qué aspecto de mi mundo emocional necesita mayor atención durante la siguiente etapa?

Anota tus descubrimientos. No busques evaluar tu progreso como si se tratara de un examen. El propósito es reconocer con honestidad dónde te encuentras.

3. Meditación guiada — 15 minutos.

Escucha el audio y dirige la atención hacia tu experiencia interior.

Observa las sensaciones, emociones y pensamientos que aparecen. Permite que se manifiesten sin intentar controlarlos ni alcanzar un estado especial.

Reconoce que tu experiencia emocional está en constante movimiento y que puedes aprender a observarla con mayor conciencia.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Resultado esperado: integrar contemplativamente los aprendizajes de la primera etapa y establecer una dirección personal para continuar el proceso de autoconocimiento.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y dirige la atención hacia tu experiencia interior.

Observa las sensaciones, emociones y pensamientos que aparecen. Permite que se manifiesten sin intentar controlarlos ni alcanzar un estado especial.

Reconoce que tu experiencia emocional está en constante movimiento y que puedes aprender a observarla con mayor conciencia.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}