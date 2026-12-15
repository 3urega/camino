/**
 * Svadhisthana (programa 2) — día 6 editorial seed.
 * Ficha técnica cliente · etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_6_TITLE =
  'Reconocer nuestra vulnerabilidad: aprender a cuidarnos sin cerrarnos';

export const SVADHISTHANA_DAY_6_ORDINAL = 6;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY ACEPTACIÓN Y FORTALEZA INTERIOR.

Reconozco mi vulnerabilidad y acepto mis necesidades sin considerarlas una debilidad. Me permito sentir, pedir apoyo y recibir cuidado cuando lo necesito.

Respeto mis límites y aprendo a proteger mi bienestar sin cerrarme a la vida. Cultivo una fortaleza que nace de la honestidad, el respeto y la aceptación de mí mismo.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 6 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Después de aprender a reconocer, aceptar, comprender, expresar y regular nuestras emociones, hoy dirigimos la atención hacia nuestra vulnerabilidad: esa parte de nuestra experiencia en la que podemos sentirnos expuestos, sensibles o necesitados de apoyo.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La vulnerabilidad, el reconocimiento de nuestras necesidades y la importancia del autocuidado y los límites personales.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Reconocer nuestra vulnerabilidad sin interpretarla como debilidad, identificar cuándo necesitamos cuidado o apoyo y comprender que podemos abrirnos a los demás sin renunciar a nuestra protección y nuestros límites.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'Ser vulnerable no significa ser débil. Significa reconocer que somos humanos, que podemos sentirnos afectados por lo que vivimos y que, en determinados momentos, necesitamos apoyo, comprensión y cuidado.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `A menudo intentamos mostrar una imagen de fortaleza ante los demás. Nos cuesta reconocer que algo nos duele, que tenemos miedo, que necesitamos ayuda o que una situación nos ha afectado.

Podemos pensar que mostrar vulnerabilidad significa perder el control o exponernos al rechazo.

Sin embargo, reconocer nuestra vulnerabilidad puede ayudarnos a comprender mejor nuestras necesidades y a relacionarnos de una manera más auténtica.

Es importante distinguir tres aspectos:

- Sensibilidad: capacidad de percibir y experimentar emociones y estímulos. No implica necesariamente fragilidad.
- Vulnerabilidad: posibilidad de sentirnos afectados, expuestos o heridos ante determinadas circunstancias.
- Autocuidado: capacidad de reconocer nuestras necesidades y tomar decisiones para proteger nuestro bienestar.

Reconocer que necesitamos apoyo no significa que seamos incapaces de afrontar la vida. Establecer límites tampoco significa cerrarnos emocionalmente.

Podemos permitirnos sentir, confiar y compartir nuestra experiencia, al mismo tiempo que aprendemos a distinguir con quién, cuándo y de qué manera hacerlo.

La vulnerabilidad necesita discernimiento. No todas las personas ni todas las situaciones ofrecen un entorno seguro para expresar lo que sentimos.

Cuidarnos implica reconocer nuestras necesidades, respetar nuestros límites y permitirnos recibir ayuda cuando la necesitamos.

La verdadera fortaleza no consiste en no necesitar nunca a nadie, sino también en saber reconocer cuándo necesitamos apoyo.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Taoísmo — La fortaleza de lo flexible.

En el capítulo 78 del Tao Te Ching, Lao-Tsé utiliza la imagen del agua para reflexionar sobre la suavidad y su capacidad de superar aquello que parece más duro.

El agua no representa aquí una teoría psicológica sobre la vulnerabilidad. Es una imagen filosófica que permite reflexionar sobre la flexibilidad y la capacidad de adaptarse.

Aplicación al día de hoy: podemos comprender que la fortaleza no siempre consiste en resistir o endurecernos. También puede manifestarse en la flexibilidad, la capacidad de reconocer nuestras necesidades y la disposición a aceptar ayuda.

Segunda enseñanza: Psicología — La vulnerabilidad y el valor de mostrarnos auténticamente.

Brené Brown, en Daring Greatly (2012), desarrolla una reflexión sobre la vulnerabilidad, la vergüenza, el coraje y la disposición a mostrarnos auténticamente ante los demás.

Su trabajo parte de investigaciones sobre experiencias humanas como la vergüenza, la conexión y la vulnerabilidad. El libro es una obra de divulgación basada en esa investigación, no un artículo científico revisado por pares.

Aplicación al día de hoy: reconocer nuestra vulnerabilidad puede ayudarnos a dejar de vivir exclusivamente desde la necesidad de aparentar fortaleza y permitirnos construir relaciones más auténticas.

Esto no significa que debamos compartir nuestra intimidad con todo el mundo ni exponernos a situaciones inseguras.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 6).

1. ¿Qué necesidades personales me cuesta más reconocer?
2. ¿En qué situaciones me resulta difícil mostrar vulnerabilidad?
3. ¿Qué temo que suceda si expreso que necesito ayuda o apoyo?
4. ¿Qué diferencia encuentro entre protegerme y cerrarme emocionalmente?
5. ¿Qué acción concreta puedo realizar para cuidarme y respetar mis límites?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Reconocer una necesidad y atenderla',
      body: `Durante el día:

1. Identifica una necesidad personal que estés dejando en segundo plano.
2. Pregúntate qué te impide atenderla.
3. Reconoce si necesitas establecer un límite, descansar, pedir apoyo o dedicarte tiempo.
4. Realiza una acción concreta y respetuosa con tu bienestar.

Puede tratarse de descansar, pedir ayuda, expresar una necesidad, decir que no o reservar un momento para ti.

No tienes que compartir tu vulnerabilidad con nadie para completar este reto.

Al terminar el día, observa cómo te has sentido al atender una necesidad que normalmente podrías haber ignorado.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Hoy hemos explorado una dimensión importante de nuestro mundo emocional: la vulnerabilidad.

Reconocer que podemos sentirnos afectados, que tenemos necesidades y que en ocasiones necesitamos apoyo no nos hace menos capaces.

Podemos ser fuertes y sensibles al mismo tiempo. Podemos abrirnos a los demás y establecer límites. Podemos aceptar nuestra vulnerabilidad sin renunciar a nuestra autonomía.

El autocuidado no es una forma de alejarnos de la vida, sino una manera de participar en ella respetándonos.

No necesitas endurecerte para ser fuerte. Puedes cuidarte sin dejar de abrirte a la vida.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Tradición taoísta — Lao-Tsé. Tao Te Ching, capítulo 78. Reflexión sobre la suavidad, el agua y la fortaleza.

Psicología y autoconocimiento — Brown, B. (2012). Daring Greatly: How the Courage to Be Vulnerable Transforms the Way We Live, Love, Parent, and Lead. Gotham Books.

Nota de rigor: el capítulo 78 del Tao Te Ching se utiliza como analogía filosófica sobre la flexibilidad y la fortaleza, no como una enseñanza psicológica literal sobre la vulnerabilidad. El libro de Brené Brown es divulgación basada en su investigación y no debe presentarse como un artículo científico revisado por pares.`,
    },
  ];
}

export function buildSvadhisthanaDay6ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: reconocer una necesidad personal y comprender que atenderla también es una forma de fortaleza.

1. Dedica un minuto a observar cómo te encuentras.
2. Durante dos minutos, pregúntate qué necesitas actualmente para sentirte cuidado y respetado.
3. Durante un minuto, reconoce si te resulta fácil o difícil admitir esa necesidad.
4. Dedica el último minuto a elegir una pequeña acción de autocuidado.

No necesitas compartir tu necesidad con nadie.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer que nuestras necesidades merecen atención y respeto.`,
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

Objetivo: identificar una situación en la que nos cuesta reconocer nuestra vulnerabilidad o pedir apoyo.

1. Observación — 2 minutos. Identifica una necesidad que hayas tenido dificultades para reconocer.
2. Exploración — 2 minutos. Pregúntate qué te impide atenderla o comunicarla.
3. Meditación guiada — 2 minutos. Escucha el audio y observa cómo te relacionas con la idea de aceptar tus necesidades.
4. Reflexión — 4 minutos. Escribe:
   - ¿Qué necesito actualmente?
   - ¿Me permito reconocerlo?
   - ¿Qué límite o acción de autocuidado podría ayudarme?

Resultado esperado: reconocer las propias necesidades y descubrir una manera concreta de atenderlas.`,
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

Objetivo: investigar la relación entre vulnerabilidad, necesidad de protección y apertura emocional.

1. Autoobservación — 8 minutos.

Elige una situación cotidiana en la que te hayas sentido vulnerable.

Investiga:

- ¿Qué me hizo sentir expuesto o afectado?
- ¿Qué necesidad apareció en aquella situación?
- ¿Intenté ocultar lo que sentía?
- ¿Me costó pedir ayuda o establecer un límite?
- ¿Qué diferencia encuentro entre protegerme y cerrarme emocionalmente?
- ¿Qué habría significado cuidarme de una manera más consciente?

2. Meditación guiada — 5 minutos.

Escucha el audio y dirige la atención hacia tu experiencia interior.

Observa qué sucede cuando reconoces tus necesidades sin juzgarte. Permite que aparezcan sensaciones y emociones sin intentar forzarlas ni modificarlas.

3. Integración escrita — 7 minutos.

Reflexiona:

- ¿Qué he descubierto sobre mi manera de protegerme?
- ¿En qué situaciones me cuesta mostrar vulnerabilidad?
- ¿Qué límite necesito respetar?
- ¿Qué acción concreta me ayudaría a cuidarme sin cerrarme a los demás?

Resultado esperado: reconocer los mecanismos personales de protección y desarrollar una actitud de autocuidado compatible con la apertura emocional.`,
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

Objetivo: profundizar en la relación entre vulnerabilidad, identidad, protección y autenticidad, desarrollando una comprensión más madura de las propias necesidades y límites.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas del taoísmo y de Brené Brown.

Reflexiona sobre la diferencia entre fortaleza y endurecimiento, y sobre la posibilidad de reconocer nuestra vulnerabilidad sin perder nuestra capacidad de actuar y decidir.

Considera esta pregunta:

¿Cuánto de mi manera de mostrar fortaleza nace de mi confianza y cuánto puede proceder del miedo a que los demás descubran mis necesidades?

2. Autoindagación — 5–10 minutos.

Investiga tu relación con la vulnerabilidad.

Pregúntate:

- ¿Qué aspectos de mi experiencia me cuesta reconocer ante los demás?
- ¿Qué temo que suceda si muestro que necesito apoyo?
- ¿Confundo independencia con no necesitar nunca a nadie?
- ¿En qué situaciones me protejo de manera saludable?
- ¿En qué situaciones utilizo la protección para evitar cualquier cercanía emocional?
- ¿Qué necesidades personales estoy dejando de atender?
- ¿Qué límites necesito establecer para sentirme seguro?
- ¿Cómo puedo permitirme recibir apoyo sin renunciar a mi autonomía?

Escribe tus descubrimientos. No es necesario investigar experiencias traumáticas ni compartir intimidades que prefieras mantener privadas.

Resultado esperado: desarrollar una relación más consciente con la vulnerabilidad, reconociendo que podemos cuidarnos, establecer límites y mantenernos abiertos a vínculos auténticos.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y dirige la atención hacia tu experiencia interior.

Reconoce tus necesidades, tus emociones y las posibles resistencias que aparecen cuando te permites ser vulnerable.

Practica una actitud de aceptación y respeto hacia ti mismo, sin exigirte abrirte más de lo que deseas.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}