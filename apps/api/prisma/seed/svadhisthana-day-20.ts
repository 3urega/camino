/**
 * Svadhisthana (programa 2) — día 20 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_20_TITLE =
  'Convertir la conciencia en práctica: crear pequeños hábitos de cuidado emocional';

export const SVADHISTHANA_DAY_20_ORDINAL = 20;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONSTANCIA Y CONCIENCIA EN LA FORMA DE VIVIR Y CUIDAR MI MUNDO EMOCIONAL.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 20 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Nos acercamos al final del programa. Después de explorar nuestro mundo emocional, cultivar la alegría, la gratitud, la compasión y el cuidado, hoy vamos a transformar esos aprendizajes en pequeñas acciones que podamos mantener en nuestra vida cotidiana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Convertir el autoconocimiento emocional en hábitos cotidianos que favorezcan nuestro bienestar y nuestra forma de relacionarnos con nosotros mismos y con los demás.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Comprender cómo las pequeñas acciones repetidas pueden ayudarnos a integrar lo aprendido y diseñar una práctica personal, sencilla y realista, para continuar cuidando nuestro mundo emocional.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `El verdadero aprendizaje no termina cuando comprendemos algo. Comienza a transformarse cuando lo llevamos a nuestra vida.

No necesitamos realizar grandes cambios de golpe. A veces, una pequeña acción realizada con constancia puede tener más valor que una intención ambiciosa que nunca llegamos a poner en práctica.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Durante estos veinte días hemos dedicado tiempo a observar, comprender y experimentar diferentes aspectos de nuestro mundo emocional.

Pero ¿qué ocurrirá cuando termine este programa?

La transformación no consiste en recordar todas las enseñanzas, sino en permitir que algunas de ellas se conviertan en parte de nuestra manera habitual de vivir.

Podemos incorporar pequeñas acciones:

Dedicar unos minutos a reconocer cómo nos encontramos.

Expresar agradecimiento por algo concreto.

Escuchar a alguien con atención.

Permitirnos disfrutar de una experiencia agradable.

Tratarnos con amabilidad cuando cometemos un error.

Hacer una pausa antes de responder en una situación importante.

No necesitamos hacerlo todo ni convertir el cuidado emocional en otra obligación.

La clave está en elegir una práctica que tenga sentido para nosotros y encontrar un momento cotidiano en el que podamos realizarla.

Por ejemplo, podemos dedicar un minuto a reconocer cómo nos sentimos después de desayunar, expresar agradecimiento al finalizar el día o reservar un momento para escuchar a alguien sin distracciones.

Lo importante es que la práctica sea sencilla, realista y compatible con nuestra vida.

También debemos aceptar que habrá días en los que no podamos mantenerla. Eso no significa que hayamos fracasado. Podemos retomarla sin castigarnos.

El objetivo no es construir una rutina perfecta, sino desarrollar una relación más consciente y constante con nuestro mundo emocional.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Filosofía griega: la virtud se desarrolla mediante el hábito

Autor y fuente: Aristóteles, Ética a Nicómaco, libro II, capítulo 1, 1103a14–1103b25.

Aristóteles explica que las virtudes del carácter se desarrollan mediante la repetición de acciones. Nos convertimos en personas justas realizando actos justos y desarrollamos otras virtudes mediante la práctica correspondiente.

La enseñanza permite comprender que nuestras disposiciones no se forman únicamente mediante el conocimiento teórico, sino también a través de nuestras acciones.

Aplicación al día:

Si queremos desarrollar una manera más consciente de relacionarnos con nuestras emociones, necesitamos llevar nuestras intenciones a pequeñas acciones concretas.

La escucha, la gratitud, la amabilidad y la atención pueden cultivarse mediante la práctica cotidiana.

Precisión: Aristóteles habla de la formación de las virtudes del carácter, no de la creación de hábitos psicológicos en el sentido científico moderno. La aplicación a las prácticas de cuidado emocional es una adaptación pedagógica.

Segunda enseñanza — Psicología: cómo se forman los hábitos

Autores y fuente: Phillippa Lally, Cornelia H. M. van Jaarsveld, Henry W. W. Potts y Jane Wardle (2010), “How Are Habits Formed: Modelling Habit Formation in the Real World”, European Journal of Social Psychology, 40(6), 998–1009.

Esta investigación estudió cómo determinadas conductas cotidianas pueden adquirir mayor automaticidad cuando se repiten en contextos consistentes.

Los resultados muestran que la formación de hábitos varía considerablemente entre personas y comportamientos. La repetición en un contexto estable favorece el desarrollo de automaticidad, pero no existe un plazo universal para conseguirlo.

Aplicación al día:

Podemos facilitar la continuidad de una práctica asociándola a una actividad que ya realizamos habitualmente.

Por ejemplo: después de desayunar, dedicar un minuto a reconocer cómo nos encontramos; o antes de dormir, recordar algo que valoramos de nuestro día.

Precisión: el estudio no demuestra que un hábito se forme en 21 días ni que todas las prácticas se automaticen de la misma manera. El objetivo de este ejercicio es iniciar una práctica sostenible, no garantizar que quede consolidada en un plazo determinado.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 20).

1. ¿Qué aprendizaje de Svadhisthana quiero conservar especialmente?
2. ¿Qué aspecto de mi mundo emocional deseo seguir cultivando?
3. ¿Qué pequeña práctica puedo incorporar a mi vida cotidiana?
4. ¿En qué momento y lugar será más fácil realizarla?
5. ¿Cómo puedo continuar sin convertirme en una persona excesivamente exigente conmigo?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Compromiso con una práctica cotidiana',
      body: `Elige una práctica de cuidado emocional que quieras mantener después de terminar el programa.

Define una acción concreta, un momento del día y una duración realista.

Ponla en práctica hoy y comprométete a retomarla mañana, sin exigirte perfección ni establecer un plazo rígido para conseguirlo.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `El autoconocimiento no consiste únicamente en comprender cómo somos o cómo nos sentimos.

También consiste en llevar esa comprensión a nuestras decisiones, relaciones y pequeñas acciones cotidianas.

No necesitamos cambiar toda nuestra vida de un día para otro. Podemos empezar con algo sencillo y permitir que esa práctica vaya encontrando su lugar.

El programa está llegando a su fin, pero el aprendizaje puede continuar.

La conciencia se convierte en transformación cuando empieza a formar parte de nuestra manera de vivir.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Aristóteles. Ética a Nicómaco, libro II, capítulo 1, 1103a14–1103b25. Formación de las virtudes mediante la práctica y la habituación.
- 
- Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W. y Wardle, J. (2010). “How Are Habits Formed: Modelling Habit Formation in the Real World”. European Journal of Social Psychology, 40(6), 998–1009. DOI: 10.1002/ejsp.674.`,
    },
  ];
}

export function buildSvadhisthanaDay20ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Comprender cómo las pequeñas acciones repetidas pueden ayudarnos a integrar lo aprendido y diseñar una práctica personal, sencilla y realista, para continuar cuidando nuestro mundo emocional.

1. Dedica un minuto a recordar algo importante que hayas aprendido durante este programa.

2. Durante dos minutos, piensa en una pequeña acción que podría ayudarte a llevar ese aprendizaje a tu vida.

3. Dedica dos minutos a decidir cuándo y dónde podrías realizarla habitualmente.

Elige una acción sencilla que puedas mantener sin esfuerzo excesivo.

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

Objetivo: Comprender cómo las pequeñas acciones repetidas pueden ayudarnos a integrar lo aprendido y diseñar una práctica personal, sencilla y realista, para continuar cuidando nuestro mundo emocional.

3 minutos — Enseñanza y reflexión: comprende cómo la repetición de pequeñas acciones puede convertir una intención en una práctica cotidiana.
5 minutos — Ejercicio: elige una práctica de cuidado emocional y completa:
  - Quiero incorporar…
  - La realizaré después de…
  - Dedicaré aproximadamente…
  - Si un día no puedo hacerlo, volveré a intentarlo…
2 minutos — Meditación guiada: visualiza cómo incorporas esa pequeña práctica a tu vida cotidiana, con sencillez y constancia.`,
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

Objetivo: Comprender cómo las pequeñas acciones repetidas pueden ayudarnos a integrar lo aprendido y diseñar una práctica personal, sencilla y realista, para continuar cuidando nuestro mundo emocional.

5 minutos — Estudio: profundiza en la formación de virtudes mediante la práctica, según Aristóteles, y en la investigación psicológica sobre formación de hábitos.
8 minutos — Reflexión escrita:
  - ¿Qué aprendizaje de este programa considero más valioso?
  - ¿Qué aspecto de mi relación con las emociones quiero seguir cultivando?
  - ¿Qué pequeña acción podría ayudarme a integrarlo?
  - ¿En qué momento de mi día sería más fácil realizarla?
  - ¿Qué obstáculos podrían aparecer y cómo puedo responder sin exigirme perfección?
5 minutos — Meditación: contempla la intención de cuidar tu mundo emocional de manera constante, sin convertirlo en una obligación rígida.
2 minutos — Integración escrita: formula tu compromiso personal en una frase concreta.`,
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

Objetivo: Comprender cómo las pequeñas acciones repetidas pueden ayudarnos a integrar lo aprendido y diseñar una práctica personal, sencilla y realista, para continuar cuidando nuestro mundo emocional.

5 minutos — Estudio contemplativo: profundiza en la relación entre virtud, práctica y formación de hábitos. Reflexiona sobre cómo las pequeñas acciones pueden expresar una forma de vivir más consciente.
5–10 minutos — Autoindagación: revisa los aprendizajes de los veinte días. Identifica cuáles han tenido mayor significado para ti, cuáles deseas conservar y qué prácticas encajan realmente con tu vida. Elige una o dos acciones sostenibles, sin intentar cambiarlo todo al mismo tiempo.
15 minutos — Meditación contemplativa: permanece en silencio y contempla el camino recorrido. Reconoce las experiencias, enseñanzas y posibilidades que se han abierto. Después, conecta con la intención de continuar cultivando la conciencia en tu vida cotidiana, sin depender de un programa ni exigirte alcanzar un estado emocional determinado.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Audio de meditación (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
